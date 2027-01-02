import * as AppleAuthentication from 'expo-apple-authentication';

import { exchangeLogin, startLogin } from '@/api/auth';
import { saveSession } from '@/api/session';

const isCanceled = (error: unknown) =>
  error instanceof Error && 'code' in error && error.code === 'ERR_REQUEST_CANCELED';

// 사용자가 로그인 창을 닫으면 null을 돌려줍니다.
export async function loginWithApple() {
  const { attemptId, nonce } = await startLogin('APPLE');

  let credential: AppleAuthentication.AppleAuthenticationCredential;
  try {
    credential = await AppleAuthentication.signInAsync({
      requestedScopes: [AppleAuthentication.AppleAuthenticationScope.EMAIL],
      // 서버가 ID 토큰의 nonce와 비교하므로 받은 값을 그대로 넘깁니다.
      nonce,
    });
  } catch (error) {
    if (isCanceled(error)) return null;
    throw error;
  }

  const { identityToken, authorizationCode } = credential;
  if (!identityToken || !authorizationCode) throw new Error('Apple 인증 정보가 비어 있습니다.');

  const result = await exchangeLogin({ attemptId, idToken: identityToken, authorizationCode });
  if (result.session) await saveSession(result.session);
  return result.nextStep;
}
