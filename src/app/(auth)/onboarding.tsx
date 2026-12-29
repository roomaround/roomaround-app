import { Image } from 'expo-image';
import { router, useFocusEffect } from 'expo-router';
import { StatusBar } from 'expo-status-bar';
import { useCallback, useState } from 'react';
import { BackHandler, Pressable, StyleSheet, Text, useWindowDimensions, View } from 'react-native';
import Animated, { FadeIn, FadeOut } from 'react-native-reanimated';
import { useSafeAreaInsets } from 'react-native-safe-area-context';

import { Fonts, Palette, Spacing } from '@/constants/theme';

const HEADER_HEIGHT = 44;
const BUTTON_HEIGHT = 48;
const BUTTON_STAR_SIZE = 230;
const BUTTON_STAR_RIGHT = -(Spacing.six + Spacing.five + Spacing.four);
const LOGIN_ROW_HEIGHT = 28;
const PAGE_FADE_DURATION = 350;
const DESIGN_WIDTH = 390;
// 시안(390x844)에서 하단 바(34)를 뺀 높이
const DESIGN_HEIGHT = 810;
// 시안 기준 이미지 크기
const IMAGE_SIZE = 350;
// 이미지와 제목 사이 간격 비율
const TITLE_GAP_RATIO = 20 / 844;

// 장식 크기는 시안 기준입니다.
const PAGES = [
  {
    image: require('@/assets/images/onboarding/image1.svg'),
    title: '이번엔 어떤 방으로\n모험을 떠나볼까요?',
    description: '전국 방탈출 2,500개의 테마를 편리하게 찾아요.',
    decoration: { source: require('@/assets/images/onboarding/map.svg'), width: 105, height: 100, top: -Spacing.three, right: 10 },
    star: { source: require('@/assets/images/common/star4-y.svg'), size: 40, left: 0 },
    hasButtonStar: true,
  },
  {
    image: require('@/assets/images/onboarding/image2.svg'),
    title: '이미 탈출한 방은 빼고,\n우리의 취향에 맞게',
    description: '우리 파티에 딱 맞는 테마를 추천해요.',
    decoration: { source: require('@/assets/images/onboarding/puzzle.svg'), width: 116, height: 124, top: -Spacing.five, right: 0 },
    star: { source: require('@/assets/images/common/star2-r.svg'), size: 116, left: -Spacing.five},
    hasButtonStar: false,
  },
  {
    image: require('@/assets/images/onboarding/image3.svg'),
    title: '탈출은 끝나도,\n탐험은 이어지니까',
    description: '방탈출의 새로운 기준, 방방곳곳에서 탐험을 이어가요.',
    decoration: { source: require('@/assets/images/onboarding/signs.svg'), width: 87, height: 92, top: -Spacing.one, right: 30 },
    star: { source: require('@/assets/images/common/star2-y.svg'), size: 90, right: -35 },
    hasButtonStar: false,
  },
];

