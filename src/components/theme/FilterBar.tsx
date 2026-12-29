import { Image } from 'expo-image';
import { Pressable, StyleSheet, Text, View } from 'react-native';

import { Fonts, Palette, Spacing } from '@/constants/theme';

const FILTERS = ['지역', '장르', '난이도', '공포도'];

type FilterBarProps = {
  selected: string[];
  onRemove: (value: string) => void;
};

export default function FilterBar({ selected, onRemove }: FilterBarProps) {
  return (
    <View style={styles.container}>
      <View style={styles.row}>
        {FILTERS.map((filter) => (
          // TODO: 드롭다운 내용이 정해지면 누를 때 목록을 엽니다.
          <Pressable
            key={filter}
            accessibilityRole="button"
            hitSlop={{ top: Spacing.two, bottom: Spacing.two }}
            style={styles.button}>
            <Text style={styles.buttonText}>{filter}</Text>
            <Image
              source={require('@/assets/images/theme/dropdown-m.svg')}
              contentFit="contain"
              style={styles.dropdownIcon}
            />
          </Pressable>
        ))}
      </View>
      <View style={[styles.row, styles.chipRow]}>
        {selected.map((value) => (
          <Pressable
            key={value}
            accessibilityRole="button"
            accessibilityLabel={`${value} 필터 삭제`}
            hitSlop={{ top: Spacing.one, bottom: Spacing.two }}
            onPress={() => onRemove(value)}
            style={[styles.button, styles.chip]}>
            <Text style={[styles.buttonText, styles.chipText]}>{value}</Text>
            <Image source={require('@/assets/images/theme/exit-w.svg')} style={styles.exitIcon} />
          </Pressable>
        ))}
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    marginTop: 12,
    marginHorizontal: Spacing.four,
  },
  row: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: Spacing.one,
  },
  chipRow: {
    marginTop: Spacing.one,
  },
  button: {
    paddingHorizontal: Spacing.two,
    paddingVertical: Spacing.one + 1,
    flexDirection: 'row',
    alignItems: 'center',
    gap: Spacing.one,
    borderRadius: 99,
    borderWidth: 1,
    borderColor: Palette.main1,
    backgroundColor: Palette.white,
  },
  buttonText: {
    color: Palette.main1,
    fontFamily: Fonts.medium,
    fontSize: 14,
  },
  dropdownIcon: {
    width: 6,
    height: 3,
  },
  chip: {
    backgroundColor: Palette.main1,
  },
  chipText: {
    color: Palette.white,
  },
  exitIcon: {
    width: 6,
    height: 6,
  },
});
