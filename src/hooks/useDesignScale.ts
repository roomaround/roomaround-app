import { useWindowDimensions } from 'react-native';

import { DESIGN_WIDTH, MIN_DESIGN_HEIGHT } from '@/constants/theme';

// 시안 폭으로 배치한 화면을 기기 폭에 맞춰 통째로 확대·축소할 때 쓰는 배율
export function useDesignScale() {
  const { width, height } = useWindowDimensions();
  // 폴더블·태블릿처럼 폭이 넓은 화면에서는 세로가 모자라지 않을 만큼만 키웁니다. 남는 폭은 양옆에 둡니다.
  return Math.min(width / DESIGN_WIDTH, Math.max(1, height / MIN_DESIGN_HEIGHT));
}
