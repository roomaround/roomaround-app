import { Image } from 'expo-image';
import { StyleSheet, Text, View } from 'react-native';

import { Fonts, Palette, Spacing } from '@/constants/theme';

const LEVELS = [1, 2, 3, 4, 5];

type ThemeMetaProps = {
  // 모르는 값은 null이며 '-'로 보여줍니다.
  minutes: number | null;
  people: string;
  // 서버는 '보통' 같은 문구를 줍니다. 단계 기준이 정해지지 않아 별 대신 문구로 보여줍니다.
  difficulty: number | string | null;
  category: string;
};

// 테마의 시간, 인원, 난이도, 카테고리
export default function ThemeMeta({ minutes, people, difficulty, category }: ThemeMetaProps) {
  return (
    <View style={styles.container}>
      <View style={styles.row}>
        <Image source={require('@/assets/images/common/time-icon-g.svg')} style={styles.icon} />
        <Text maxFontSizeMultiplier={1} style={styles.meta}>{minutes === null ? '-' : `${minutes}분`}</Text>
      </View>
      <View style={styles.row}>
        <Image source={require('@/assets/images/common/people-icon-g.svg')} style={styles.icon} />
        <Text maxFontSizeMultiplier={1} style={styles.meta}>{people}</Text>
      </View>
      <View
        accessible
        accessibilityLabel={
          typeof difficulty === 'number' ? `난이도 5단계 중 ${difficulty}단계` : `난이도 ${difficulty ?? '정보 없음'}`
        }
        style={styles.row}>
        <Text maxFontSizeMultiplier={1} style={styles.meta}>난이도</Text>
        {typeof difficulty === 'number' ? (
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
        ) : (
          <Text maxFontSizeMultiplier={1} style={styles.meta}>{difficulty ?? '-'}</Text>
        )}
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
