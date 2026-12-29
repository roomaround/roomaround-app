import { StyleSheet, Text, View } from 'react-native';

import { Fonts, Palette } from '@/constants/theme';

export default function DdayBadge({ label }: { label: string }) {
  return (
    <View style={styles.badge}>
      <Text maxFontSizeMultiplier={1} style={styles.text}>{label}</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  badge: {
    paddingHorizontal: 8,
    paddingVertical: 3,
    backgroundColor: Palette.sub2,
    borderRadius: 99,
  },
  text: {
    color: Palette.black,
    fontFamily: Fonts.bold,
    fontSize: 12,
    lineHeight: 16,
  },
});
