import type { ImageSource } from 'expo-image';

export type Notification = {
  id: string;
  icon: ImageSource;
  title: string;
  body: string;
  time: string;
  unread: boolean;
};

// TODO: 알림 API를 연결하면 지웁니다. '@@'는 사용자 닉네임 자리입니다.
export const NOTIFICATION_SECTIONS: { title: string; data: Notification[] }[] = [
  {
    title: '오늘',
    data: [
      {
        id: 'vote',
        icon: require('@/assets/images/alram/vote-icon.svg'),
        title: '테마 투표 시작',
        body: '@@ 님, ‘주연이따랑해’ 파티원들과 함께 할 테마를 투표해 주세요.',
        time: '5분 전',
        unread: true,
      },
      {
        id: 'invite',
        icon: require('@/assets/images/alram/mail-icon.svg'),
        title: '새로운 파티 초대',
        body: '@@ 님, ‘주연이따랑해’ 파티에 초대받았어요.',
        time: '10시간 전',
        unread: true,
      },
      {
        id: 'comment',
        icon: require('@/assets/images/alram/comment-icon.svg'),
        title: '내 게시글에 새 댓글',
        body: '저희 3명 모여서 초대 링크 보냈는데 수락해 주세요!',
        time: '1일 전',
        unread: false,
      },
    ],
  },
  {
    title: '이전 알림',
    data: [
      {
        id: 'review',
        icon: require('@/assets/images/alram/review-icon.svg'),
        title: '방탈출 후기 등록',
        body: '@@님, 꿈의 공장 강남점 후기 남기고 프레임 받으세요!',
        time: '2일 전',
        unread: false,
      },
      {
        id: 'schedule',
        icon: require('@/assets/images/alram/calendar-icon.svg'),
        title: '방탈출 일정 등록',
        body: '12월 20일 오후 3시 / 꿈의 공장 강남점',
        time: '8개월 전',
        unread: false,
      },
      {
        id: 'welcome',
        icon: require('@/assets/images/alram/character-head.svg'),
        title: '방방곳곳, 첫 시작',
        body: '@@ 님, 방방곳곳에 오신 것을 환영해요! 새로운 방탈출 모험을 시작해 보세요',
        time: '1년 전',
        unread: false,
      },
    ],
  },
];
