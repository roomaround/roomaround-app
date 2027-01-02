// 기본값은 개발 서버입니다. 다른 서버를 쓰려면 EXPO_PUBLIC_API_BASE_URL을 설정합니다. 경로(/api/v1)는 넣지 않습니다.
export const API_BASE_URL =
  process.env.EXPO_PUBLIC_API_BASE_URL ?? 'https://roomaround-dev.kro.kr';

export const REQUEST_TIMEOUT_MS = 15000;
