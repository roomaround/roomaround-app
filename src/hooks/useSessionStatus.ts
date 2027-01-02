import { useSyncExternalStore } from 'react';

import { getSessionStatus, subscribeSession } from '@/api/session';

export function useSessionStatus() {
  return useSyncExternalStore(subscribeSession, getSessionStatus, getSessionStatus);
}
