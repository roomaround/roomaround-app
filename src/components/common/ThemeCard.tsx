import { Image, type ImageSource } from 'expo-image';
import { StyleSheet, Text, View } from 'react-native';

import { Fonts, Palette, Spacing } from '@/constants/theme';

const LEVELS = [1, 2, 3, 4, 5];

export type ThemeCardProps = {
  image: ImageSource | number;
  title: string;
  minutes: number;
  people: string;
  difficulty: number;
  category: string;
};

export default function ThemeCard({
  image,
  title,
  minutes,
  people,
  difficulty,
  category,
}: ThemeCardProps) {
  return (
    <View style={styles.card}>
      <Image source={image} style={styles.poster} />
      <Text numberOfLines={1} style={styles.title}>
        {title}
      </Text>
      <View style={styles.row}>
        <Image source={require('@/assets/images/common/time-icon-g.svg')} style={styles.icon} />
        <Text style={styles.meta}>{minutes}분</Text>
      </View>
      <View style={styles.row}>
        <Image source={require('@/assets/images/common/people-icon-g.svg')} style={styles.icon} />
        <Text style={styles.meta}>{people}</Text>
      </View>
      <View accessible accessibilityLabel={`난이도 5단계 중 ${difficulty}단계`} style={styles.row}>
        <Text style={styles.meta}>난이도</Text>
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
      <Text style={[styles.meta, styles.category]}>{category}</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  card: {
    flex: 1,
    gap: Spacing.half,
  },
  poster: {
    width: '100%',
    aspectRatio: 3 / 4,
    borderTopLeftRadius: 40,
    borderTopRightRadius: 40,
    borderBottomLeftRadius: 8,
    borderBottomRightRadius: 8,
  },
  // 카드의 gap(2)과 합쳐 사진과 8px 떨어집니다.
  title: {
    marginTop: 6,
    color: Palette.black,
    fontFamily: Fonts.semiBold,
    fontSize: 16,
    letterSpacing: -0.4,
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
