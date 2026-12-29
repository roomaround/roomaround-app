import { Image, type ImageProps } from 'expo-image';
import { StyleSheet, Text, View } from 'react-native';

import { Fonts, Palette, Spacing } from '@/constants/theme';

const LEVELS = [1, 2, 3, 4, 5];

type LevelRatingProps = {
  title: string;
  level: number;
  description: string;
  activeIcon: ImageProps['source'];
  inactiveIcon: ImageProps['source'];
};

export default function LevelRating({
  title,
  level,
  description,
  activeIcon,
  inactiveIcon,
}: LevelRatingProps) {
  return (
    <View
      accessible
      accessibilityLabel={`${title} 5단계 중 ${level}단계, ${description}`}
      style={styles.container}>
      <Text style={styles.title}>{title}</Text>
      <View style={styles.icons}>
        {LEVELS.map((value) => (
          <Image
            key={value}
            source={value <= level ? activeIcon : inactiveIcon}
            contentFit="contain"
            style={styles.icon}
          />
        ))}
      </View>
      <Text style={styles.description}>{description}</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    alignItems: 'center',
  },
  title: {
    color: Palette.black,
    fontFamily: Fonts.semiBold,
    fontSize: 16,
  },
  icons: {
    alignSelf: 'stretch',
    marginTop: Spacing.two,
    flexDirection: 'row',
    justifyContent: 'center',
  },
  // 좁은 화면에서는 5개가 칸을 넘지 않게 함께 줄어듭니다.
  icon: {
    flexShrink: 1,
    width: 34,
    aspectRatio: 34 / 32,
  },
  description: {
    marginTop: 3,
    color: Palette.main1,
    fontFamily: Fonts.bold,
    fontSize: 14,
  },
});
