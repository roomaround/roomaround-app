import { useRef, useState } from 'react';
import type { NativeScrollEvent, NativeSyntheticEvent } from 'react-native';

// 아래로 내리면 숨기고, 위로 올리면 다시 보여줄 때 씁니다.
export function useHideOnScroll(bottomPadding: number) {
  const [hidden, setHidden] = useState(false);
  const lastScrollY = useRef(0);

  const handleScroll = (event: NativeSyntheticEvent<NativeScrollEvent>) => {
    const { contentOffset, contentSize, layoutMeasurement } = event.nativeEvent;
    const y = Math.max(contentOffset.y, 0);
    // 아래 여백만 움직일 정도면 스크롤이 안 되는 것으로 보고 남깁니다.
    const isScrollable = contentSize.height - layoutMeasurement.height > bottomPadding;
    if (y !== lastScrollY.current) setHidden(isScrollable && y > lastScrollY.current);
    lastScrollY.current = y;
  };

  return { hidden, handleScroll };
}
