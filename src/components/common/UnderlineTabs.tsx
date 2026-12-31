import { Pressable, StyleSheet, Text, View } from 'react-native';

import { Fonts, Palette } from '@/constants/theme';

type UnderlineTabsProps<T extends string> = {
  tabs: readonly T[];
  selected: T;
  onSelect: (tab: T) => void;
};

// 선택한 탭에 밑줄을 긋는 가운데 정렬 탭
export default function UnderlineTabs<T extends string>({
  tabs,
  selected,
  onSelect,
}: UnderlineTabsProps<T>) {
  return (
    <View accessibilityRole="tablist" style={styles.tabs}>
      {tabs.map((item) => (
        <Pressable
          key={item}
          accessibilityRole="tab"
          accessibilityState={{ selected: selected === item }}
          onPress={() => onSelect(item)}
          style={[styles.tab, selected === item && styles.tabSelected]}>
          <Text maxFontSizeMultiplier={1} style={styles.tabText}>{item}</Text>
        </Pressable>
      ))}
    </View>
  );
}

const styles = StyleSheet.create({
  tabs: {
    flexDirection: 'row',
    justifyContent: 'center',
  },
  tab: {
    paddingHorizontal: 55,
    paddingVertical: 10,
    borderBottomWidth: 2,
    borderBottomColor: 'transparent',
  },
  tabSelected: {
    borderBottomColor: Palette.main1,
  },
  tabText: {
    color: Palette.sub3,
    fontFamily: Fonts.bold,
    fontSize: 16,
  },
});
