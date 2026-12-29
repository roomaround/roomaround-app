import { Image } from 'expo-image';
import { StyleSheet, Text, View } from 'react-native';

import { Fonts, Palette, Spacing } from '@/constants/theme';

const LEVELS = [1, 2, 3, 4, 5];

type ThemeMetaProps = {
  minutes: number;
  people: string;
  difficulty: number;
  category: string;
};

// 테마의 시간, 인원, 난이도, 카테고리
export default function ThemeMeta({ minutes, people, difficulty, category }: ThemeMetaProps) {
  return (
    <View style={styles.container}>
      <View style={styles.row}>
        <Image source={require('@/assets/images/common/time-icon-g.svg')} style={styles.icon} />
        <Text maxFontSizeMultiplier={1} style={styles.meta}>{minutes}분</Text>
      </View>
      <View style={styles.row}>
        <Image source={require('@/assets/images/common/people-icon-g.svg')} style={styles.icon} />
        <Text maxFontSizeMultiplier={1} style={styles.meta}>{people}</Text>
      </View>
      <View accessible accessibilityLabel={`난이도 5단계 중 ${difficulty}단계`} style={styles.row}>
        <Text maxFontSizeMultiplier={1} style={styles.meta}>난이도</Text>
        <View style={styles.stars}>
          {LEVELS.map((level) => (
            <Image
              key={level}
              source={
                level <= difficulty
                  ? require('@/assets/images/login/star-y.svg')
                  : require('@/assets/images/login/star-g.svg')
              }
              style={styles.star}
            />
          ))}
        </View>
      </View>
      <Text maxFontSizeMultiplier={1} style={[styles.meta, styles.category]}>{category}</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    gap: Spacing.half,
  },
  row: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 5,
  },
  icon: {
    width: 12,
    height: 12,
  },
  meta: {
    lineHeight: 17,
    color: Palette.blackAlpha60,
    fontFamily: Fonts.regular,
    fontSize: 14,
  },
  stars: {
    flexDirection: 'row',
  },
  star: {
    width: 15,
    height: 15,
  },
  category: {
    alignSelf: 'flex-start',
  },
});
