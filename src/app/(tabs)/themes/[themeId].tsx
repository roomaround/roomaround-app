import { Image } from 'expo-image';
import { useLocalSearchParams } from 'expo-router';
import { StatusBar } from 'expo-status-bar';
import { ScrollView, StyleSheet, Text, View } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';

import BackTab from '@/components/common/BackTab';
import CharacterBubble from '@/components/common/CharacterBubble';
import BookmarkButton from '@/components/theme/BookmarkButton';
import LevelRating from '@/components/theme/LevelRating';
import ReviewSection from '@/components/theme/ReviewSection';
import SaveBar from '@/components/theme/SaveBar';
import { Fonts, Palette, Spacing } from '@/constants/theme';
import { MOCK_THEMES } from '@/mocks/themes';

export default function ThemeDetailScreen() {
  const insets = useSafeAreaInsets();
  const { themeId } = useLocalSearchParams<{ themeId: string }>();
  // TODO: 테마 상세 API를 연결하면 로딩·에러 화면과 함께 조회합니다.
  const theme = MOCK_THEMES.find((item) => String(item.id) === themeId);

  if (!theme) {
    return (
      <View style={[styles.container, { paddingTop: insets.top }]}>
        <StatusBar style="dark" />
        <BackTab />
        <Text style={styles.empty}>테마를 찾을 수 없어요.</Text>
      </View>
    );
  }

  const chips = [theme.category, '#스토리 중심', '#장치'];

  return (
    <View style={styles.container}>
      <StatusBar style="light" />
      {/* 탭 화면은 재사용되므로, 다른 테마를 열면 스크롤과 펼침 상태를 새로 시작합니다. */}
      <ScrollView key={theme.id} bounces={false} showsVerticalScrollIndicator={false}>
        <Image source={theme.image} style={styles.poster} />
        <View style={styles.body}>
          <View style={styles.titleRow}>
            <Text accessibilityRole="header" style={styles.title}>
              {theme.title}
            </Text>
            <BookmarkButton themeId={theme.id} title={theme.title} />
          </View>
          <View style={styles.chips}>
            {chips.map((chip) => (
              <View key={chip} style={styles.chip}>
                <Text style={styles.chipText}>{chip}</Text>
              </View>
            ))}
          </View>

          <View style={[styles.infoRow, styles.location]}>
            <Image
              source={require('@/assets/images/common/location-icon.svg')}
              style={styles.locationIcon}
            />
            <Text style={styles.info}>{theme.store}</Text>
          </View>
          <View style={[styles.infoRow, styles.meta]}>
            <View style={styles.infoRow}>
              <Image source={require('@/assets/images/common/time-icon-b.svg')} style={styles.icon} />
              <Text style={styles.info}>{theme.minutes}분</Text>
            </View>
            <View style={styles.infoRow}>
              <Image
                source={require('@/assets/images/common/people-icon-b.svg')}
                style={styles.icon}
              />
              <Text style={styles.info}>{theme.people}</Text>
            </View>
          </View>

          <Text accessibilityRole="header" style={styles.sectionTitle}>
            시놉시스
          </Text>
          <Text style={styles.synopsis}>{theme.synopsis}</Text>

          <View style={styles.ratings}>
            <LevelRating
              title="난이도"
              level={theme.difficulty}
              description={theme.difficultyLabel}
              activeIcon={require('@/assets/images/login/star-y.svg')}
              inactiveIcon={require('@/assets/images/login/star-g.svg')}
            />
            <LevelRating
              title="공포도"
              level={theme.fear}
              description={theme.fearLabel}
              activeIcon={require('@/assets/images/login/fear-y.svg')}
              inactiveIcon={require('@/assets/images/login/fear-g.svg')}
            />
          </View>
          <View style={styles.bubble}>
            <CharacterBubble message={theme.activityNote} />
          </View>
          <View style={styles.divider} />
          <View style={styles.reviews}>
            <ReviewSection key={theme.id} themeId={themeId} />
          </View>
        </View>
      </ScrollView>
      <SaveBar themeId={theme.id} />
      {/* 스크롤해도 뒤로 갈 수 있게 화면 위에 고정합니다. */}
      <View style={[styles.back, { top: insets.top }]}>
        <BackTab />
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: Palette.white,
  },
  empty: {
    margin: Spacing.four,
    color: Palette.black,
    fontFamily: Fonts.regular,
    fontSize: 16,
  },
  back: {
    position: 'absolute',
    left: 0,
  },
  // 목록 카드와 같은 169:214 비율로 화면 폭을 채웁니다.
  poster: {
    width: '100%',
    aspectRatio: 169 / 214,
  },
  body: {
    paddingHorizontal: Spacing.four,
    paddingVertical: 23,
  },
  titleRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: Spacing.two,
  },
  title: {
    flex: 1,
    color: Palette.black,
    fontFamily: Fonts.semiBold,
    fontSize: 24,
    // -2.5%
    letterSpacing: -0.6,
  },
  chips: {
    marginTop: 5,
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: Spacing.two,
  },
  chip: {
    paddingHorizontal: 8,
    paddingVertical: Spacing.two,
    borderRadius: 99,
    backgroundColor: Palette.main2,
    // Figma의 Drop shadow (X 0, Y 2, Blur 4, Spread 0, 검정 15%)
    boxShadow: [
      { offsetX: 0, offsetY: 2, blurRadius: 4, spreadDistance: 0, color: Palette.blackAlpha15 },
    ],
  },
  chipText: {
    color: Palette.main1,
    fontFamily: Fonts.semiBold,
    fontSize: 14,
  },
  infoRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 5,
  },
  location: {
    marginTop: 19,
  },
  meta: {
    marginTop: Spacing.one,
    gap: Spacing.two,
  },
  locationIcon: {
    width: 14,
    height: 14,
  },
  icon: {
    width: 13,
    height: 13,
  },
  info: {
    color: Palette.black,
    fontFamily: Fonts.regular,
    fontSize: 16,
  },
  sectionTitle: {
    marginTop: Spacing.three,
    color: Palette.black,
    fontFamily: Fonts.semiBold,
    fontSize: 16,
  },
  ratings: {
    marginTop: Spacing.four,
    flexDirection: 'row',
    gap: Spacing.two,
  },
  bubble: {
    marginTop: 23,
  },
  divider: {
    height: 1,
    marginTop: 36,
    backgroundColor: Palette.grey2,
  },
  reviews: {
    marginTop: Spacing.three,
  },
  synopsis: {
    marginTop: 3,
    color: Palette.black,
    fontFamily: Fonts.regular,
    fontSize: 14,
  },
});
