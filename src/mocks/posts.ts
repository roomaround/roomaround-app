// TODO: 게시글 API를 연결하면 지웁니다.
export const POST_CATEGORIES = ['전체글', '동행모집글', '탈출후기', '자유게시판'] as const;

export type PostCategory = (typeof POST_CATEGORIES)[number];

export type Post = {
  id: number;
  nickname: string;
  time: string;
  title: string;
  content: string;
  category: PostCategory;
  // 내가 쓴 글입니다.
  mine: boolean;
  // 작성자의 프로필 번호입니다. 내 글은 비워 두고 회원가입에서 고른 사진을 씁니다.
  profileId?: number;
};

export const MOCK_POSTS: Post[] = [
  {
    id: 1,
    nickname: '탈출조아',
    profileId: 2,
    time: '3분 전',
    title: '공포 테마 같이 깨실 분 구해요 👻',
    content:
      '공포 테마 좋아하는데 혼자는 무서워서 못 가겠네요ㅋㅋ 소리 지르면서도 끝까지 탈출하실 분 환영합니다!\n\n📍 강남 · 금요일 19:00\n👥 3/4명 · 공포도 ★★★★☆',
    category: '전체글',
    mine: false,
  },
  {
    id: 2,
    nickname: '냔냐',
    time: '5분 전',
    title: '고난도 문제방 도전하실 분!',
    content:
      '문제 푸는 맛으로 방탈출 하시는 분 찾습니다.\n힌트 최소로 쓰고 도전해 보고 싶어요.\n10방 이상 경험자면 좋겠습니다!\n\n📍 건대 · 일요일 14:00\n👥 2/4명 · 난이도 ★★★★★',
    category: '동행모집글',
    // 내 프로필 사진을 확인하기 위한 내 글입니다.
    mine: true,
  },
  // 탈출 후기 모양을 확인하기 위한 예시 글입니다.
  {
    id: 3,
    nickname: '방탈출러',
    profileId: 3,
    time: '1시간 전',
    title: '스토리가 정말 탄탄해요',
    content: '문제 하나하나가 이야기와 이어져 있어서 끝까지 몰입했어요.',
    category: '탈출후기',
    mine: false,
  },
];

export type Comment = {
  id: number;
  postId: number;
  nickname: string;
  time: string;
  content: string;
  // 내 댓글은 비워 둡니다.
  profileId?: number;
};

// 댓글 모양을 확인하기 위한 예시 댓글입니다.
export const MOCK_COMMENTS: Comment[] = [
  { id: 1, postId: 1, nickname: '냔냐', time: '1분 전', content: '저 참여하고 싶어요!' },
  { id: 2, postId: 1, nickname: '방탈출러', profileId: 3, time: '방금 전', content: '공포도 4면 도전해 볼게요.' },
];
