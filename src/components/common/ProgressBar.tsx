import { StyleSheet, View } from 'react-native';

import { Palette } from '@/constants/theme';

type ProgressBarProps = {
  // 0~1
  ratio: number;
  label: string;
  trackColor?: string;
  fillColor?: string;
};

export default function ProgressBar({
  ratio,
  label,
  trackColor = Palette.grey2,
  fillColor = Palette.sub1,
}: ProgressBarProps) {
  return (
    <View
      accessible
      accessibilityRole="progressbar"
      accessibilityLabel={label}
      style={[styles.track, { backgroundColor: trackColor }]}>
      <View style={[styles.fill, { width: `${ratio * 100}%`, backgroundColor: fillColor }]} />
    </View>
  );
}

const styles = StyleSheet.create({
  track: {
    height: 8,
    borderRadius: 99,
  },
  fill: {
    height: 8,
    borderRadius: 99,
  },
});
