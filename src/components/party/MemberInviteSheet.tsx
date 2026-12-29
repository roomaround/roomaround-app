import { useState } from 'react';
import {
  KeyboardAvoidingView,
  Platform,
  Pressable,
  StyleSheet,
  Text,
  TextInput,
  View,
} from 'react-native';
import Animated, { SlideInDown } from 'react-native-reanimated';
import { useSafeAreaInsets } from 'react-native-safe-area-context';

import { DESIGN_WIDTH, Fonts, Palette, Spacing } from '@/constants/theme';
import { useDesignScale } from '@/hooks/useDesignScale';

type MemberInviteSheetProps = {
  onClose: () => void;
};

export default function MemberInviteSheet({ onClose }: MemberInviteSheetProps) {
  const insets = useSafeAreaInsets();
  const scale = useDesignScale();
  const [nickname, setNickname] = useState('');

  return (
    // Android는 키보드가 올라오면 시스템이 화면을 줄여 주므로, iOS에서만 직접 올립니다.
    // 이때 하단 시스템 바 여백은 키보드 뒤로 들어가게 합니다.
    <KeyboardAvoidingView
      behavior={Platform.OS === 'ios' ? 'padding' : undefined}
      keyboardVerticalOffset={-insets.bottom}
      style={styles.container}>
      {/* 팝업 바깥을 눌러도 닫힙니다. */}
      <Pressable accessibilityLabel="닫기" onPress={onClose} style={styles.backdrop} />
      <Animated.View entering={SlideInDown.duration(250)} style={styles.sheetArea}>
        <View
          accessibilityViewIsModal
          style={[
            styles.sheet,
            { paddingBottom: Spacing.four + insets.bottom / scale, transform: [{ scale }] },
          ]}>
          <View style={styles.handle} />
          <Text accessibilityRole="header" maxFontSizeMultiplier={1} style={styles.title}>
            초대할 파티원의 닉네임을 입력해주세요.
          </Text>
          <TextInput
            accessibilityLabel="초대할 파티원 닉네임"
            placeholder="닉네임을 입력해주세요. (2~12자)"
            placeholderTextColor={Palette.grey1}
            maxLength={12}
            autoCapitalize="none"
            autoCorrect={false}
            maxFontSizeMultiplier={1}
            value={nickname}
            onChangeText={setNickname}
            style={styles.input}
          />
          {/* TODO: 파티 초대 API를 연결합니다. */}
          <Pressable accessibilityRole="button" style={styles.button}>
            <Text maxFontSizeMultiplier={1} style={styles.buttonText}>초대하기</Text>
          </Pressable>
        </View>
      </Animated.View>
    </KeyboardAvoidingView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: 'flex-end',
  },
  backdrop: {
    ...StyleSheet.absoluteFill,
    backgroundColor: Palette.blackAlpha60,
  },
  sheetArea: {
    alignItems: 'center',
  },
  // 시안 폭으로 만들고 아래쪽을 기준으로 확대·축소합니다.
  sheet: {
    width: DESIGN_WIDTH,
    paddingHorizontal: Spacing.four,
    borderTopLeftRadius: 16,
    borderTopRightRadius: 16,
    backgroundColor: Palette.white,
    transformOrigin: 'bottom',
  },
  handle: {
    width: 60,
    height: 4,
    marginTop: 11,
    alignSelf: 'center',
    borderRadius: 99,
    backgroundColor: Palette.black,
  },
  title: {
    marginTop: 30,
    color: Palette.black,
    fontFamily: Fonts.semiBold,
    fontSize: 20,
  },
  // 입력칸과 버튼은 높이가 같도록 둘 다 높이를 고정합니다.
  input: {
    height: 54,
    marginTop: 14,
    paddingVertical: 0,
    paddingHorizontal: 15,
    borderWidth: 1,
    borderColor: Palette.grey1,
    borderRadius: 8,
    color: Palette.black,
    fontFamily: Fonts.medium,
    fontSize: 16,
  },
  button: {
    height: 54,
    marginTop: 7,
    justifyContent: 'center',
    alignItems: 'center',
    borderWidth: 1,
    borderColor: Palette.main1,
    borderRadius: 8,
  },
  buttonText: {
    color: Palette.main1,
    fontFamily: Fonts.semiBold,
    fontSize: 18,
    letterSpacing: -0.45,
  },
});
