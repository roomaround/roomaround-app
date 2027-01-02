import { API_BASE_URL, REQUEST_TIMEOUT_MS } from '@/constants/api';

type QueryValue = string | number | string[] | undefined;

type RequestOptions = {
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

// TODO: 로그인을 연결하면 접근 토큰과 401 ACCESS_EXPIRED 갱신을 추가합니다. 지금은 비회원 조회만 합니다.
export async function getJson<T>(path: string, { query = {}, signal }: RequestOptions = {}) {
  if (Date.now() < (blockedUntil.get(path) ?? 0)) throw new ApiError(429, 'RATE_LIMITED');

  const controller = new AbortController();
  const abort = () => controller.abort();
  const timer = setTimeout(abort, REQUEST_TIMEOUT_MS);
  signal?.addEventListener('abort', abort);
  if (signal?.aborted) abort();

  try {
    const response = await fetch(`${API_BASE_URL}${path}${buildQuery(query)}`, {
      headers: { Accept: 'application/json' },
      signal: controller.signal,
    });
    if (response.status === 429) {
      const seconds = Number(response.headers.get('Retry-After'));
      if (seconds > 0) blockedUntil.set(path, Date.now() + seconds * 1000);
    }
    if (!response.ok) throw await toApiError(response);
    return (await response.json()) as T;
  } catch (error) {
    if (error instanceof ApiError) throw error;
    throw new ApiError(0, 'NETWORK_ERROR');
  } finally {
    clearTimeout(timer);
    signal?.removeEventListener('abort', abort);
  }
}
