import { Image } from 'expo-image';
import { router } from 'expo-router';
import { StatusBar } from 'expo-status-bar';
import { useState } from 'react';
import { Pressable, ScrollView, StyleSheet, Text, View } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';

import BackHeader from '@/components/common/BackHeader';
import { Fonts, Palette, Spacing } from '@/constants/theme';

const SCREEN_PADDING = 21;
const HINT_ROW_HEIGHT = 28;
const ANY_THEME = '상관 없음';
// 시안의 줄 배치를 그대로 지킵니다.
const THEME_ROWS = [
  ['추리', '스릴러', '공포', '판타지', '감성', '코미디'],
  ['모험', 'SF', ANY_THEME],
];
const LEVELS = [1, 2, 3, 4, 5];
const DIFFICULTY_CAPTIONS = ['쉬움', '조금 쉬움', '보통', '조금 어려움', '어려움'];
const FEAR_CAPTIONS = ['낮음', '약간 낮음', '보통', '약간 높음', '높음'];

type RatingProps = {
  name: string;
  value: number;
  onChange: (value: number) => void;
  onIcon: number;
  offIcon: number;
  captions: string[];
};

// 누른 아이콘까지 모두 채웁니다.
function Rating({ name, value, onChange, onIcon, offIcon, captions }: RatingProps) {
  return (
    <View style={styles.rating}>
      <View accessibilityRole="radiogroup" style={styles.ratingIcons}>
        {LEVELS.map((level) => (
          <Pressable
            key={level}
            accessibilityRole="radio"
            accessibilityLabel={`${name} ${level}단계, ${captions[level - 1]}`}
            accessibilityState={{ checked: value === level }}
            onPress={() => onChange(level)}>
            <Image source={level <= value ? onIcon : offIcon} style={styles.ratingIcon} />
          </Pressable>
        ))}
      </View>
      {/* 아직 고르지 않았으면(0) 문구를 비워 둡니다. */}
      <Text style={styles.accent}>{captions[value - 1]}</Text>
    </View>
  );
}

