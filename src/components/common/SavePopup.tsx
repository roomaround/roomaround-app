import { useEffect } from 'react';
import { Modal, Pressable, StyleSheet, Text, View } from 'react-native';
import Animated, { Keyframe } from 'react-native-reanimated';

import { Fonts, Palette, Spacing } from '@/constants/theme';
import { useDesignScale } from '@/hooks/useDesignScale';

const AUTO_CLOSE_MS = 1500;
// 살짝 작게 시작해 한 번만 넘쳤다가 제자리에 옵니다.
const POP_IN = new Keyframe({
  0: { transform: [{ scale: 0.8 }] },
  70: { transform: [{ scale: 1.04 }] },
  100: { transform: [{ scale: 1 }] },
}).duration(220);

type SavePopupProps = {
  // null이면 닫힌 상태입니다.
  message: string | null;
  onClose: () => void;
};

export default function SavePopup({ message, onClose }: SavePopupProps) {
  // 뒤에 있는 화면과 같은 배율로 확대·축소합니다.
  const scale = useDesignScale();

  // onClose는 React Compiler가 고정해 주므로, 문구가 바뀔 때만 타이머를 다시 겁니다.
  useEffect(() => {
    if (!message) return;
    const timer = setTimeout(onClose, AUTO_CLOSE_MS);
    return () => clearTimeout(timer);
  }, [message, onClose]);

  return (
    <Modal visible={message !== null} transparent animationType="fade" onRequestClose={onClose}>
      <View
        style={[
          styles.center,
          { width: `${100 / scale}%`, height: `${100 / scale}%`, transform: [{ scale }] },
        ]}>
        <Pressable
          accessibilityRole="button"
          accessibilityLabel="닫기"
          onPress={onClose}
          style={styles.backdrop}
        />
        <Animated.View entering={POP_IN} style={styles.card}>
          <Text accessibilityLiveRegion="polite" style={styles.message}>
            {message}
          </Text>
        </Animated.View>
      </View>
    </Modal>
  );
}

const styles = StyleSheet.create({
  center: {
    alignSelf: 'center',
    transformOrigin: 'top',
    justifyContent: 'center',
    paddingHorizontal: Spacing.four,
  },
  backdrop: {
    ...StyleSheet.absoluteFill,
  },
  // 긴 해제 문구도 한 줄에 들어가게, 시안의 양옆 82 대신 화면 여백을 뺀 폭을 씁니다.
  card: {
    paddingVertical: 16,
    paddingHorizontal: Spacing.three,
    borderRadius: 16,
    backgroundColor: Palette.white,
    boxShadow: [
      { offsetX: 0, offsetY: 2, blurRadius: 12, spreadDistance: 0, color: Palette.blackAlpha25 },
    ],
  },
  message: {
    textAlign: 'center',
    color: Palette.black,
    fontFamily: Fonts.bold,
    fontSize: 20,
    // -0.6%
    letterSpacing: -0.12,
  },
});
