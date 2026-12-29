// TODO: 파티 API를 연결하면 지웁니다.
export type Party = {
  id: number;
  name: string;
  description: string;
  status: string;
  notice: string;
  // 투표가 진행 중인 파티만 값이 있습니다.
  vote?: { total: number; done: number; dday: string };
};

export const MOCK_PARTIES: Party[] = [
  {
    id: 1,
    name: '토요일 탈출단',
    description: '이번 주는 꼭 탈출 성공해보자!!',
    status: '이번 주 토요일 강남에서 탈출',
    notice: '파티원들이 투표를 기다리고 있어요',
    vote: { total: 4, done: 3, dday: 'D-3' },
  },
  {
    id: 2,
    name: '우당탕탕 탈출 동아리',
    description: '이번 주는 꼭 탈출 성공해보자!!',
    status: '저번 주 일요일 홍대 15:30 탈출 완료',
    notice: '완료한 방탈출의 후기를 작성해보세요!',
  },
];
