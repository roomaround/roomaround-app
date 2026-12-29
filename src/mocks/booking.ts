import { useSyncExternalStore } from 'react';

export type Booking = {
  place: string;
  schedule: string;
  people: string;
};

// TODO: 예약 API를 연결하면 지웁니다. 수정한 값은 앱을 끄면 사라집니다.
let booking: Booking = {
  place: '키이스케이프 강남점',
  schedule: '12월 7일 (월) 오후 3시 40분',
  people: '4명',
};
const listeners = new Set<() => void>();

const subscribe = (listener: () => void) => {
  listeners.add(listener);
  return () => {
    listeners.delete(listener);
  };
};

export function useBooking() {
  return useSyncExternalStore(subscribe, () => booking);
}

export function saveBooking(next: Booking) {
  booking = next;
  listeners.forEach((listener) => listener());
}
