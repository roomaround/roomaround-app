import { Image, type ImageSource } from 'expo-image';
import type { ReactNode } from 'react';
import { Pressable, StyleSheet, Text, View } from 'react-native';

import { Fonts, Palette, Spacing } from '@/constants/theme';

const LEVELS = [1, 2, 3, 4, 5];

export type ThemeCardProps = {
  image: ImageSource | number;
  title: string;
  minutes: number;
  people: string;
  difficulty: number;
  category: string;
  // 사진의 가로/세로 비율
  posterRatio?: number;
  // 제목 오른쪽 끝에 두는 버튼
  titleAction?: ReactNode;
  onPress?: () => void;
};

export default function ThemeCard({
  image,
  title,
  minutes,
  people,
  difficulty,
  category,
  posterRatio = 3 / 4,
  titleAction,
  onPress,
}: ThemeCardProps) {
  return (
    // 카드 어디를 눌러도 열립니다. 화면 낭독기에는 안쪽의 사진 버튼으로 알립니다.
    <Pressable accessible={false} onPress={onPress} style={styles.card}>
      <Pressable accessibilityRole="button" accessibilityLabel={`${title} 상세 보기`} onPress={onPress}>
        <Image source={image} style={[styles.poster, { aspectRatio: posterRatio }]} />
      </Pressable>
      <View style={[styles.titleRow, titleAction ? styles.titleRowWithAction : null]}>
        <Text numberOfLines={1} style={styles.title}>
          {title}
        </Text>
        {titleAction}
      </View>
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
    </Pressable>
  );
}

const styles = StyleSheet.create({
  card: {
    flex: 1,
    gap: Spacing.half,
  },
  poster: {
    width: '100%',
    borderTopLeftRadius: 40,
    borderTopRightRadius: 40,
    borderBottomLeftRadius: 8,
    borderBottomRightRadius: 8,
  },
  // 카드의 gap(2)과 합쳐 사진과 8px 떨어집니다.
  titleRow: {
    marginTop: 6,
    flexDirection: 'row',
    alignItems: 'center',
  },
  // 버튼이 있는 카드는 제목 아래도 8px 띄웁니다.
  titleRowWithAction: {
    marginBottom: 6,
  },
  title: {
    flex: 1,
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
