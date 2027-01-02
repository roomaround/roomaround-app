import { Platform } from 'react-native';

import { request, requestPublic } from '@/api/client';
import { clearSession, getTokens, type Tokens } from '@/api/session';

type Provider = 'GOOGLE' | 'KAKAO' | 'APPLE';

type Challenge = {
  attemptId: string;
  nonce: string;
  expiresAt: string;
};

type LoginProof = {
  attemptId: string;
  idToken: string;
  // Apple만 필수입니다.
  authorizationCode?: string;
};

export type LoginResult = {
  nextStep: 'AUTHENTICATED' | 'COMPLETE_SIGNUP';
  // 기존 회원은 session만, 신규 회원은 signup만 있습니다.
  session?: Tokens | null;
  signup?: {
    signupToken: string;
    email?: string | null;
    nickname?: string | null;
    termsVersion: string;
    privacyVersion: string;
  } | null;
};

// 시도는 5분 동안 한 번만 쓸 수 있어 로그인 버튼을 누를 때마다 새로 만듭니다.
export async function startLogin(provider: Provider) {
  return requestPublic<Challenge>('/api/v1/auth/attempts', {
    method: 'POST',
    body: { provider, platform: Platform.OS === 'ios' ? 'IOS' : 'ANDROID' },
  });
}

export async function exchangeLogin(proof: LoginProof) {
  return requestPublic<LoginResult>('/api/v1/auth/login', { method: 'POST', body: proof });
}

// 서버에 닿지 못해도 이 기기에서는 로그아웃합니다.
export async function logout() {
  try {
    if (getTokens()) await request<void>('/api/v1/auth/logout', { method: 'POST' });
  } catch {
    // 서버에 남은 세션은 만료되면 사라집니다.
  }
  await clearSession();
}
