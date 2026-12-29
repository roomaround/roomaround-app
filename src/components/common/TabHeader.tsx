import { Image, type ImageProps } from 'expo-image';
import type { ReactNode } from 'react';
import { StyleSheet, Text, View } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';

import { Fonts, Palette, Spacing } from '@/constants/theme';
import { useDesignScale } from '@/hooks/useDesignScale';

const HEADER_HEIGHT = 85;
// 홈 로고의 삼각형(27x53)과 같은 비율
const TRIANGLE_WIDTH = 40;

type TabHeaderProps = {
  title: string;
  description: string;
  icon: ImageProps['source'];
  // 아이콘을 기울일 때 씁니다.
  iconStyle?: ImageProps['style'];
  // 사각형 바깥, 화면 맨 오른쪽 위에 두는 버튼
  action?: ReactNode;
};

export default function TabHeader({ title, description, icon, iconStyle, action }: TabHeaderProps) {
  const insets = useSafeAreaInsets();
  const scale = useDesignScale();

  // 화면째 확대·축소되므로, 상태바 높이는 배율만큼 거꾸로 줍니다.
  // 상자 높이가 고정이라 글자는 시스템 글자 크기를 따라 키우지 않습니다.
  return (
    <View style={[styles.header, { marginTop: insets.top / scale + Spacing.three }]}>
      <View style={styles.box}>
        <View style={styles.titleRow}>
          <Text accessibilityRole="header" maxFontSizeMultiplier={1} style={styles.title}>
            {title}
          </Text>
          <Image source={icon} contentFit="contain" style={[styles.icon, iconStyle]} />
        </View>
        <Text
          numberOfLines={1}
          adjustsFontSizeToFit
          maxFontSizeMultiplier={1}
          style={styles.description}>
          {description}
        </Text>
      </View>
      <View style={styles.triangle} />
      {action && <View style={styles.action}>{action}</View>}
    </View>
  );
}

const styles = StyleSheet.create({
  header: {
    flexDirection: 'row',
  },
  box: {
    width: 235,
    height: HEADER_HEIGHT,
    paddingLeft: 26,
    paddingVertical: Spacing.three,
    backgroundColor: Palette.white,
  },
  titleRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 5,
  },
  title: {
    color: Palette.black,
    fontFamily: Fonts.gangwon,
    fontSize: 24,
    letterSpacing: -1.5,
  },
  action: {
    marginLeft: 'auto',
    marginTop: Spacing.one,
    marginRight: Spacing.four,
    alignSelf: 'flex-start',
  },
  icon: {
    width: 36,
    height: 33,
  },
  description: {
    marginTop: Spacing.one,
    color: Palette.black,
    fontFamily: Fonts.regular,
    fontSize: 14,
    letterSpacing: -1,
  },
  // 왼쪽 변이 직사각형에 붙고 꼭짓점이 오른쪽을 향하는 이등변삼각형
  triangle: {
    width: 0,
    height: 0,
    borderTopWidth: HEADER_HEIGHT / 2,
    borderBottomWidth: HEADER_HEIGHT / 2,
    borderLeftWidth: TRIANGLE_WIDTH,
    borderTopColor: 'transparent',
    borderBottomColor: 'transparent',
    borderLeftColor: Palette.white,
  },
});
