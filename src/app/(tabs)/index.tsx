import { Image } from 'expo-image';
import { StatusBar } from 'expo-status-bar';
import { useState } from 'react';
import { Pressable, ScrollView, StyleSheet, Text, useWindowDimensions, View } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';

import MoreButton from '@/components/common/MoreButton';
import ThemeCard from '@/components/common/ThemeCard';
import RecruitingParty from '@/components/home/RecruitingParty';
import { Fonts, Palette, Spacing } from '@/constants/theme';

// 시안의 화면 폭. 아래 크기 값은 모두 이 폭을 기준으로 합니다.
const DESIGN_WIDTH = 393;
const HEADER_HEIGHT = 53;
const PAPER_HEIGHT = 380;
// 종이와 그 안의 내용을 함께 키우는 배율
const PAPER_SCALE = 1.14;
const TRIANGLE_WIDTH = 27;
const ALARM_BOX_WIDTH = 67;
// TODO: 알림 API를 연결하면 최신 알림 문구로 바꿉니다.
const NOTICE = '내 동행 모집글에 무무님이 신청을 보냈어요. 신청을 확인해보세요';
// TODO: 파티 API를 연결하면 참여자 프로필로 바꿉니다.
const PROFILES = [
  require('@/assets/images/login/profile1.svg'),
  require('@/assets/images/login/profile2.svg'),
  require('@/assets/images/login/profile3.svg'),
  require('@/assets/images/login/profile4.svg'),
];

// TODO: 추천 테마 API를 연결하면 바꿉니다.
const RECOMMENDED_THEMES = [
  {
    image: require('@/assets/images/theme/theme1.jpg'),
    title: '꿈의 공장',
    minutes: 60,
    people: '2~4명',
    difficulty: 2,
    category: '#감성',
  },
  {
    image: require('@/assets/images/theme/theme2.jpg'),
    title: '요정의 집',
    minutes: 70,
    people: '2~4명',
    difficulty: 1,
    category: '#판타지',
  },
];

