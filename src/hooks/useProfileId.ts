import { useSyncExternalStore } from 'react';

// 회원가입에서 고른 내 닉네임과 프로필 번호(1~4)를 여러 화면이 함께 봅니다. 고른 적이 없으면 1입니다.
// TODO: 회원 API를 연결하면 서버 값으로 바꿉니다. 지금은 앱을 다시 켜면 초기화됩니다.
const DEFAULT_PROFILE_ID = 1;
const DEFAULT_NICKNAME = '냔냐';
let myProfileId = DEFAULT_PROFILE_ID;
let myNickname = DEFAULT_NICKNAME;
const listeners = new Set<() => void>();

const subscribe = (listener: () => void) => {
  listeners.add(listener);
  return () => {
    listeners.delete(listener);
  };
};

export function setMyProfileId(id: number) {
  myProfileId = id;
  listeners.forEach((listener) => listener());
}

export function setMyNickname(nickname: string) {
  myNickname = nickname;
  listeners.forEach((listener) => listener());
}

// 로그아웃하면 다음 사용자에게 보이지 않게 비웁니다.
export function resetMyProfile() {
  setMyProfileId(DEFAULT_PROFILE_ID);
  setMyNickname(DEFAULT_NICKNAME);
}

export function useMyNickname() {
  return useSyncExternalStore(subscribe, () => myNickname);
}

export function useMyProfileId() {
  return useSyncExternalStore(subscribe, () => myProfileId);
}
