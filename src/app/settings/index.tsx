import { Image } from 'expo-image';
import { router } from 'expo-router';
import { StatusBar } from 'expo-status-bar';
import { useState } from 'react';
import { Pressable, ScrollView, StyleSheet, Text, View } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';

import { logout } from '@/api/auth';
import BackTab, { BACK_TAB_WIDTH } from '@/components/common/BackTab';
import ProfileSummary from '@/components/my/ProfileSummary';
import { Fonts, Palette, Spacing } from '@/constants/theme';
import { clearBookmarks } from '@/hooks/useBookmarks';
import { useDesignScale } from '@/hooks/useDesignScale';
import { resetMyProfile } from '@/hooks/useProfileId';

// background.svg(393x1616)를 시안 폭에 그렸을 때의 높이
const BACKGROUND_HEIGHT = 1616;
const MENUS = [
  { label: '공지사항', icon: require('@/assets/images/my/notice.svg'), href: '/settings/notices' },
  { label: '서비스 운영 정책', icon: require('@/assets/images/my/policy.svg'), href: '/settings/policies' },
] as const;

export default function SettingsScreen() {
  const insets = useSafeAreaInsets();
  // 홈 화면처럼 시안 폭으로 배치한 내용을 기기 폭에 맞춰 확대·축소합니다.
  const scale = useDesignScale();

  const [isLoggingOut, setIsLoggingOut] = useState(false);

  // 로그인 뒤 화면으로 되돌아가지 않게 스택을 비웁니다.
  const handleLogout = async () => {
    setIsLoggingOut(true);
    await logout();
    resetMyProfile();
    clearBookmarks();
    router.dismissAll();
    router.replace('/login');
  };

  return (
    <View style={styles.container}>
      <StatusBar style="dark" />
      <Image
        source={require('@/assets/images/common/background.svg')}
        style={[styles.background, { height: BACKGROUND_HEIGHT * scale }]}
      />
      {/* 축소·확대한 뒤에도 화면 끝까지 닿도록 폭과 높이를 배율만큼 거꾸로 줍니다. */}
      <View
        style={[
          styles.content,
          { width: `${100 / scale}%`, height: `${100 / scale}%`, transform: [{ scale }] },
        ]}>
        <ScrollView
          bounces={false}
          showsVerticalScrollIndicator={false}
          contentContainerStyle={styles.scroll}>
          <View style={[styles.header, { marginTop: insets.top / scale + Spacing.three }]}>
            <BackTab />
            <Text accessibilityRole="header" maxFontSizeMultiplier={1} style={styles.title}>
              설정
            </Text>
            {/* 제목이 화면 가운데에 오도록 왼쪽 버튼만큼 비웁니다. */}
            <View style={styles.headerSpacer} />
          </View>
          <View style={[styles.sheet, { paddingBottom: insets.bottom / scale + 25 }]}>
            <Image
              source={require('@/assets/images/my/character-setting.svg')}
              style={styles.character}
            />
            <ProfileSummary />

            <View style={styles.menus}>
              {MENUS.map(({ label, icon, href }) => (
                <Pressable
                  key={label}
                  accessibilityRole="button"
                  onPress={() => router.push(href)}
                  style={styles.menu}>
                  <Image source={icon} style={styles.menuIcon} />
                  <Text style={styles.menuText}>{label}</Text>
                  <Image
                    source={require('@/assets/images/login/next.svg')}
                    contentFit="fill"
                    style={styles.menuNext}
                  />
                </Pressable>
              ))}
            </View>

            <View style={styles.footer}>
              <Pressable
                accessibilityRole="button"
                disabled={isLoggingOut}
                onPress={handleLogout}
                style={styles.logout}>
                <Text style={styles.logoutText}>로그아웃</Text>
              </Pressable>
              <Pressable
                accessibilityRole="button"
                hitSlop={Spacing.three}
                onPress={() => router.push('/settings/withdraw')}
                style={styles.withdraw}>
                <Text style={styles.withdrawText}>회원 탈퇴하기</Text>
              </Pressable>
            </View>
          </View>
        </ScrollView>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    overflow: 'hidden',
    backgroundColor: Palette.white,
  },
  content: {
    alignSelf: 'center',
    transformOrigin: 'top',
  },
  background: {
    position: 'absolute',
    top: 0,
    left: 0,
    right: 0,
  },
  scroll: {
    flexGrow: 1,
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
  headerSpacer: {
    width: BACK_TAB_WIDTH,
  },
  sheet: {
    flexGrow: 1,
    marginTop: Spacing.three,
    paddingHorizontal: Spacing.four,
    paddingTop: 25,
    borderTopLeftRadius: 16,
    borderTopRightRadius: 16,
    backgroundColor: Palette.white,
  },
  // 헤더 오른쪽에서 흰색 영역의 윗변에 올려놓습니다. 높이(79)만큼 위로 올립니다.
  character: {
    position: 'absolute',
    top: -75,
    right: Spacing.four,
    width: 52,
    height: 79,
  },
  menus: {
    marginTop: 50,
    gap: Spacing.two,
  },
  menu: {
    minHeight: 44,
    flexDirection: 'row',
    alignItems: 'center',
    gap: 11,
  },
  menuIcon: {
    width: 20,
    height: 20,
  },
  menuText: {
    flex: 1,
    color: Palette.black,
    fontFamily: Fonts.semiBold,
    fontSize: 15,
  },
  // next.svg는 40x40 안에 4x8 화살표가 있어, 60x45로 그려 6x9로 맞추고 빈 둘레는 당깁니다.
  menuNext: {
    width: 60,
    height: 45,
    marginLeft: -30,
    marginRight: -24,
    marginVertical: -18,
  },
  footer: {
    marginTop: 'auto',
    paddingTop: Spacing.four,
  },
  logout: {
    height: 48,
    justifyContent: 'center',
    alignItems: 'center',
    borderWidth: 1,
    borderColor: Palette.danger,
    borderRadius: 8,
  },
  logoutText: {
    color: Palette.danger,
    fontFamily: Fonts.semiBold,
    fontSize: 18,
    letterSpacing: -0.45,
  },
  withdraw: {
    marginTop: 9,
    alignSelf: 'center',
  },
  withdrawText: {
    color: Palette.grey1,
    fontFamily: Fonts.regular,
    fontSize: 14,
    letterSpacing: -0.35,
  },
});