export default function PreferencesScreen() {
  const insets = useSafeAreaInsets();
  const [themes, setThemes] = useState<string[]>([]);
  const [difficulty, setDifficulty] = useState(0);
  const [fear, setFear] = useState(0);

  // '상관 없음'은 다른 테마와 함께 고를 수 없습니다.
  const toggleTheme = (theme: string) => {
    if (themes.includes(theme)) return setThemes(themes.filter((item) => item !== theme));
    if (theme === ANY_THEME) return setThemes([ANY_THEME]);
    setThemes([...themes.filter((item) => item !== ANY_THEME), theme]);
  };

  // 가입 화면들로 되돌아가지 않도록 스택을 비우고 홈으로 바꿉니다.
  const goHome = () => {
    router.dismissAll();
    router.replace('/');
  };

  return (
    <View style={[styles.container, { paddingTop: insets.top }]}>
      <StatusBar style="dark" />
      <BackHeader />

      <ScrollView
        showsVerticalScrollIndicator={false}
        contentContainerStyle={[
          styles.content,
          { paddingBottom: insets.bottom + Spacing.six - HINT_ROW_HEIGHT },
        ]}>
        <Text style={styles.title}>취향 설정</Text>
        <Text style={styles.description}>나에게 딱 맞는 방탈출을 찾아 볼까요?</Text>

        <View style={styles.themeHeading}>
          <Text style={styles.question}>어떤 테마를 좋아하세요?</Text>
          <Text style={styles.accent}>복수 선택</Text>
        </View>
        <View style={styles.themeRows}>
          {THEME_ROWS.map((row) => (
            <View key={row[0]} style={styles.themeRow}>
              {row.map((theme) => {
                const selected = themes.includes(theme);
                return (
                  <Pressable
                    key={theme}
                    accessibilityRole="checkbox"
                    accessibilityState={{ checked: selected }}
                    hitSlop={{ top: Spacing.half, bottom: Spacing.half }}
                    onPress={() => toggleTheme(theme)}
                    style={[styles.chip, selected && styles.chipSelected]}>
                    <Text style={[styles.chipText, selected && styles.chipTextSelected]}>{theme}</Text>
                  </Pressable>
                );
              })}
            </View>
          ))}
        </View>

        <Text style={[styles.question, styles.difficultyQuestion]}>어떤 난이도를 선호하세요?</Text>
        <Rating
          name="난이도"
          value={difficulty}
          onChange={setDifficulty}
          onIcon={require('@/assets/images/login/star-y.svg')}
          offIcon={require('@/assets/images/login/star-g.svg')}
          captions={DIFFICULTY_CAPTIONS}
        />

        <Text style={[styles.question, styles.fearQuestion]}>공포도는 어느정도가 괜찮으세요?</Text>
        <Rating
          name="공포도"
          value={fear}
          onChange={setFear}
          onIcon={require('@/assets/images/login/fear-y.svg')}
          offIcon={require('@/assets/images/login/fear-g.svg')}
          captions={FEAR_CAPTIONS}
        />

        {/* 회원가입 화면의 버튼과 같은 높이에 놓고, 내용과 함께 스크롤합니다. */}
        <View style={styles.footer}>
          {/* TODO: 취향 저장 API를 연결합니다. 넘어가기는 저장하지 않고 홈으로 갑니다. */}
          <Pressable
            accessibilityRole="button"
            onPress={goHome}
            style={[styles.button, styles.skipButton]}>
            <Text style={[styles.buttonText, styles.skipButtonText]}>지금은 넘어갈래요</Text>
          </Pressable>
          <Pressable accessibilityRole="button" onPress={goHome} style={styles.button}>
            <Text style={styles.buttonText}>설정 완료</Text>
          </Pressable>
          <View style={styles.hintRow}>
            <Text style={styles.hint}>취향은 마이페이지에서 언제든 변경할 수 있어요</Text>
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
    paddingHorizontal: SCREEN_PADDING,
  },
  title: {
    marginTop: Spacing.four,
    color: Palette.black,
    fontFamily: Fonts.medium,
    fontSize: 24,
    lineHeight: 32,
    letterSpacing: -0.5,
    textAlign: 'center',
  },
  description: {
    marginTop: 3,
    color: Palette.black,
    fontFamily: Fonts.regular,
    fontSize: 15,
    letterSpacing: -0.375,
    textAlign: 'center',
  },
  themeHeading: {
    marginTop: 35,
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  question: {
    color: Palette.black,
    fontFamily: Fonts.semiBold,
    fontSize: 16,
    letterSpacing: -0.4,
  },
  accent: {
    color: Palette.main1,
    fontFamily: Fonts.bold,
    fontSize: 14,
  },
  themeRows: {
    marginTop: Spacing.two,
    gap: Spacing.one,
  },
  themeRow: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: Spacing.one,
  },
  chip: {
    paddingHorizontal: 8,
    paddingVertical: 4,
    borderWidth: 1,
    borderColor: Palette.main1,
    borderRadius: 99,
  },
  chipSelected: {
    backgroundColor: Palette.main1,
  },
  chipText: {
    color: Palette.main1,
    fontFamily: Fonts.medium,
    fontSize: 14,
  },
  chipTextSelected: {
    color: Palette.white,
  },
  difficultyQuestion: {
    marginTop: 26,
  },
  fearQuestion: {
    marginTop: 37,
  },
  rating: {
    marginTop: 6,
    flexDirection: 'row',
    alignItems: 'center',
    gap: 13,
  },
  ratingIcons: {
    flexDirection: 'row',
  },
  ratingIcon: {
    width: 39,
    height: 39,
  },
  content: {
    flexGrow: 1,
  },
  footer: {
    marginTop: 'auto',
    paddingTop: Spacing.four,
  },
  button: {
    height: 48,
    justifyContent: 'center',
    alignItems: 'center',
    borderRadius: 8,
    backgroundColor: Palette.main1,
  },
  buttonText: {
    color: Palette.white,
    fontFamily: Fonts.semiBold,
    fontSize: 18,
    letterSpacing: -0.45,
  },
  skipButton: {
    marginBottom: Spacing.two,
    borderWidth: 1,
    borderColor: Palette.main1,
    backgroundColor: Palette.white,
  },
  skipButtonText: {
    color: Palette.main1,
  },
  hintRow: {
    height: HINT_ROW_HEIGHT,
    justifyContent: 'flex-end',
    alignItems: 'center',
  },
  hint: {
    color: Palette.grey1,
    fontFamily: Fonts.medium,
    fontSize: 14,
    letterSpacing: -0.5,
  },
});
