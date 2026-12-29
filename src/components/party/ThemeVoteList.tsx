import { Image } from 'expo-image';
import { Pressable, StyleSheet, Text, View } from 'react-native';

import ThemeMeta from '@/components/common/ThemeMeta';
import { Fonts, Palette, Spacing } from '@/constants/theme';
import { MOCK_THEMES } from '@/mocks/themes';

// TODO: 추천 테마 API를 연결하면 바꿉니다. 서버는 0~3개를 줍니다.
const RECOMMENDED_THEMES = MOCK_THEMES.slice(0, 3);

type ThemeVoteListProps = {
  selectedId: number | null;
  onSelect: (themeId: number) => void;
};

export default function ThemeVoteList({ selectedId, onSelect }: ThemeVoteListProps) {

  return (
    <View accessibilityRole="radiogroup" style={styles.list}>
      {RECOMMENDED_THEMES.map((theme) => {
        const selected = theme.id === selectedId;

        // 라디오 버튼뿐 아니라 줄 어디를 눌러도 선택됩니다.
        return (
          <Pressable
            key={theme.id}
            accessibilityRole="radio"
            accessibilityLabel={`${theme.title}, ${theme.minutes}분, ${theme.people}, 난이도 5단계 중 ${theme.difficulty}단계, ${theme.category}`}
            accessibilityState={{ checked: selected }}
            onPress={() => onSelect(theme.id)}
            style={styles.row}>
            <View style={styles.radio}>{selected && <View style={styles.radioDot} />}</View>
            <Image source={theme.image} style={styles.poster} />
            <View style={styles.info}>
              <Text maxFontSizeMultiplier={1} numberOfLines={1} style={styles.title}>{theme.title}</Text>
              <ThemeMeta
                minutes={theme.minutes}
                people={theme.people}
                difficulty={theme.difficulty}
                category={theme.category}
              />
            </View>
          </Pressable>
        );
      })}
    </View>
  );
}

const styles = StyleSheet.create({
  list: {
    gap: Spacing.four,
  },
  row: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: Spacing.three,
  },
  radio: {
    width: 32,
    height: 32,
    justifyContent: 'center',
    alignItems: 'center',
    borderWidth: 1,
    borderColor: Palette.grey1,
    borderRadius: 99,
  },
  radioDot: {
    width: 20,
    height: 20,
    borderRadius: 99,
    backgroundColor: Palette.main1,
  },
  poster: {
    width: 100,
    height: 155,
    borderTopLeftRadius: 40,
    borderTopRightRadius: 40,
    borderBottomLeftRadius: 8,
    borderBottomRightRadius: 8,
  },
  info: {
    flex: 1,
    gap: Spacing.one,
  },
  title: {
    color: Palette.black,
    fontFamily: Fonts.semiBold,
    fontSize: 16,
    letterSpacing: -0.4,
  },
});
