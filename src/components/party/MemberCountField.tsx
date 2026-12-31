import { Image } from 'expo-image';
import { useState } from 'react';
import { Pressable, StyleSheet, Text, View } from 'react-native';
import Animated, { ZoomIn } from 'react-native-reanimated';

import { Fonts, Palette, Spacing } from '@/constants/theme';

const MIN_MEMBER_COUNT = 1;
const MAX_MEMBER_COUNT = 4;

type MemberCountFieldProps = {
  value: number;
  onChange: (value: number) => void;
};

export default function MemberCountField({ value, onChange }: MemberCountFieldProps) {
  const [isOpen, setIsOpen] = useState(true);
  const isMin = value === MIN_MEMBER_COUNT;
  const isMax = value === MAX_MEMBER_COUNT;

  return (
    <View>
      <Pressable
        accessibilityRole="button"
        accessibilityLabel={`함께 탈출할 인원을 선택해 주세요, ${value}명`}
        accessibilityState={{ expanded: isOpen }}
        hitSlop={Spacing.three}
        onPress={() => setIsOpen(!isOpen)}
        style={styles.header}>
        <Text maxFontSizeMultiplier={1} style={styles.label}>함께 탈출할 인원을 선택해 주세요</Text>
        <Text maxFontSizeMultiplier={1} style={styles.count}>{value}명</Text>
        <Image
          source={require('@/assets/images/party/chevron-up.svg')}
          style={[styles.icon, !isOpen && styles.chevronClosed]}
        />
      </Pressable>
      {isOpen && (
        <View style={styles.stepper}>
          <Pressable
            accessibilityRole="button"
            accessibilityLabel="인원 줄이기"
            disabled={isMin}
            hitSlop={Spacing.three}
            onPress={() => onChange(value - 1)}
            style={isMin && styles.stepDisabled}>
            <Image source={require('@/assets/images/party/minus.svg')} style={styles.icon} />
          </Pressable>
          {/* key가 바뀌면 새로 그려지면서 애니메이션이 실행됩니다. */}
          <Animated.Text
            maxFontSizeMultiplier={1}
            key={value}
            entering={ZoomIn.duration(200)}
            style={styles.count}>
            {value}
          </Animated.Text>
          <Pressable
            accessibilityRole="button"
            accessibilityLabel="인원 늘리기"
            disabled={isMax}
            hitSlop={Spacing.three}
            onPress={() => onChange(value + 1)}
            style={isMax && styles.stepDisabled}>
            <Image source={require('@/assets/images/party/plus-g.svg')} style={styles.icon} />
          </Pressable>
        </View>
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: Spacing.one,
  },
  label: {
    flex: 1,
    color: Palette.black,
    fontFamily: Fonts.bold,
    fontSize: 17,
  },
  count: {
    color: Palette.main1,
    fontFamily: Fonts.bold,
    fontSize: 18,
  },
  icon: {
    width: 24,
    height: 24,
  },
  chevronClosed: {
    transform: [{ rotate: '180deg' }],
  },
  // 입력창과 같은 테두리
  stepper: {
    marginTop: 12,
    paddingVertical: 14,
    borderWidth: 1,
    borderColor: Palette.grey2,
    borderRadius: 16,
    flexDirection: 'row',
    justifyContent: 'center',
    alignItems: 'center',
    gap: 48,
  },
  stepDisabled: {
    opacity: 0.3,
  },
});
