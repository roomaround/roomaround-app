const STORE = '강남 방방이스케이프';
const SYNOPSIS =
  '나는 보안관이다.\n얼마 전 타지역에 살고 있는 내 친구에게 수상한 편지 한 통을 받았고 나는 오늘 그 마을을 찾아 가려 한다….';

const DETAIL = {
  difficultyLabel: '조금 어려움',
  fear: 2,
  fearLabel: '약한 공포',
  activityNote: '이 테마는 활동성이 낮아서 치마를 입으셔도 괜찮아요!',
};

// TODO: 테마 검색·상세 API를 연결하면 지웁니다.
export const MOCK_THEMES = [
  {
    id: 1,
    image: require('@/assets/images/theme/theme1.jpg'),
    title: '꿈의 공장',
    minutes: 60,
    people: '2~4명',
    difficulty: 2,
    category: '#감성',
    store: STORE,
    synopsis: SYNOPSIS,
    ...DETAIL,
  },
  {
    id: 2,
    image: require('@/assets/images/theme/theme2.jpg'),
    title: '요정의 집',
    minutes: 70,
    people: '2~4명',
    difficulty: 1,
    category: '#판타지',
    store: STORE,
    synopsis: SYNOPSIS,
    ...DETAIL,
  },
  {
    id: 3,
    image: require('@/assets/images/theme/theme3.jpg'),
    title: '마음을 그려드립니다',
    minutes: 80,
    people: '2~5명',
    difficulty: 3,
    category: '#모험',
    store: STORE,
    synopsis: SYNOPSIS,
    ...DETAIL,
  },
  {
    id: 4,
    image: require('@/assets/images/theme/theme4.jpg'),
    title: '사라진 탐정',
    minutes: 70,
    people: '2~4명',
    difficulty: 4,
    category: '#스릴러',
    store: STORE,
    synopsis: SYNOPSIS,
    ...DETAIL,
  },
];
