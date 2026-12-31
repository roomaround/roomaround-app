import { Pressable, StyleSheet, Text } from 'react-native';

import { Fonts, Palette } from '@/constants/theme';

type PartyButtonProps = {
  label: string;
  // 주황색으로 채운 버튼
  primary?: boolean;
  // 기본(13)과 다른 위아래 여백
  verticalPadding?: number;
  // 글자 크기가 16인 버튼
  smallText?: boolean;
  disabled?: boolean;
  onPress?: () => void;
};

export default function PartyButton({ label, primary, verticalPadding, smallText, disabled, onPress }: PartyButtonProps) {
  return (
    <Pressable
      accessibilityRole="button"
      disabled={disabled}
      onPress={onPress}
      style={[
        styles.button,
        verticalPadding !== undefined && { paddingVertical: verticalPadding },
        primary && styles.primaryButton,
        disabled && styles.disabledButton,
      ]}>
      <Text maxFontSizeMultiplier={1} style={[styles.text, smallText && styles.smallText, primary && styles.primaryText]}>
        {label}
      </Text>
    </Pressable>
  );
}

const styles = StyleSheet.create({
  button: {
    paddingVertical: 13,
    alignItems: 'center',
    borderWidth: 1,
    borderColor: Palette.main1,
    borderRadius: 8,
  },
  primaryButton: {
    backgroundColor: Palette.main1,
  },
  disabledButton: {
    borderColor: Palette.grey3,
    backgroundColor: Palette.grey3,
  },
  text: {
    color: Palette.main1,
    fontFamily: Fonts.semiBold,
    fontSize: 18,
    letterSpacing: -0.45,
  },
  smallText: {
    fontSize: 16,
    letterSpacing: -0.4,
  },
  primaryText: {
    color: Palette.white,
  },
});
