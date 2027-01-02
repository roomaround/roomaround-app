import * as SecureStore from 'expo-secure-store';

export type Tokens = {
  accessToken: string;
  refreshToken: string;
  expiresAt: string;
  refreshExpiresAt: string;
};

export type SessionStatus = 'loading' | 'signedIn' | 'signedOut';

const STORAGE_KEY = 'session';

let status: SessionStatus = 'loading';
let tokens: Tokens | null = null;
const listeners = new Set<() => void>();

function update(next: Tokens | null) {
  tokens = next;
  status = next ? 'signedIn' : 'signedOut';
  listeners.forEach((listener) => listener());
}

export function subscribeSession(listener: () => void) {
  listeners.add(listener);
  return () => {
    listeners.delete(listener);
  };
}

export const getSessionStatus = () => status;
export const getTokens = () => tokens;

// 앱을 켤 때 한 번 부릅니다. 읽지 못하거나 만료됐으면 로그아웃 상태로 시작합니다.
export async function restoreSession() {
  let stored: Tokens | null = null;
  try {
    const value = await SecureStore.getItemAsync(STORAGE_KEY);
    stored = value ? (JSON.parse(value) as Tokens) : null;
  } catch {
    stored = null;
  }
  // 읽는 사이에 로그인했으면 덮어쓰지 않습니다.
  if (status !== 'loading') return;
  update(stored && Date.parse(stored.refreshExpiresAt) > Date.now() ? stored : null);
}

// 두 토큰이 어긋나지 않게 한 항목으로 함께 저장합니다.
export async function saveSession(next: Tokens) {
  update(next);
  try {
    await SecureStore.setItemAsync(STORAGE_KEY, JSON.stringify(next));
  } catch {
    // 저장하지 못하면 이번 실행에서만 로그인을 유지합니다. 이미 쓴 갱신 토큰은 남기지 않습니다.
    await deleteStored();
  }
}

export async function clearSession() {
  update(null);
  await deleteStored();
}

async function deleteStored() {
  try {
    await SecureStore.deleteItemAsync(STORAGE_KEY);
  } catch {
    // 지우지 못해도 화면은 로그아웃 상태로 둡니다.
  }
}
