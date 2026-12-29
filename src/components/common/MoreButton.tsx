import { Image } from 'expo-image';
import { Pressable, StyleSheet, Text } from 'react-native';

import { Fonts, Palette, Spacing } from '@/constants/theme';

type MoreButtonProps = {
  onPress?: () => void;
};

export default function MoreButton({ onPress }: MoreButtonProps) {
  return (
    <Pressable
      accessibilityRole="button"
      hitSlop={Spacing.three}
      onPress={onPress}
      style={styles.more}>
      <Text style={styles.text}>더보기</Text>
      <Image
        source={require('@/assets/images/login/next.svg')}
        tintColor={Palette.grey1}
        style={styles.icon}
      />
    </Pressable>
  );
}

const styles = StyleSheet.create({
  more: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: Spacing.one,
  },
  text: {
    color: Palette.grey1,
    fontFamily: Fonts.regular,
    fontSize: 12,
  },
  // next.svg는 40x40 안에 4x8 화살표가 있어, 20으로 그려 화살표를 2x4로 맞추고 빈 둘레는 당깁니다.
  icon: {
    width: 20,
    height: 20,
    marginLeft: -10,
    marginRight: -8,
  },
});
