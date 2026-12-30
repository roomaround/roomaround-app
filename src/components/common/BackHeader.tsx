import { Image } from 'expo-image';
import { router } from 'expo-router';
import type { ReactNode } from 'react';
import { Pressable, StyleSheet, Text, View } from 'react-native';

import { Fonts, Palette, Spacing } from '@/constants/theme';

const HEADER_HEIGHT = 44;

type BackHeaderProps = {
  // 화면 가운데에 두는 제목
  title?: string;
  // 오른쪽 끝에 두는 버튼
  right?: ReactNode;
};

export default function BackHeader({ title, right }: BackHeaderProps) {
  return (
    <View style={styles.header}>
      {/* 양옆 버튼 폭과 상관없이 가운데에 오도록 헤더 전체에 겹쳐 둡니다. */}
      {title && (
        <Text accessibilityRole="header" maxFontSizeMultiplier={1} style={styles.title}>
          {title}
        </Text>
      )}
      <Pressable
        accessibilityRole="button"
        accessibilityLabel="뒤로가기"
        hitSlop={Spacing.two}
        onPress={() => router.back()}>
        <Image source={require('@/assets/images/common/back_icon.svg')} style={styles.backIcon} />
      </Pressable>
      {right}
    </View>
  );
}

const styles = StyleSheet.create({
  header: {
    height: HEADER_HEIGHT,
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  title: {
    position: 'absolute',
    left: 0,
    right: 0,
    textAlign: 'center',
    color: Palette.black,
    fontFamily: Fonts.semiBold,
    fontSize: 24,
    letterSpacing: -1,
  },
  backIcon: {
    width: 28,
    height: 28,
    // 아이콘 안의 왼쪽 여백만큼 당겨, 화살표 끝을 화면 여백에 맞춥니다.
    marginLeft: -4,
  },
});
