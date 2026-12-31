import { Image } from 'expo-image';
import { StatusBar } from 'expo-status-bar';
import type { ReactNode } from 'react';
import { KeyboardAvoidingView, Platform, ScrollView, StyleSheet, Text, View } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';

import BackTab, { BACK_TAB_WIDTH } from '@/components/common/BackTab';
import { Fonts, Palette, Spacing } from '@/constants/theme';
import { useDesignScale } from '@/hooks/useDesignScale';

type SheetLayoutProps = {
  title: string;
  // 화면 맨 아래에 고정하는 버튼
  footer?: ReactNode;
  // 흰 시트를 헤더에 더 가깝게 올립니다.
  raised?: boolean;
  hideBack?: boolean;
  children: ReactNode;
};

// 예약, 파티 생성, 플레이 기록, 탈퇴 화면이 함께 쓰는 배경, 헤더, 흰 시트, 하단 버튼
export default function SheetLayout({ title, footer, raised, hideBack, children }: SheetLayoutProps) {
  const insets = useSafeAreaInsets();
  // 홈 화면처럼 시안 폭으로 배치한 내용을 기기 폭에 맞춰 확대·축소합니다.
  const scale = useDesignScale();

  return (
    <View style={styles.container}>
      <StatusBar style="dark" />
      <Image
        source={require('@/assets/images/common/background.svg')}
        style={[styles.background, { height: 1616 * scale }]}
      />
      {/* Android는 키보드가 올라오면 창이 알아서 줄어들어, 여백을 또 주면 두 번 줄어듭니다. */}
      <KeyboardAvoidingView
        behavior={Platform.OS === 'ios' ? 'padding' : undefined}
        style={[styles.safeArea, { marginTop: insets.top }]}>
        {/* 축소·확대한 뒤에도 화면 끝까지 닿도록 폭과 높이를 배율만큼 거꾸로 줍니다. */}
        <View
          style={[
            styles.content,
            { width: `${100 / scale}%`, height: `${100 / scale}%`, transform: [{ scale }] },
          ]}>
          <View style={styles.header}>
            {/* 뒤로가기가 없어도 헤더 높이와 제목 위치는 그대로 둡니다. */}
            {hideBack ? <View style={styles.backSpace} /> : <BackTab />}
            <Text accessibilityRole="header" maxFontSizeMultiplier={1} style={styles.title}>
              {title}
            </Text>
            {/* 제목이 화면 가운데에 오도록 왼쪽 상자만큼 비웁니다. */}
            <View style={styles.headerSpacer} />
          </View>

          <View style={[styles.sheet, raised && styles.raisedSheet]}>
            <ScrollView showsVerticalScrollIndicator={false} keyboardShouldPersistTaps="handled">
              {children}
            </ScrollView>
            {/* 버튼이 없어도 하단 바 위로 여백을 둡니다. */}
            <View style={[styles.footer, { paddingBottom: 19 + insets.bottom / scale }]}>
              {footer}
            </View>
          </View>
        </View>
      </KeyboardAvoidingView>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    overflow: 'hidden',
    backgroundColor: Palette.white,
  },
  background: {
    position: 'absolute',
    top: 0,
    left: 0,
    right: 0,
  },
  safeArea: {
    flex: 1,
  },
  content: {
    alignSelf: 'center',
    transformOrigin: 'top',
  },
  header: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  title: {
    flex: 1,
    textAlign: 'center',
    color: Palette.black,
    fontFamily: Fonts.extraBold,
    fontSize: 24,
  },
  backSpace: {
    width: BACK_TAB_WIDTH,
    height: 53,
  },
  headerSpacer: {
    width: BACK_TAB_WIDTH,
  },
  sheet: {
    flex: 1,
    marginTop: 26,
    overflow: 'hidden',
    borderTopLeftRadius: 16,
    borderTopRightRadius: 16,
    backgroundColor: Palette.white,
  },
  raisedSheet: {
    marginTop: Spacing.three,
  },
  footer: {
    paddingTop: Spacing.two,
    paddingHorizontal: Spacing.four,
    gap: Spacing.two,
  },
});
