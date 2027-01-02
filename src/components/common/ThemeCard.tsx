import { Image, type ImageSource } from 'expo-image';
import type { ReactNode } from 'react';
import { Pressable, StyleSheet, Text, View } from 'react-native';

import ThemeMeta from '@/components/common/ThemeMeta';
import { Fonts, Palette, Spacing } from '@/constants/theme';

export type ThemeCardProps = {
  // 사진이 없으면 null
  image: ImageSource | number | string | null;
  title: string;
  minutes: number | null;
  people: string;
  difficulty: number | string | null;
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
      <ThemeMeta
        minutes={minutes}
        people={people}
        difficulty={difficulty}
        category={category}
      />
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
    backgroundColor: Palette.grey2,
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
});
