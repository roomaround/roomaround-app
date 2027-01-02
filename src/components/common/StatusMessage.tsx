import { ActivityIndicator, Pressable, StyleSheet, Text, View } from 'react-native';

import { Fonts, Palette, Spacing } from '@/constants/theme';

type StatusMessageProps = {
  loading?: boolean;
  message?: string;
  // 있으면 '다시 시도' 버튼을 보여줍니다.
  onRetry?: () => void;
};

// 데이터를 기다리는 화면의 로딩, 에러, 빈 상태
export default function StatusMessage({ loading, message, onRetry }: StatusMessageProps) {
  return (
    <View accessibilityLiveRegion="polite" style={styles.container}>
      {loading && <ActivityIndicator accessibilityLabel="불러오는 중" color={Palette.main1} />}
      {message && <Text style={styles.message}>{message}</Text>}
      {onRetry && (
        <Pressable accessibilityRole="button" onPress={onRetry} style={styles.retry}>
          <Text style={styles.retryText}>다시 시도</Text>
        </Pressable>
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    paddingVertical: Spacing.five,
    paddingHorizontal: Spacing.four,
    alignItems: 'center',
    gap: Spacing.three,
  },
  message: {
    textAlign: 'center',
    color: Palette.grey1,
    fontFamily: Fonts.regular,
    fontSize: 16,
  },
  retry: {
    minHeight: 44,
    paddingHorizontal: Spacing.four,
    justifyContent: 'center',
    borderRadius: 99,
    borderWidth: 1,
    borderColor: Palette.main1,
  },
  retryText: {
    color: Palette.main1,
    fontFamily: Fonts.medium,
    fontSize: 14,
  },
});
