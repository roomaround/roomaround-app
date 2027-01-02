import { Image } from 'expo-image';
import { router } from 'expo-router';
import { StatusBar } from 'expo-status-bar';
import { useState } from 'react';
import { Platform, Pressable, StyleSheet, Text, View } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';

import { loginWithApple } from '@/api/appleLogin';
import { ApiError } from '@/api/client';
import { Fonts, Palette, Spacing } from '@/constants/theme';

const HEADER_HEIGHT = 44;

const PROVIDERS = [
  {
    id: 'google',
    label: 'Google로 시작하기',
    icon: require('@/assets/images/login/google.svg'),
    backgroundColor: Palette.white,
    borderColor: Palette.grey2,
    color: Palette.black,
  },
  {
    id: 'kakao',
    label: 'Kakao로 시작하기',
    icon: require('@/assets/images/login/kako.svg'),
    backgroundColor: Palette.kakao,
    borderColor: Palette.kakao,
    color: Palette.black,
  },
  {
    id: 'apple',
    label: 'Apple로 시작하기',
    icon: require('@/assets/images/login/apple.svg'),
    backgroundColor: Palette.black,
    borderColor: Palette.black,
    color: Palette.whiteAlpha85,
  },
];

export default function LoginScreen() {
  const insets = useSafeAreaInsets();
  // 서버가 Android의 Apple 로그인을 거부하므로 iOS에서만 보여줍니다.
  // 개발 모드에서는 디자인 확인용으로 Android에도 보여줍니다.
  const providers = PROVIDERS.filter(({ id }) => id !== 'apple' || Platform.OS === 'ios' || __DEV__);

  const [isLoggingIn, setIsLoggingIn] = useState(false);
  const [errorMessage, setErrorMessage] = useState<string | null>(null);

  const handleAppleLogin = async () => {
    setIsLoggingIn(true);
    setErrorMessage(null);
    try {
      const nextStep = await loginWithApple();
      if (nextStep === 'AUTHENTICATED') {
        // 로그인 화면으로 되돌아가지 않게 스택을 비웁니다.
        if (router.canDismiss()) router.dismissAll();
        router.replace('/');
      } else if (nextStep === 'COMPLETE_SIGNUP') {
        // TODO: 이메일 입력 화면을 정하면 가입 토큰을 넘겨 가입 API를 연결합니다.
        router.push('/signup');
      }
    } catch (error) {
      const limited = error instanceof ApiError && error.status === 429;
      setErrorMessage(
        limited ? '잠시 후 다시 시도해 주세요.' : '로그인하지 못했어요. 다시 시도해 주세요.',
      );
    }
    setIsLoggingIn(false);
  };

  return (
    <View style={styles.container}>
      <StatusBar style="dark" />
      <Image
        source={require('@/assets/images/common/star4-r.svg')}
        style={[styles.cornerStar, { top: insets.top + HEADER_HEIGHT + Spacing.three }]}
      />

      {/* 위아래 여백을 4:5로 나눠 '간편 로그인'을 화면 가운데보다 살짝 위에 둡니다. */}
      <View style={styles.top}>
        <Image source={require('@/assets/images/common/door.png')} style={styles.door} />
      </View>
      <View>
        <Image source={require('@/assets/images/common/star2-y.svg')} style={styles.titleStar} />
        <Text style={styles.title}>간편 로그인</Text>
      </View>
      <View style={styles.bottom}>
        <Text style={styles.description}>계속하려면 로그인하세요</Text>
        <View style={styles.buttons}>
          {providers.map((provider) => (
            // TODO: Google과 Kakao 로그인을 연결합니다. 지금은 iOS의 Apple만 동작합니다.
            <Pressable
              key={provider.id}
              accessibilityRole="button"
              disabled={isLoggingIn}
              onPress={
                provider.id === 'apple' && Platform.OS === 'ios' ? handleAppleLogin : undefined
              }
              style={[
                styles.button,
                { backgroundColor: provider.backgroundColor, borderColor: provider.borderColor },
              ]}>
              <Image source={provider.icon} style={styles.icon} />
              <Text style={[styles.buttonText, { color: provider.color }]}>{provider.label}</Text>
            </Pressable>
          ))}
        </View>
        {errorMessage && (
          <Text accessibilityLiveRegion="polite" style={styles.error}>
            {errorMessage}
          </Text>
        )}
      </View>

      <View style={[styles.signupRow, { bottom: insets.bottom + Spacing.five }]}>
        <Text style={styles.signupGuide}>계정이 아직 없으신가요?</Text>
        <Pressable
          accessibilityRole="button"
          hitSlop={Spacing.three}
          onPress={() => router.push('/signup')}>
          <Text style={styles.signupText}>회원가입</Text>
        </Pressable>
      </View>

      <View style={[styles.header, { top: insets.top }]}>
        <Pressable
          accessibilityRole="button"
          accessibilityLabel="뒤로가기"
          hitSlop={Spacing.two}
          onPress={() => router.back()}>
          <Image source={require('@/assets/images/common/back_icon.svg')} style={styles.backIcon} />
        </Pressable>
        {/* 홈은 로그인이 필요해, 비회원도 볼 수 있는 테마 탐색으로 보냅니다. */}
        <Pressable
          accessibilityRole="button"
          hitSlop={Spacing.three}
          onPress={() => router.push('/explore')}>
          {/* 기본 밑줄은 두께를 바꿀 수 없어, Bold 획 두께에 맞춘 선을 직접 긋습니다. */}
          <View style={styles.browseUnderline}>
            <Text style={styles.browse}>둘러보기</Text>
          </View>
        </Pressable>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  error: {
    marginTop: Spacing.two,
    textAlign: 'center',
    color: Palette.danger,
    fontFamily: Fonts.medium,
    fontSize: 14,
  },
  container: {
    flex: 1,
    backgroundColor: Palette.white,
  },
  header: {
    position: 'absolute',
    left: 0,
    right: 0,
    height: HEADER_HEIGHT,
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingHorizontal: Spacing.four,
  },
  backIcon: {
    width: 28,
    height: 28,
  },
  browse: {
    color: Palette.black,
    fontFamily: Fonts.bold,
    fontSize: 16,
    letterSpacing: -0.5,
    // 글꼴의 아래 여백만큼 당겨 밑줄을 글자에 붙입니다.
    marginBottom: -2,
  },
  browseUnderline: {
    borderBottomWidth: 2,
    borderBottomColor: Palette.black,
  },
  cornerStar: {
    position: 'absolute',
    left: -10,
    width: 70,
    height: 70,
  },
  top: {
    flex: 4,
    justifyContent: 'flex-end',
    alignItems: 'center',
  },
  door: {
    width: 220,
    height: 147,
    marginBottom: Spacing.four,
  },
  title: {
    color: Palette.black,
    fontFamily: Fonts.medium,
    fontSize: 24,
    lineHeight: 32,
    letterSpacing: -0.5,
    textAlign: 'center',
  },
  titleStar: {
    position: 'absolute',
    right: -(Spacing.five + Spacing.three),
    // 글자 줄(32)의 가운데에 별의 가운데를 맞춥니다.
    top: (32 - 140) / 2,
    width: 140,
    height: 140,
  },
  bottom: {
    flex: 5,
    alignItems: 'center',
  },
  description: {
    marginTop: 6,
    color: Palette.black,
    fontFamily: Fonts.regular,
    fontSize: 15,
    letterSpacing: -0.375,
  },
  buttons: {
    alignSelf: 'stretch',
    paddingHorizontal: Spacing.three,
    marginTop: 58,
    gap: 6,
  },
  button: {
    width: '100%',
    maxWidth: 345,
    height: 48,
    alignSelf: 'center',
    justifyContent: 'center',
    alignItems: 'center',
    borderRadius: 12,
    borderWidth: StyleSheet.hairlineWidth,
  },
  icon: {
    position: 'absolute',
    left: 22,
    width: 24,
    height: 24,
  },
  buttonText: {
    fontFamily: Fonts.semiBold,
    fontSize: 16,
    lineHeight: 20,
  },
  signupRow: {
    position: 'absolute',
    left: 0,
    right: 0,
    flexDirection: 'row',
    justifyContent: 'center',
    gap: 11,
  },
  signupGuide: {
    color: Palette.grey1,
    fontFamily: Fonts.medium,
    fontSize: 14,
    letterSpacing: -0.5,
  },
  signupText: {
    color: Palette.main1,
    fontFamily: Fonts.semiBold,
    fontSize: 14,
  },
});
