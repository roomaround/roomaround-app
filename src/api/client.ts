import { clearSession, getTokens, saveSession, type Tokens } from '@/api/session';
import { API_BASE_URL, REQUEST_TIMEOUT_MS } from '@/constants/api';

type QueryValue = string | number | string[] | undefined;

type RequestOptions = {
  method?: 'GET' | 'POST';
  body?: object;
  query?: Record<string, QueryValue>;
  signal?: AbortSignal;
};

// 화면 분기에는 문구가 아니라 code를 씁니다.
// 서버에 닿지 못하면 status는 0, code는 NETWORK_ERROR입니다.
export class ApiError extends Error {
  status: number;
  code: string;
  // 서버에 문의할 때 쓰는 요청 번호
  requestId?: string;

  constructor(status: number, code: string, requestId?: string) {
    super(`${status} ${code}`);
    this.name = 'ApiError';
    this.status = status;
    this.code = code;
    this.requestId = requestId;
  }
}

// 429를 받은 경로와 다시 요청할 수 있는 시각
const blockedUntil = new Map<string, number>();

function buildQuery(query: Record<string, QueryValue>) {
  const pairs: string[] = [];
  for (const [key, value] of Object.entries(query)) {
    if (value === undefined) continue;
    // 배열은 genres=추리&genres=모험처럼 같은 키를 반복합니다.
    for (const item of Array.isArray(value) ? value : [value]) {
      pairs.push(`${key}=${encodeURIComponent(item)}`);
    }
  }
  return pairs.length > 0 ? `?${pairs.join('&')}` : '';
}

async function toApiError(response: Response) {
  try {
    const problem = await response.json();
    return new ApiError(response.status, problem.code ?? 'UNKNOWN', problem.requestId);
  } catch {
    // 프록시 오류처럼 본문이 JSON이 아닐 수 있습니다.
    return new ApiError(response.status, 'UNKNOWN');
  }
}

// 접근 토큰 없이 한 번 요청합니다. 토큰을 붙이고 갱신하는 일은 request가 합니다.
async function send<T>(
  path: string,
  { method = 'GET', query = {}, body, signal }: RequestOptions,
  accessToken?: string,
) {
  if (Date.now() < (blockedUntil.get(path) ?? 0)) throw new ApiError(429, 'RATE_LIMITED');

  const controller = new AbortController();
  const abort = () => controller.abort();
  const timer = setTimeout(abort, REQUEST_TIMEOUT_MS);
  signal?.addEventListener('abort', abort);
  if (signal?.aborted) abort();

  const headers: Record<string, string> = { Accept: 'application/json' };
  if (body) headers['Content-Type'] = 'application/json';
  if (accessToken) headers.Authorization = `Bearer ${accessToken}`;

  try {
    const response = await fetch(`${API_BASE_URL}${path}${buildQuery(query)}`, {
      method,
      headers,
      body: body && JSON.stringify(body),
      signal: controller.signal,
    });
    if (response.status === 429) {
      const seconds = Number(response.headers.get('Retry-After'));
      if (seconds > 0) blockedUntil.set(path, Date.now() + seconds * 1000);
    }
    if (!response.ok) throw await toApiError(response);
    // 204는 본문이 없습니다.
    return (response.status === 204 ? undefined : await response.json()) as T;
  } catch (error) {
    if (error instanceof ApiError) throw error;
    throw new ApiError(0, 'NETWORK_ERROR');
  } finally {
    clearTimeout(timer);
    signal?.removeEventListener('abort', abort);
  }
}

let refreshing: Promise<void> | null = null;

async function refreshTokens(current: Tokens) {
  try {
    const next = await send<Tokens>('/api/v1/auth/refresh', {
      method: 'POST',
      body: { refreshToken: current.refreshToken },
    });
    // 기다리는 동안 로그아웃했으면 되살리지 않습니다.
    if (getTokens() === current) await saveSession(next);
  } catch (error) {
    // 한도 초과는 토큰을 쓰기 전에 거절된 것이라 세션을 유지합니다.
    // 그 밖에는 토큰이 이미 쓰였을 수 있고, 다시 보내면 세션이 폐기되므로 새로 로그인하게 합니다.
    const limited = error instanceof ApiError && error.status === 429;
    if (!limited && getTokens() === current) await clearSession();
    throw error;
  }
}

// 로그인했으면 접근 토큰을 붙입니다. 만료됐으면 갱신한 뒤 한 번만 다시 요청합니다.
export async function request<T>(path: string, options: RequestOptions = {}) {
  const used = getTokens();
  if (!used) return send<T>(path, options);

  try {
    return await send<T>(path, options, used.accessToken);
  } catch (error) {
    if (!(error instanceof ApiError) || error.status !== 401) throw error;
    if (error.code !== 'ACCESS_EXPIRED') {
      // 갱신으로 풀 수 없는 토큰입니다. 다시 로그인해야 합니다.
      if (getTokens() === used) await clearSession();
      throw error;
    }

    // 그사이 다른 요청이 갱신을 끝냈으면 새 토큰을 그대로 쓰고, 진행 중이면 같은 결과를 기다립니다.
    if (getTokens() === used) {
      refreshing ??= refreshTokens(used).finally(() => {
        refreshing = null;
      });
      await refreshing;
    }
    const next = getTokens();
    if (!next) throw error;
    return send<T>(path, options, next.accessToken);
  }
}

// 로그인과 가입처럼 접근 토큰을 쓰지 않는 요청
export async function requestPublic<T>(path: string, options: RequestOptions = {}) {
  return send<T>(path, options);
}
