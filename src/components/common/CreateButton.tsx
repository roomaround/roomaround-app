import { Image } from 'expo-image';
import { Pressable, StyleSheet, Text } from 'react-native';
import Animated from 'react-native-reanimated';

import { Fonts, Palette, Spacing } from '@/constants/theme';
import { useDesignScale } from '@/hooks/useDesignScale';

type CreateButtonProps = {
  label: string;
  hidden: boolean;
  onPress?: () => void;
};

// 화면 아래 가운데에 떠 있는 만들기 버튼
export default function CreateButton({ label, hidden, onPress }: CreateButtonProps) {
  const scale = useDesignScale();

  // 하단 내비게이션이 화면에 16px 겹치므로, 그 위로 21px 띄웁니다.
  return (
    <Animated.View
      style={[styles.area, { bottom: Spacing.three / scale + 21 }, hidden && styles.areaHidden]}>
      <Pressable accessibilityRole="button" onPress={onPress} style={styles.button}>
        <Image source={require('@/assets/images/party/plus.svg')} style={styles.plus} />
        <Text maxFontSizeMultiplier={1} style={styles.text}>{label}</Text>
      </Pressable>
    </Animated.View>
  );
}

const styles = StyleSheet.create({
  area: {
    position: 'absolute',
    left: 0,
    right: 0,
    alignItems: 'center',
    // 버튼 옆의 빈 곳은 터치가 목록으로 넘어가게 합니다.
    pointerEvents: 'box-none',
    transform: [{ translateY: 0 }],
    transitionProperty: 'transform',
    transitionDuration: 250,
  },
  // 버튼 높이와 아래 간격을 더한 것보다 많이 내려 화면 밖으로 보냅니다.
  areaHidden: {
    transform: [{ translateY: 140 }],
  },
  button: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 9,
    paddingVertical: 20,
    paddingHorizontal: 25,
    borderRadius: 99,
    backgroundColor: Palette.main1,
    // Figma의 Drop shadow (X 0, Y 4, Blur 4, Spread 0, 검정 25%)
    boxShadow: [
      { offsetX: 0, offsetY: 4, blurRadius: 4, spreadDistance: 0, color: Palette.blackAlpha25 },
    ],
  },
  plus: {
    width: 9,
    height: 9,
  },
  text: {
    color: Palette.white,
    fontFamily: Fonts.semiBold,
    fontSize: 16,
    letterSpacing: -0.4,
  },
});
