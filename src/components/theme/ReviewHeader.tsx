import { Image } from 'expo-image';
import type { ReactNode } from 'react';
import { StyleSheet, Text, View } from 'react-native';

import { Fonts, Palette } from '@/constants/theme';
import { MOCK_REVIEW_COUNT } from '@/mocks/reviews';

const LEVELS = [1, 2, 3, 4, 5];

type ReviewHeaderProps = {
  // 별을 화면 오른쪽 끝에 붙입니다.
  starsAtEnd?: boolean;
  children?: ReactNode;
};

export default function ReviewHeader({ starsAtEnd, children }: ReviewHeaderProps) {
  return (
    <View style={styles.header}>
      <Text accessibilityRole="header" style={styles.headerTitle}>
        탈출후기
      </Text>
      <Text style={styles.count}>({MOCK_REVIEW_COUNT})</Text>
      <View style={[styles.headerStars, starsAtEnd && styles.starsAtEnd]}>
        {LEVELS.map((level) => (
          <Image
            key={level}
            source={require('@/assets/images/login/star-y.svg')}
            style={styles.headerStar}
          />
        ))}
      </View>
      {children}
    </View>
  );
}

const styles = StyleSheet.create({
  header: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  headerTitle: {
    color: Palette.black,
    fontFamily: Fonts.semiBold,
    fontSize: 20,
  },
  count: {
    color: Palette.black,
    fontFamily: Fonts.medium,
    fontSize: 14,
  },
  headerStars: {
    marginLeft: 10,
    flexDirection: 'row',
  },
  headerStar: {
    width: 19,
    height: 19,
  },
  starsAtEnd: {
    marginLeft: 'auto',
  },
});