export default function OnboardingScreen() {
  const insets = useSafeAreaInsets();
  const { width, height } = useWindowDimensions();
  // 폭과 높이 중 더 빠듯한 쪽에 맞춰 이미지와 장식의 크기를 정합니다.
  const scale = Math.min(width / DESIGN_WIDTH, (height - insets.bottom) / DESIGN_HEIGHT);
  const imageSize = IMAGE_SIZE * scale;
  // 글자와 버튼 뒤의 별은 작은 기기에서 줄이기만 하고, 큰 기기에서 키우지 않습니다.
  const shrink = Math.min(1, scale);
  // 페이지는 이전·다음 버튼으로만 이동합니다. 스와이프는 지원하지 않습니다.
  const [page, setPage] = useState(0);
  const { image, title, description, decoration, star, hasButtonStar } = PAGES[page];
  const isLast = page === PAGES.length - 1;

  // Android 뒤로 가기도 화면의 뒤로가기 버튼과 같게 이전 페이지로 갑니다.
  // 다른 화면이 위에 있을 때 뒤로 가기를 가로채지 않도록, 온보딩이 보일 때만 등록합니다.
  useFocusEffect(
    useCallback(() => {
      if (page === 0) return;
      const subscription = BackHandler.addEventListener('hardwareBackPress', () => {
        setPage(page - 1);
        return true;
      });
      return () => subscription.remove();
    }, [page]),
  );

  return (
    <View style={styles.container}>
      <StatusBar style="dark" />
      {/* 페이지가 바뀌면 이전 내용은 사라지고 새 내용이 나타나며 겹쳐 전환됩니다. */}
      <Animated.View
        key={page}
        entering={FadeIn.duration(PAGE_FADE_DURATION)}
        exiting={FadeOut.duration(PAGE_FADE_DURATION)}
        pointerEvents="none"
        style={StyleSheet.absoluteFill}>
        {/* 위아래 여백을 1:2로 나눠 이미지를 화면 가운데보다 위에 둡니다. */}
        <View style={styles.topSpacer} />
        <Image
          source={image}
          style={[styles.image, { width: imageSize, height: imageSize }]}
        />
        <View style={styles.bottomSpacer}>
          <Image
            source={decoration.source}
            style={[
              styles.map,
              {
                top: decoration.top,
                right: decoration.right,
                width: decoration.width * scale,
                height: decoration.height * scale,
              },
            ]}
          />
          {isLast && (
            <Image
              source={require('@/assets/images/common/star4-r.svg')}
              style={[styles.titleStar, { top: height * TITLE_GAP_RATIO - 45 }]}
            />
          )}
          <Text
            maxFontSizeMultiplier={1.2}
            style={[
              styles.title,
              { marginTop: height * TITLE_GAP_RATIO, fontSize: 32 * shrink, lineHeight: 42 * shrink },
            ]}>
            {title}
          </Text>
          <Text
            maxFontSizeMultiplier={1.2}
            style={[styles.description, { fontSize: 16 * shrink, lineHeight: 24 * shrink }]}>
            {description}
          </Text>
        </View>

        <Image
          source={star.source}
          style={[
            styles.smallStar,
            { top: insets.top + HEADER_HEIGHT, left: star.left, right: star.right, width: star.size, height: star.size },
          ]}
        />
      </Animated.View>

      {/* 별을 버튼보다 먼저 그려 뒤에 두면, 반투명한 버튼 배경 너머로 겹친 부분이 비칩니다. */}
      <View
        style={[
          styles.footer,
          // 마지막 페이지는 로그인 줄만큼 내려 버튼 위치를 다른 페이지와 맞춥니다.
          {
            bottom:
              insets.bottom + Spacing.six - (isLast ? LOGIN_ROW_HEIGHT : 0),
          },
        ]}>
        {hasButtonStar && (
          <Image
            source={require('@/assets/images/common/star2-r.svg')}
            style={[
              styles.buttonStar,
              {
                right: BUTTON_STAR_RIGHT * shrink,
                top: (BUTTON_HEIGHT - BUTTON_STAR_SIZE * shrink) / 2,
                width: BUTTON_STAR_SIZE * shrink,
                height: BUTTON_STAR_SIZE * shrink,
              },
            ]}
          />
        )}
        {/* 마지막 페이지의 버튼은 회원가입으로 이동합니다. */}
        <Pressable
          accessibilityRole="button"
          onPress={() => (isLast ? router.push('/signup') : setPage(page + 1))}
          style={[styles.button, isLast && styles.startButton]}>
          <Text style={[styles.buttonText, isLast && styles.startButtonText]}>
            {isLast ? '탐험 시작하기' : '다음으로'}
          </Text>
        </Pressable>
        {isLast && (
          <View style={styles.loginRow}>
            <Text style={styles.loginGuide}>이미 계정이 있으신가요?</Text>
            <Pressable
              accessibilityRole="button"
              hitSlop={Spacing.three}
              onPress={() => router.push('/login')}>
              <Text style={styles.loginText}>로그인</Text>
            </Pressable>
          </View>
        )}
      </View>

      <View style={[styles.top, { top: insets.top }]}>
        <View style={styles.header}>
          <View
            accessible
            accessibilityLabel={`${PAGES.length}페이지 중 ${page + 1}페이지`}
            style={styles.indicator}>
            {Array.from({ length: PAGES.length }, (_, index) => (
              <View
                key={index}
                style={[
                  styles.dot,
                  index <= page && styles.dotActive,
                  index === page && styles.dotCurrent,
                ]}
              />
            ))}
          </View>
          {page > 0 && (
            <Pressable
              accessibilityRole="button"
              accessibilityLabel="뒤로가기"
              hitSlop={Spacing.two}
              onPress={() => setPage(page - 1)}
              style={styles.backButton}>
              <Image source={require('@/assets/images/common/back_icon.svg')} style={styles.backIcon} />
            </Pressable>
          )}
          <Pressable
            accessibilityRole="button"
            hitSlop={Spacing.three}
            onPress={() => router.push('/signup')}
            style={styles.skipButton}>
            <Text style={styles.skip}>건너뛰기</Text>
          </Pressable>
        </View>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: Palette.white,
  },
  topSpacer: {
    flex: 1,
  },
  bottomSpacer: {
    flex: 2,
  },
  top: {
    position: 'absolute',
    left: 0,
    right: 0,
  },
  header: {
    height: HEADER_HEIGHT,
    flexDirection: 'row',
    justifyContent: 'center',
    alignItems: 'center',
  },
  backButton: {
    position: 'absolute',
    left: Spacing.four,
  },
  backIcon: {
    width: 28,
    height: 28,
  },
  skipButton: {
    position: 'absolute',
    right: Spacing.four,
  },
  skip: {
    color: Palette.black,
    fontFamily: Fonts.bold,
    fontSize: 16,
    letterSpacing: -0.5,
  },
  indicator: {
    flexDirection: 'row',
    justifyContent: 'center',
    gap: Spacing.two,
  },
  dot: {
    width: 7,
    height: 7,
    borderRadius: 3.5,
    backgroundColor: Palette.grey2,
  },
  dotActive: {
    backgroundColor: Palette.main1,
  },
  dotCurrent: {
    width: 20,
  },
  map: {
    position: 'absolute',
  },
  smallStar: {
    position: 'absolute',
  },
  footer: {
    position: 'absolute',
    left: Spacing.four,
    right: Spacing.four,
  },
  buttonStar: {
    position: 'absolute',
  },
  button: {
    height: BUTTON_HEIGHT,
    alignItems: 'center',
    justifyContent: 'center',
    borderRadius: 8,
    backgroundColor: Palette.main1Alpha30,
  },
  buttonText: {
    color: Palette.main1,
    fontFamily: Fonts.semiBold,
    fontSize: 18,
    letterSpacing: -0.45,
  },
  titleStar: {
    position: 'absolute',
    left: -Spacing.two,
    width: 40,
    height: 40,
  },
  startButton: {
    backgroundColor: Palette.main1,
  },
  startButtonText: {
    color: Palette.white,
  },
  loginRow: {
    height: LOGIN_ROW_HEIGHT,
    flexDirection: 'row',
    justifyContent: 'center',
    alignItems: 'flex-end',
    gap: 11,
  },
  loginGuide: {
    color: Palette.grey1,
    fontFamily: Fonts.medium,
    fontSize: 14,
    letterSpacing: -0.5,
  },
  loginText: {
    color: Palette.main1,
    fontFamily: Fonts.semiBold,
    fontSize: 14,
  },
  image: {
    alignSelf: 'center',
  },
  title: {
    letterSpacing: -0.8,
    paddingHorizontal: Spacing.four,
    color: Palette.black,
    fontFamily: Fonts.bold,
  },
  description: {
    letterSpacing: -0.4,
    marginTop: Spacing.one,
    paddingHorizontal: Spacing.four,
    color: Palette.black,
    fontFamily: Fonts.regular,
  },
});
