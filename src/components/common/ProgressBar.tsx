import { StyleSheet, View } from 'react-native';

import { Palette } from '@/constants/theme';

type ProgressBarProps = {
  // 0~1
  ratio: number;
  label: string;
};

export default function ProgressBar({ ratio, label }: ProgressBarProps) {
  return (
    <View
      accessible
      accessibilityRole="progressbar"
      accessibilityLabel={label}
      style={styles.track}>
      <View style={[styles.fill, { width: `${ratio * 100}%` }]} />
    </View>
  );
}

const styles = StyleSheet.create({
  track: {
    height: 8,
    borderRadius: 99,
    backgroundColor: Palette.grey2,
  },
  fill: {
    height: 8,
    borderRadius: 99,
    backgroundColor: Palette.sub1,
  },
});
