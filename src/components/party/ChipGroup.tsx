import { Pressable, StyleSheet, Text, View } from 'react-native';

import { ANY_OPTION } from '@/constants/preferences';
import { Fonts, Palette, Spacing } from '@/constants/theme';

type ChipGroupProps = {
  title: string;
  // 시안의 줄바꿈대로 줄마다 나눠 받습니다.
  rows: string[][];
  selected: string[];
  onChange: (selected: string[]) => void;
};

// 여러 개를 고르는 칩 목록. '상관 없음'은 다른 항목과 함께 고를 수 없습니다.
export default function ChipGroup({ title, rows, selected, onChange }: ChipGroupProps) {
  const handleToggle = (option: string) => {
    if (selected.includes(option)) onChange(selected.filter((value) => value !== option));
    else if (option === ANY_OPTION) onChange([option]);
    else onChange([...selected.filter((value) => value !== ANY_OPTION), option]);
  };

  return (
    <View>
      <Text maxFontSizeMultiplier={1} style={styles.title}>{title}</Text>
      <View style={styles.rows}>
        {rows.map((row) => (
          <View key={row[0]} style={styles.row}>
            {row.map((option) => {
              const checked = selected.includes(option);

              return (
                <Pressable
                  key={option}
                  accessibilityRole="checkbox"
                  accessibilityState={{ checked }}
                  // 칩 사이 간격이 좁아 위아래로만 넓힙니다.
                  hitSlop={{ top: 3, bottom: 3 }}
                  onPress={() => handleToggle(option)}
                  style={[styles.chip, checked && styles.chipChecked]}>
                  <Text maxFontSizeMultiplier={1} style={[styles.text, checked && styles.textChecked]}>{option}</Text>
                </Pressable>
              );
            })}
          </View>
        ))}
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  title: {
    color: Palette.black,
    fontFamily: Fonts.bold,
    fontSize: 17,
  },
  rows: {
    marginTop: 12,
    gap: 6,
  },
  row: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 6,
  },
  chip: {
    paddingHorizontal: 10,
    paddingVertical: Spacing.two,
    borderWidth: 1,
    borderColor: Palette.main1,
    borderRadius: 99,
  },
  chipChecked: {
    backgroundColor: Palette.main1,
  },
  text: {
    color: Palette.main1,
    fontFamily: Fonts.medium,
    fontSize: 14,
  },
  textChecked: {
    color: Palette.white,
  },
});
