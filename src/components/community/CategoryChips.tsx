import { Pressable, StyleSheet, Text, View } from 'react-native';

import { Fonts, Palette, Spacing } from '@/constants/theme';

type CategoryChipsProps<T extends string> = {
  options: readonly T[];
  selected: T;
  onSelect: (option: T) => void;
  shadow?: boolean;
};

// 하나만 고르는 카테고리 칩 줄
export default function CategoryChips<T extends string>({
  options,
  selected,
  onSelect,
  shadow,
}: CategoryChipsProps<T>) {
  return (
    <View style={styles.row}>
      {options.map((option) => {
        const checked = selected === option;

        return (
          <Pressable
            key={option}
            accessibilityRole="button"
            accessibilityState={{ selected: checked }}
            hitSlop={{ top: Spacing.two, bottom: Spacing.two }}
            onPress={() => onSelect(option)}
            style={[styles.chip, shadow && styles.chipShadow, checked && styles.chipSelected]}>
            <Text maxFontSizeMultiplier={1} style={[styles.text, checked && styles.textSelected]}>
              {option}
            </Text>
          </Pressable>
        );
      })}
    </View>
  );
}

const styles = StyleSheet.create({
  row: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: Spacing.one,
  },
  chip: {
    paddingHorizontal: 10,
    paddingVertical: Spacing.two,
    borderWidth: 1,
    borderColor: Palette.main1,
    borderRadius: 99,
    backgroundColor: Palette.white,
  },
  chipShadow: {
    // Figma의 Drop shadow (X 0, Y 2, Blur 4, Spread 0, 검정 15%)
    boxShadow: [
      { offsetX: 0, offsetY: 2, blurRadius: 4, spreadDistance: 0, color: Palette.blackAlpha15 },
    ],
  },
  chipSelected: {
    backgroundColor: Palette.main1,
  },
  text: {
    color: Palette.main1,
    fontFamily: Fonts.medium,
    fontSize: 14,
  },
  textSelected: {
    color: Palette.white,
  },
});
