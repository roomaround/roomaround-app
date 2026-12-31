// TODO: 후기 API를 연결하면 지웁니다.
export const MOCK_REVIEW_COUNT = 24;

export type Review = {
  id: number;
  nickname: string;
  time: string;
  rating: number;
  title: string;
  content: string;
  // 작성자의 프로필 번호입니다. 내 후기는 비워 둡니다.
  profileId?: number;
};

export const MOCK_REVIEWS: Review[] = [
  {
    id: 1,
    nickname: '탈출조아',
    profileId: 2,
    time: '3분 전',
    rating: 4,
    title: '힌트 없이 탈출 성공했어요!',
    content:
      '들어가자마자 분위기에 압도됐어요. 소품 하나하나가 정말 정성스럽게 꾸며져 있고, 스토리를 따라가다 보면 자연스럽게 문제가 풀려요. 장치가 작동할 때마다 다 같이 소리를 질렀어요. 마지막 방의 연출은 꼭 직접 보셨으면 좋겠어요. 다음에는 다른 친구들과 다시 오고 싶어요.',
  },
  {
    id: 2,
    nickname: '방탈출러',
    profileId: 3,
    time: '1시간 전',
    rating: 5,
    title: '스토리가 정말 탄탄해요',
    content: '문제 하나하나가 이야기와 이어져 있어서 끝까지 몰입했어요.',
  },
  {
    id: 3,
    nickname: '냔냐',
    time: '2일 전',
    rating: 3,
    title: '처음이라 조금 어려웠어요',
    content: '힌트를 두 번 썼지만 친구들과 재미있게 풀었어요.',
  },
  {
    id: 4,
    nickname: '주말탈출러',
    profileId: 4,
    time: '3일 전',
    rating: 5,
    title: '연출이 기억에 남아요',
    content: '마지막 방의 연출 덕분에 나오고 나서도 한참 이야기했어요.',
  },
  {
    id: 5,
    nickname: '퍼즐마스터',
    profileId: 1,
    time: '5일 전',
    rating: 4,
    title: '문제가 알차요',
    content: '자물쇠보다 장치 문제가 많아서 지루할 틈이 없었어요.',
  },
  {
    id: 6,
    nickname: '겁쟁이',
    profileId: 2,
    time: '1주 전',
    rating: 4,
    title: '무섭지 않아서 좋았어요',
    content: '공포가 약해서 편하게 즐겼어요.',
  },
];
