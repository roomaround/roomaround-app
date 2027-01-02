import { useSyncExternalStore } from 'react';

// 목록과 상세 화면이 같은 북마크 상태를 보도록 화면 밖에 둡니다.
// TODO: 북마크 API를 연결하면 서버 상태로 바꿉니다.
let bookmarkedIds: string[] = [];
const listeners = new Set<() => void>();

const subscribe = (listener: () => void) => {
  listeners.add(listener);
  return () => {
    listeners.delete(listener);
  };
};

export function toggleBookmark(id: string) {
  bookmarkedIds = bookmarkedIds.includes(id)
    ? bookmarkedIds.filter((item) => item !== id)
    : [...bookmarkedIds, id];
  listeners.forEach((listener) => listener());
}

// 로그아웃하면 다음 사용자에게 보이지 않게 비웁니다.
export function clearBookmarks() {
  bookmarkedIds = [];
  listeners.forEach((listener) => listener());
}

export function useBookmarks() {
  return useSyncExternalStore(subscribe, () => bookmarkedIds);
}
