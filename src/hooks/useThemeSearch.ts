import { useEffect, useRef, useState } from 'react';

import { ApiError } from '@/api/client';
import { getThemes, type Theme } from '@/api/themes';

// 글자를 입력할 때마다 요청하지 않도록 잠시 기다립니다.
const SEARCH_DELAY_MS = 300;

type SearchResult = {
  // 어떤 조건의 결과인지 구분합니다. 조건이 바뀌면 이전 결과를 쓰지 않습니다.
  key: string;
  items: Theme[];
  nextCursor: string | null;
  failed: boolean;
  loadingMore: boolean;
  moreFailed: boolean;
};

// 검색어와 장르가 모두 비어 있으면 요청하지 않습니다.
export function useThemeSearch(query: string, genres: string[]) {
  const [attempt, setAttempt] = useState(0);
  const [result, setResult] = useState<SearchResult | null>(null);
  const loadingKey = useRef<string | null>(null);

  const q = query.trim();
  const condition = JSON.stringify({ q, genres });
  const key = `${attempt}:${condition}`;
  const isSearching = q.length > 0 || genres.length > 0;

  useEffect(() => {
    if (!isSearching) return;

    const controller = new AbortController();
    const load = async () => {
      const base = { key, loadingMore: false, moreFailed: false };
      try {
        const page = await getThemes(JSON.parse(condition), controller.signal);
        if (!controller.signal.aborted) setResult({ ...base, ...page, failed: false });
      } catch {
        if (!controller.signal.aborted) {
          setResult({ ...base, items: [], nextCursor: null, failed: true });
        }
      }
    };
    const timer = setTimeout(load, SEARCH_DELAY_MS);

    return () => {
      clearTimeout(timer);
      controller.abort();
    };
  }, [condition, isSearching, key]);

  const current = isSearching && result?.key === key ? result : null;

  const retry = () => setAttempt((value) => value + 1);

  const loadMore = async () => {
    // 목록 끝에서 이벤트가 연달아 와도 한 번만 요청합니다.
    if (!current?.nextCursor || loadingKey.current === key) return;
    loadingKey.current = key;

    // 그사이 조건이 바뀌었으면 늦게 온 응답을 버립니다.
    const update = (change: (value: SearchResult) => SearchResult) =>
      setResult((value) => (value?.key === key ? change(value) : value));

    update((value) => ({ ...value, loadingMore: true, moreFailed: false }));
    try {
      const page = await getThemes({ q, genres, cursor: current.nextCursor });
      update((value) => ({
        ...value,
        items: [...value.items, ...page.items],
        nextCursor: page.nextCursor,
        loadingMore: false,
      }));
    } catch (error) {
      // 커서가 더는 유효하지 않으면 첫 페이지부터 다시 받습니다.
      if (error instanceof ApiError && error.code === 'INVALID_CURSOR') {
        update((value) => ({ ...value, nextCursor: null, loadingMore: false }));
        retry();
      } else {
        update((value) => ({ ...value, loadingMore: false, moreFailed: true }));
      }
    }
    if (loadingKey.current === key) loadingKey.current = null;
  };

  return {
    isSearching,
    isLoading: isSearching && !current,
    failed: current?.failed ?? false,
    themes: current?.items ?? [],
    hasMore: Boolean(current?.nextCursor),
    loadingMore: current?.loadingMore ?? false,
    moreFailed: current?.moreFailed ?? false,
    loadMore,
    retry,
  };
}
