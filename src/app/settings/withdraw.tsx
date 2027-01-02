import { Image } from 'expo-image';
import { router } from 'expo-router';
import { useState } from 'react';
import { Pressable, StyleSheet, Text, View } from 'react-native';

import SavePopup from '@/components/common/SavePopup';
import SheetLayout from '@/components/common/SheetLayout';
import { Fonts, Palette, Spacing } from '@/constants/theme';
import { useMyNickname } from '@/hooks/useProfileId';

export default function WithdrawScreen() {
  const nickname = useMyNickname();
  const [popupMessage, setPopupMessage] = useState<string | null>(null);

  // 팝업이 닫히면 로그인 화면으로 갑니다. 이전 화면으로 되돌아가지 않게 스택을 비웁니다.
  const handleClosePopup = () => {
    setPopupMessage(null);
    router.dismissAll();
    router.replace('/login');
  };

  return (
    <SheetLayout
      title="회원탈퇴"
      footer={
        // TODO: 탈퇴 API를 연결하면 성공한 뒤에 토큰을 지우고 팝업을 띄웁니다.
        <Pressable
          accessibilityRole="button"
          onPress={() => setPopupMessage('회원 탈퇴가 완료되었어요')}
          style={styles.button}>
          <Text maxFontSizeMultiplier={1} style={styles.buttonText}>탈퇴하기</Text>
        </Pressable>
      }>
      <View style={styles.content}>
        {/* 시안의 250x250 자리 가운데에 문 그림(162x211)을 둡니다. */}
        <View style={styles.doorBox}>
          <Image source={require('@/assets/images/my/door-peek.png')} style={styles.door} />
        </View>
        <Text accessibilityRole="header" style={styles.question}>
          {`${nickname}님,\n방방곳곳을 떠나시나요?`}
        </Text>
        <Text style={styles.description}>
          {'방방곳곳에서 수집한 개인정보는\n탈퇴 즉시 폐기됩니다.'}
        </Text>
      </View>
      <SavePopup message={popupMessage} onClose={handleClosePopup} />
    </SheetLayout>
  );
}

const styles = StyleSheet.create({
  content: {
    alignItems: 'center',
    paddingHorizontal: Spacing.four,
    paddingVertical: 30,
  },
  doorBox: {
    width: 250,
    height: 250,
    alignItems: 'center',
    justifyContent: 'center',
  },
  door: {
    width: 162,
    height: 211,
  },
  question: {
    marginTop: Spacing.two,
    textAlign: 'center',
    color: Palette.black,
    fontFamily: Fonts.gangwon,
    fontSize: 24,
    letterSpacing: -1,
  },
  description: {
    marginTop: 15,
    textAlign: 'center',
    color: Palette.grey1,
    fontFamily: Fonts.regular,
    fontSize: 15,
    letterSpacing: -0.3,
  },
  button: {
    height: 48,
    justifyContent: 'center',
    alignItems: 'center',
    borderRadius: 8,
    backgroundColor: Palette.withdraw,
    marginBottom: Spacing.three,
  },
  buttonText: {
    color: Palette.white,
    fontFamily: Fonts.semiBold,
    fontSize: 18,
    letterSpacing: -0.45,
  },
});
