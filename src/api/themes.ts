import { getJson } from '@/api/client';

export type Theme = {
  id: string;
  name: string;
  venueName: string;
  regionCode: string;
  imageUrl: string | null;
  genres: string[];
  difficulty: string | null;
  fear: string | null;
  minPlayers: number;
  maxPlayers: number;
  durationSeconds: number | null;
  averageStars: number | null;
  reviewCount: number;
  // 비회원은 null입니다.
  bookmarked: boolean | null;
};

export type ThemePage = {
  items: Theme[];
  nextCursor: string | null;
};

// 아직 화면에서 쓰지 않는 recentReviews는 후기 API를 연결할 때 추가합니다.
export type ThemeDetail = {
  theme: Theme;
  venue: {
    id: string;
    name: string;
    regionCode: string;
    address: string;
    bookingUrl: string | null;
  };
  description: string;
};

type ThemeQuery = {
  q?: string;
  genres?: string[];
  cursor?: string;
};

export async function getThemes({ q, genres, cursor }: ThemeQuery, signal?: AbortSignal) {
  // 서버는 빈 검색어를 400으로 거부하므로 비어 있으면 보내지 않습니다.
  return getJson<ThemePage>('/api/v1/themes', {
    query: { q: q || undefined, genres, cursor },
    signal,
  });
}

export async function getThemeDetail(themeId: string, signal?: AbortSignal) {
  return getJson<ThemeDetail>(`/api/v1/themes/${encodeURIComponent(themeId)}`, { signal });
}
