// TODO: 공지 API를 연결하면 지웁니다. 날짜는 서버 시각(UTC)을 받아 한국 시간으로 표시합니다.
const CONTENT =
  '안녕하세요, 방방곳곳입니다. 더 편하게 이용하실 수 있도록 서비스를 다듬고 있어요. 자세한 내용을 확인해 주세요.';

export const MOCK_NOTICES = [
  { id: 1, title: '방방곳곳 서비스 오픈 안내', date: '26.12.10', content: CONTENT },
  { id: 2, title: '서비스 점검 안내', date: '26.11.11', content: CONTENT },
  { id: 3, title: '파티 모집 기능 업데이트', date: '25.12.25', content: CONTENT },
  { id: 4, title: '커뮤니티 이용 규칙 안내', date: '25.07.23', content: CONTENT },
  { id: 5, title: '개인정보 처리방침 개정 안내', date: '24.10.18', content: CONTENT },
  { id: 6, title: '테마 정보 제보 받습니다', date: '24.05.01', content: CONTENT },
];
