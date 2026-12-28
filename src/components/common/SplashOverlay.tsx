import { Image } from 'expo-image';
import * as SplashScreen from 'expo-splash-screen';
import { StatusBar } from 'expo-status-bar';
import { useEffect, useState } from 'react';
import { StyleSheet, Text, View } from 'react-native';
import Animated, { FadeOut } from 'react-native-reanimated';
import { useSafeAreaInsets } from 'react-native-safe-area-context';

import { Fonts, Palette, Spacing } from '@/constants/theme';

const SPLASH_DURATION = 3000;
// 선이 다 그려진 뒤에 별이 나타납니다. 합쳐서 SPLASH_DURATION보다 짧아야 합니다.
const LINE_DELAY = 200;
const LINE_DURATION = 1000;
const STAR_DURATION = 350;

export default function SplashOverlay() {
  const insets = useSafeAreaInsets();

  const [visible, setVisible] = useState(true);

  useEffect(() => {
    const timer = setTimeout(() => setVisible(false), SPLASH_DURATION);
    return () => clearTimeout(timer);
  }, []);

  if (!visible) return null;

  return (
    <Animated.View exiting={FadeOut} onLayout={() => SplashScreen.hideAsync()} style={styles.overlay}>
      <StatusBar style="dark" />
      {/* 위아래 영역의 크기를 같게 해서 문구를 화면 정가운데에 둡니다. */}
      <View style={styles.top}>
        <Image source={require('@/assets/images/splash/character.png')} style={styles.character} />
        <Image source={require('@/assets/images/splash/roomaround.svg')} style={styles.logo} />
      </View>
      <Text style={styles.text}>{'각자의 취향을 모아,\n우리에게 딱 맞는 방탈출'}</Text>
      <View style={styles.bottom} />
      <View style={[styles.decoration, { bottom: insets.bottom + Spacing.six + Spacing.four }]}>
        {/* 가리고 있던 영역을 왼쪽부터 넓혀 선이 그려지는 것처럼 보이게 합니다. */}
        <View style={styles.line}>
          <Animated.View style={styles.lineReveal}>
            <Image source={require('@/assets/images/splash/line.svg')} style={styles.line} />
          </Animated.View>
        </View>
        <Animated.View style={styles.star}>
          <Image source={require('@/assets/images/splash/star.svg')} style={StyleSheet.absoluteFill} />
        </Animated.View>
      </View>
    </Animated.View>
  );
}

const styles = StyleSheet.create({
  overlay: {
    ...StyleSheet.absoluteFill,
    backgroundColor: Palette.main2,
    zIndex: 1000,
  },
  top: {
    flex: 1,
    justifyContent: 'flex-end',
    alignItems: 'flex-start',
    paddingLeft: '14%',
    gap: Spacing.three,
  },
  bottom: {
    flex: 1,
  },
  character: {
    width: 220,
    height: 147,
    // 이미지의 투명 여백만큼 더 왼쪽으로 당깁니다.
    marginLeft: -(Spacing.five + Spacing.four),
  },
  logo: {
    marginBottom: Spacing.three,
    width: 74,
    height: 70,
  },
  text: {
    paddingLeft: '14%',
    color: Palette.main1,
    fontFamily: Fonts.regular,
    fontSize: 20,
    lineHeight: 28,
    textAlign: 'left',
  },
  decoration: {
    position: 'absolute',
    left: 0,
    flexDirection: 'row',
    alignItems: 'flex-end',
    gap: Spacing.two,
  },
  line: {
    width: 279,
    height: 129,
  },
  lineReveal: {
    height: 129,
    overflow: 'hidden',
    animationName: { from: { width: 0 }, to: { width: 279 } },
    animationDuration: LINE_DURATION,
    animationDelay: LINE_DELAY,
    animationTimingFunction: 'ease-in-out',
    animationFillMode: 'both',
  },
  // 별은 선의 오른쪽 끝에 살짝 걸치게 둡니다.
  star: {
    width: 38,
    height: 38,
    marginLeft: -Spacing.four,
    marginBottom: 6,
    // 작게 시작해 살짝 커졌다가 제 크기로 돌아옵니다.
    animationName: {
      from: { opacity: 0, transform: [{ scale: 0 }] },
      '70%': { opacity: 1, transform: [{ scale: 1.3 }] },
      to: { opacity: 1, transform: [{ scale: 1 }] },
    },
    animationDuration: STAR_DURATION,
    animationDelay: LINE_DELAY + LINE_DURATION,
    animationFillMode: 'both',
  },
});
