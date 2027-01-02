import { useEffect, useState } from 'react';

import { ApiError } from '@/api/client';
import { getThemeDetail, type ThemeDetail } from '@/api/themes';

type DetailResult = {
  key: string;
  detail: ThemeDetail | null;
  notFound: boolean;
};

// enabled가 false면 요청하지 않습니다.
export function useThemeDetail(themeId: string, enabled: boolean) {
  const [attempt, setAttempt] = useState(0);
  const [result, setResult] = useState<DetailResult | null>(null);
  const key = `${attempt}:${themeId}`;

  useEffect(() => {
    if (!enabled) return;

    const controller = new AbortController();
    const load = async () => {
      try {
        const detail = await getThemeDetail(themeId, controller.signal);
        if (!controller.signal.aborted) setResult({ key, detail, notFound: false });
      } catch (error) {
        if (controller.signal.aborted) return;
        // ID 형식이 틀리면 400, 없는 테마면 404입니다.
        const notFound = error instanceof ApiError && [400, 404].includes(error.status);
        setResult({ key, detail: null, notFound });
      }
    };
    load();

    return () => controller.abort();
  }, [enabled, key, themeId]);

  const current = result?.key === key ? result : null;

  return {
    isLoading: enabled && !current,
    detail: current?.detail ?? null,
    notFound: current?.notFound ?? false,
    retry: () => setAttempt((value) => value + 1),
  };
}