export default function HomeScreen() {
  const insets = useSafeAreaInsets();
  const { width } = useWindowDimensions();
  const [contentHeight, setContentHeight] = useState(0);
  // 시안 폭으로 배치한 내용을 기기 폭에 맞춰 통째로 확대·축소해, 어느 기기에서나 비율을 지킵니다.
  const scale = width / DESIGN_WIDTH;
  // background.svg(393x1616)를 화면 폭에 맞췄을 때의 높이
  const backgroundHeight = 1616 * scale;

  return (
    <View style={styles.container}>
      <StatusBar style="dark" />
      {/* 배경도 함께 스크롤하며, 마지막 흰 영역이 끝나는 곳에서 스크롤도 끝납니다. */}
      <ScrollView bounces={false} showsVerticalScrollIndicator={false}>
        <View style={styles.backgroundClip}>
          <Image
            source={require('@/assets/images/common/background.svg')}
            style={[styles.background, { height: backgroundHeight }]}
          />
        </View>
        {/* transform은 차지하는 높이를 바꾸지 않으므로, 스크롤 길이를 맞추려고 높이를 직접 줍니다.
            재기 전에는 0으로 접히지 않게 원래 높이를 씁니다. */}
        <View
          style={{
            height: contentHeight > 0 ? contentHeight * scale : undefined,
            marginTop: insets.top,
          }}>
          <View
            onLayout={(event) => setContentHeight(event.nativeEvent.layout.height)}
            style={[styles.content, { transform: [{ scale }] }]}>
            {/* 별은 배경 바로 다음에 그려, 다른 요소보다 뒤에 둡니다. */}
            <Image
              source={require('@/assets/images/common/star2-r.svg')}
              style={[styles.logoStar, { top: HEADER_HEIGHT + 24 }]}
            />
            <Image
              source={require('@/assets/images/home/star4-w.svg')}
              style={[styles.alarmStar, { top: HEADER_HEIGHT - 17 }]}
            />
            <Image
              source={require('@/assets/images/common/star5-y.svg')}
              contentFit="contain"
              style={styles.paperStar}
            />

            <View style={styles.header}>
              <View style={styles.logoArea}>
                <View style={styles.logoBox}>
                  <Image
                    accessibilityLabel="방방곳곳"
                    source={require('@/assets/images/home/logo.svg')}
                    style={styles.logo}
                  />
                </View>
                <View style={styles.triangle} />
              </View>
              {/* TODO: 알림 화면(notifications)을 만들면 연결합니다. */}
              <Pressable accessibilityRole="button" accessibilityLabel="알림" style={styles.alarmBox}>
                <Image source={require('@/assets/images/alram/alarm-b.svg')} style={styles.alarmIcon} />
              </Pressable>
            </View>

            <View style={styles.notice}>
              <Image source={require('@/assets/images/alram/alarm-m.svg')} style={styles.noticeIcon} />
              <Text numberOfLines={1} style={styles.noticeText}>
                {NOTICE}
              </Text>
            </View>

            <View style={styles.greeting}>
              {/* TODO: 로그인 API를 연결하면 사용자 닉네임으로 바꿉니다. */}
              <Text style={styles.greetingText}>{'움움님,\n다음 탈출은 어디로 갈까요?'}</Text>
              <View style={styles.door}>
                <Image source={require('@/assets/images/common/door.png')} style={styles.doorImage} />
              </View>
            </View>

            {/* 원본 비율을 지키며 400x450 안에서 왼쪽에 맞춥니다. */}
            <View style={styles.paper}>
              <Image
                source={require('@/assets/images/home/paper.svg')}
                contentFit="contain"
                contentPosition="left"
                style={StyleSheet.absoluteFill}
              />
              {/* 내용은 실제로 그려지는 종이 영역(369:456)에 맞춥니다. 크기가 고정이라 글자도 키우지 않습니다. */}
              <View style={styles.paperContent}>
                <View style={styles.partyBadge}>
                  <Text maxFontSizeMultiplier={1} style={styles.partyBadgeText}>진행중인 파티</Text>
                </View>
                <Image
                  source={require('@/assets/images/home/character.png')}
                  style={styles.character}
                />
                {/* TODO: 파티 API를 연결하면 파티 이름으로 바꿉니다. */}
                <Text maxFontSizeMultiplier={1} style={styles.partyName}>토요일 탈출단</Text>
                <View style={styles.memberRow}>
                  {PROFILES.map((source, index) => (
                    <View key={index} style={[styles.profile, index > 0 && styles.profileOverlap]}>
                      <Image source={source} style={styles.profileImage} />
                    </View>
                  ))}
                  {/* TODO: 파티 정보 수정 화면을 만들면 연결합니다. */}
                  <Pressable accessibilityRole="button" hitSlop={Spacing.three} style={styles.editButton}>
                    <Image source={require('@/assets/images/home/edit.svg')} style={styles.editIcon} />
                    <Text maxFontSizeMultiplier={1} style={styles.editText}>파티 정보 수정</Text>
                  </Pressable>
                </View>
                <Image
                  source={require('@/assets/images/home/grey-line.svg')}
                  contentFit="contain"
                  style={styles.greyLine}
                />
                {/* TODO: 파티 API를 연결하면 일정과 투표 현황을 바꿉니다. */}
                <View style={styles.vote}>
                  <Text maxFontSizeMultiplier={1} style={styles.schedule}>이번 주 토요일 강남 15:30 탈출</Text>
                  <View style={styles.voteRow}>
                    <Text maxFontSizeMultiplier={1} style={styles.voteStatus}>4명 중 3명 투표 완료</Text>
                    <View style={styles.dday}>
                      <Text maxFontSizeMultiplier={1} style={styles.ddayText}>D-3</Text>
                    </View>
                  </View>
                  <View style={styles.progress}>
                    <View
                      accessible
                      accessibilityRole="progressbar"
                      accessibilityLabel="4명 중 3명 투표 완료"
                      style={styles.progressTrack}>
                      <View style={styles.progressFill} />
                    </View>
                    <Image source={require('@/assets/images/home/chest.svg')} style={styles.chest} />
                  </View>
                  {/* TODO: 테마 투표 화면을 만들면 연결합니다. */}
                  <Pressable accessibilityRole="button" hitSlop={Spacing.one} style={styles.voteButton}>
                    <Text maxFontSizeMultiplier={1} style={styles.voteButtonText}>테마 투표하러 가기</Text>
                  </Pressable>
                </View>
              </View>
            </View>

            {/* 그리는 순서대로 겹칩니다: 별(맨 뒤) → 흰 선 → 캐릭터(맨 앞) */}
            <View style={styles.peekRow}>
              <Image source={require('@/assets/images/common/star3-r.svg')} style={styles.peekStar} />
              <Image
                source={require('@/assets/images/home/white-line.svg')}
                style={styles.whiteLine}
              />
              <Image source={require('@/assets/images/home/character-peek.svg')} style={styles.peek} />
            </View>
            <View style={styles.bottomCard}>
              <View style={styles.sectionHeader}>
                <View style={styles.sectionTitleRow}>
                  <Text accessibilityRole="header" style={styles.sectionTitle}>
                    우리 파티 맞춤 추천
                  </Text>
                  <Image source={require('@/assets/images/home/flag.svg')} style={styles.flag} />
                </View>
                {/* TODO: 추천 테마 화면을 만들면 연결합니다. */}
                <MoreButton />
              </View>
              <View style={styles.themeRow}>
                {RECOMMENDED_THEMES.map((theme) => (
                  <ThemeCard key={theme.title} {...theme} />
                ))}
              </View>
              <View style={styles.recommendNote}>
                <View style={styles.recommendTexts}>
                  <Text numberOfLines={1} adjustsFontSizeToFit style={styles.recommendTitle}>
                    아직 못 가본 테마만 골라봤어요!
                  </Text>
                  <Text style={styles.recommendDescription}>
                    {'우리 파티가 모두 안 해본 방을\n우선으로 추천해드려요.'}
                  </Text>
                </View>
                <Image
                  source={require('@/assets/images/common/character-flag.svg')}
                  style={styles.characterFlag}
                />
              </View>
            </View>
            <RecruitingParty />
          </View>
        </View>
      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: Palette.white,
  },
  background: {
    position: 'absolute',
    top: 0,
    left: 0,
    right: 0,
  },
  // 내용보다 긴 배경은 잘라 냅니다.
  backgroundClip: {
    ...StyleSheet.absoluteFill,
    overflow: 'hidden',
  },
  content: {
    width: DESIGN_WIDTH,
    transformOrigin: 'top left',
  },
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
  },
  logoArea: {
    flexDirection: 'row',
  },
  logoBox: {
    width: 144,
    height: HEADER_HEIGHT,
    backgroundColor: Palette.white,
  },
  logo: {
    width: 144,
    height: HEADER_HEIGHT,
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
  alarmBox: {
    width: ALARM_BOX_WIDTH,
    height: HEADER_HEIGHT,
    justifyContent: 'center',
    paddingLeft: 15,
    borderTopLeftRadius: 99,
    borderBottomLeftRadius: 99,
    backgroundColor: Palette.white,
  },
  alarmIcon: {
    width: 30,
    height: 30,
  },
  logoStar: {
    position: 'absolute',
    left: -25,
    width: 65,
    height: 65,
  },
  alarmStar: {
    position: 'absolute',
    right: ALARM_BOX_WIDTH + 4,
    width: 23,
    height: 23,
  },
  // greeting과 paper 사이, 오른쪽 뒤에 살짝 보이게 둡니다.
  paperStar: {
    position: 'absolute',
    right: -50,
    top: 182,
    width: 180,
    height: 180,
  },
  // 높이 33을 지키려고 세로 여백 대신 가운데 정렬을 씁니다.
  notice: {
    width: 310,
    maxWidth: '100%',
    height: 33,
    marginTop: 14,
    alignSelf: 'center',
    flexDirection: 'row',
    alignItems: 'center',
    gap: 5,
    paddingHorizontal: 14,
    borderRadius: 99,
    backgroundColor: Palette.white,
  },
  noticeIcon: {
    width: 21,
    height: 21,
  },
  noticeText: {
    flex: 1,
    color: Palette.black,
    fontFamily: Fonts.medium,
    fontSize: 14,
    letterSpacing: -0.35,
  },
  greeting: {
    width: 335,
    maxWidth: '100%',
    height: 89,
    marginTop: 29,
    alignSelf: 'flex-end',
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingLeft: 21,
    paddingRight: 25,
    borderTopLeftRadius: 16,
    borderBottomLeftRadius: 16,
    backgroundColor: Palette.white,
    // Figma의 Inner shadow (X 0, Y -1, Blur 4, Spread 0, 검정 25%)
    boxShadow: [
      {
        inset: true,
        offsetX: 0,
        offsetY: -1,
        blurRadius: 4,
        spreadDistance: 0,
        color: Palette.blackAlpha25,
      },
    ],
  },
  paper: {
    width: 330,
    height: PAPER_HEIGHT,
    marginTop: Spacing.three,
    // transform은 차지하는 높이를 바꾸지 않아, 커진 만큼 아래를 띄웁니다.
    marginBottom: PAPER_HEIGHT * (PAPER_SCALE - 1),
    transform: [{ scale: PAPER_SCALE }],
    transformOrigin: 'top left',
  },
  paperContent: {
    height: '100%',
    aspectRatio: 369 / 456,
    // 왼쪽 펀칭 부분(원본 369 중 37)을 빼고 남은 영역의 가운데에 배치합니다.
    paddingLeft: '10%',
  },
  partyBadge: {
    alignSelf: 'flex-start',
    marginTop: 15,
    marginLeft: 8,
    paddingHorizontal: 12,
    paddingVertical: 5,
    borderRadius: 99,
    backgroundColor: Palette.main1,
  },
  partyBadgeText: {
    color: Palette.white,
    fontFamily: Fonts.semiBold,
    fontSize: 15,
    letterSpacing: -0.375,
  },
  character: {
    width: 233,
    height: 127,
    alignSelf: 'center',
    bottom: 20,
  },
  partyName: {
    color: Palette.black,
    fontFamily: Fonts.bold,
    fontSize: 26,
    textAlign: 'center',
    bottom: 25,
  },
  memberRow: {
    flexDirection: 'row',
    justifyContent: 'center',
    alignItems: 'center',
    bottom: 20,
  },
  profile: {
    borderWidth: 2,
    borderColor: Palette.white,
    borderRadius: 99,
    // Figma의 Drop shadow (X 0, Y 2, Blur 4, Spread 0, 검정 25%)
    boxShadow: [
      { offsetX: 0, offsetY: 2, blurRadius: 4, spreadDistance: 0, color: Palette.blackAlpha25 },
    ],
  },
  profileOverlap: {
    marginLeft: -8,
  },
  profileImage: {
    width: 25,
    height: 25,
  },
  editButton: {
    marginLeft: 7,
    flexDirection: 'row',
    alignItems: 'center',
    gap: 4,
  },
  editIcon: {
    width: 16,
    height: 16,
  },
  editText: {
    color: Palette.black,
    fontFamily: Fonts.regular,
    fontSize: 14,
    letterSpacing: -1,
  },
  greyLine: {
    width: '90%',
    aspectRatio: 309 / 5,
    alignSelf: 'center',
  },
  vote: {
    width: 250,
    marginTop: 10,
    alignSelf: 'center',
  },
  schedule: {
    color: Palette.black,
    fontFamily: Fonts.bold,
    fontSize: 16,
    lineHeight: 20,
    letterSpacing: -0.4,
  },
  voteRow: {
    marginTop: 4,
    flexDirection: 'row',
    alignItems: 'center',
    gap: Spacing.two,
  },
  voteStatus: {
    color: Palette.black,
    fontFamily: Fonts.regular,
    fontSize: 13,
    letterSpacing: -0.325,
  },
  dday: {
    paddingHorizontal: 8,
    paddingVertical: 3,
    backgroundColor: Palette.sub2,
    borderRadius: 99,
  },
  ddayText: {
    color: Palette.black,
    fontFamily: Fonts.bold,
    fontSize: 12,
    lineHeight: 16,
  },
  progress: {
    marginTop: 12,
    height: 8,
    justifyContent: 'center',
  },
  progressTrack: {
    height: 8,
    borderRadius: 99,
    backgroundColor: Palette.grey2,
  },
  // 4명 중 3명
  progressFill: {
    width: '75%',
    height: 8,
    borderRadius: 99,
    backgroundColor: Palette.sub1,
  },
  chest: {
    position: 'absolute',
    right: -3,
    width: 36,
    height: 35,
    top: -17,
  },
  voteButton: {
    height: 40,
    marginTop: 15,
    justifyContent: 'center',
    alignItems: 'center',
    borderRadius: 8,
    backgroundColor: Palette.main1,
  },
  voteButtonText: {
    color: Palette.white,
    fontFamily: Fonts.semiBold,
    fontSize: 15,
    letterSpacing: -0.375,
  },
  // 캐릭터는 맨 왼쪽, 별은 맨 오른쪽에 두고 아래의 흰 선과 겹칩니다.
  peekRow: {
    // 위로 올린 카드가 캐릭터를 가리지 않게 앞에 둡니다.
    zIndex: 1,
    height: 58,
    marginTop: 11,
  },
  peek: {
    position: 'absolute',
    left: 20,
    bottom: 7,
    width: 83,
    height: 58,
  },
  peekStar: {
    position: 'absolute',
    right: 20,
    bottom: 5,
    width: 35,
    height: 35,
  },
  whiteLine: {
    position: 'absolute',
    left: 0,
    right: 0,
    bottom: 0,
    aspectRatio: 393 / 16,
  },
  bottomCard: {
    marginTop: -8,
    width: 360,
    maxWidth: '100%',
    minHeight: 515,
    alignSelf: 'center',
    borderBottomLeftRadius: 30,
    borderBottomRightRadius: 30,
    backgroundColor: Palette.white,
    paddingHorizontal: 12,
  },
  sectionHeader: {
    marginTop: 24,
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  themeRow: {
    marginTop: 12,
    flexDirection: 'row',
    gap: Spacing.two,
  },
  recommendNote: {
    width: 345,
    maxWidth: '100%',
    minHeight: 100,
    marginTop: Spacing.three,
    alignSelf: 'center',
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 17,
    paddingVertical: 24,
    borderRadius: 30,
    borderTopLeftRadius: 4,
    backgroundColor: Palette.recommendTint,
    // Figma의 Drop shadow (X 0, Y 2, Blur 10, Spread 0, 검정 15%)
    boxShadow: [
      { offsetX: 0, offsetY: 2, blurRadius: 10, spreadDistance: 0, color: Palette.blackAlpha15 },
    ],
  },
  recommendTexts: {
    flex: 1,
  },
  recommendTitle: {
    color: Palette.black,
    fontFamily: Fonts.semiBold,
    fontSize: 16,
    letterSpacing: -0.4,
  },
  recommendDescription: {
    color: Palette.black,
    fontFamily: Fonts.regular,
    fontSize: 14,
  },
  // 그림(72)이 세로 여백 안쪽(52)보다 커서, 상자가 늘어나지 않게 위아래를 당깁니다.
  characterFlag: {
    width: 60,
    height: 72,
    marginVertical: -10,
    bottom: -3,
  },
  sectionTitleRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: Spacing.two,
  },
  sectionTitle: {
    color: Palette.black,
    fontFamily: Fonts.gangwon,
    fontSize: 24,
  },
  flag: {
    width: 24,
    height: 33,
  },
  greetingText: {
    flexShrink: 1,
    color: Palette.black,
    fontFamily: Fonts.bold,
    fontSize: 20,
    letterSpacing: -1.5,
  },
  door: {
    width: 74,
    height: 100,
    justifyContent: 'center',
    alignItems: 'center',
  },
  // door.png는 둘레에 투명 여백이 있어, 그림 부분이 74x100이 되도록 크게 그리고 좌우를 뒤집습니다.
  doorImage: {
    width: 175,
    height: 117,
    bottom: 13,
    transform: [{ scaleX: -1 }],
  },
});
