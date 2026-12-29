import { useWindowDimensions } from 'react-native';

import { DESIGN_WIDTH } from '@/constants/theme';

// 시안 폭으로 배치한 화면을 기기 폭에 맞춰 통째로 확대·축소할 때 쓰는 배율
export function useDesignScale() {
  return useWindowDimensions().width / DESIGN_WIDTH;
}
