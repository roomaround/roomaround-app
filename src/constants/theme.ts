/**
 * Below are the colors that are used in the app. The colors are defined in the light and dark mode.
 * There are many other ways to style your app. For example, [Nativewind](https://www.nativewind.dev/), [Tamagui](https://tamagui.dev/), [unistyles](https://unistyl.es/), etc.
 */

import { Platform } from 'react-native';

// 테마와 상관없이 자주 쓰는 색상
export const Palette = {
  black: '#000000',
  blackAlpha15: '#00000026',
  blackAlpha18: '#0000002E',
  blackAlpha60: '#00000099',
  blackAlpha25: '#00000040',
  white: '#FFFFFF',
  red: '#FF0000',
  danger: '#CC1000',
  withdraw: '#EA4335',
  textMuted: '#919191',
  grey4: '#ABABAB',
  whiteAlpha85: '#FFFFFFD9',
  kakao: '#FEE500',
  main1: '#FC8600',
  savedButton: '#FF99004D',
  main1Alpha30: '#FC86004D',
  recommendTint: '#FDA1021A',
  peach: '#FFE4C8',
  main2: '#FEF5E5',
  main3: '#FDF7F1',
  grey1: '#767676',
  textSub: '#474747',
  textStrong: '#383838',
  grey2: '#D9D9D9',
  divider: '#F3F3F5',
  grey3: '#BDBDBD',
  wheelText: '#C4C4C4',
  sub1: '#FF2E9B',
  sub2: '#CEFF06',
  sub3: '#5F3600',
  yellow: '#FEC90C',
} as const;

export const Colors = {
  light: {
    text: Palette.black,
    background: Palette.white,
    backgroundElement: '#F0F0F3',
    backgroundSelected: '#E0E1E6',
    textSecondary: '#60646C',
  },
  dark: {
    text: Palette.white,
    background: Palette.black,
    backgroundElement: '#212225',
    backgroundSelected: '#2E3135',
    textSecondary: '#B0B4BA',
  },
} as const;

export type ThemeColor = keyof typeof Colors.light & keyof typeof Colors.dark;

// 굵기마다 글꼴이 따로 있으므로 fontWeight 대신 fontFamily로 굵기를 고릅니다.
// 이름은 루트 _layout.tsx의 useFonts 키와 같아야 합니다.
export const Fonts = {
  light: 'Pretendard-Light',
  regular: 'Pretendard-Regular',
  medium: 'Pretendard-Medium',
  semiBold: 'Pretendard-SemiBold',
  bold: 'Pretendard-Bold',
  extraBold: 'Pretendard-ExtraBold',
  // 강원교육튼튼체. 제목 장식용입니다.
  gangwon: 'GangwonEduPower-ExtraBold',
  mono: Platform.select({ ios: 'ui-monospace', default: 'monospace' }),
};

export const Spacing = {
  half: 2,
  one: 4,
  two: 8,
  three: 16,
  four: 24,
  five: 32,
  six: 64,
} as const;

// 시안의 화면 폭
export const DESIGN_WIDTH = 393;
// 화면을 확대해도 시안 기준으로 이만큼의 높이는 보이게 합니다.
export const MIN_DESIGN_HEIGHT = 640;
export const BottomTabInset = Platform.select({ ios: 50, android: 80 }) ?? 0;
export const MaxContentWidth = 800;
