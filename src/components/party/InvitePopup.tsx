import { Image } from 'expo-image';
import { useState } from 'react';
import { Modal, Pressable, StyleSheet, Text, View } from 'react-native';

import ProfileStack from '@/components/common/ProfileStack';
import { Fonts, Palette, Spacing } from '@/constants/theme';
import { useDesignScale } from '@/hooks/useDesignScale';

// TODO: 파티 API를 연결하면 닉네임과 파티 이름을 응답 값으로 바꿉니다.
const RESULTS = {
  declined: {
    title: '‘짱짱’ 님이 ‘여고탈출단’의\n초대를 거절했습니다.',
    description: '동행 모집 게시글로 새로운 파티원을 구해보세요!',
  },
  accepted: {
    title: '‘짱짱’ 님이 ‘여고탈출단’의\n초대를 수락했습니다.',
    description: '우리 파티의 추천 테마를 확인해 보세요!',
  },
};

type InvitePopupProps = {
  visible: boolean;
  onClose: () => void;
};

export default function InvitePopup({ visible, onClose }: InvitePopupProps) {
  const scale = useDesignScale();
  // Modal을 연달아 여닫으면 iOS에서 안 뜰 수 있어, 한 Modal 안에서 내용을 바꿉니다.
  const [result, setResult] = useState<keyof typeof RESULTS | null>(null);

  return (
    <Modal
      transparent
      statusBarTranslucent
      navigationBarTranslucent
      animationType="fade"
      visible={visible}
      onRequestClose={onClose}>
      <View style={styles.center}>
        {/* 팝업 바깥을 눌러도 닫힙니다. */}
        <Pressable accessibilityLabel="닫기" onPress={onClose} style={styles.backdrop} />
        <View
          accessibilityViewIsModal
          style={[
            styles.card,
            result && styles.resultCard,
            { transform: [{ scale }] },
          ]}>
          {result ? (
            <>
              <Text maxFontSizeMultiplier={1} accessibilityRole="header" style={[styles.title, styles.resultTitle]}>
                {RESULTS[result].title}
              </Text>
              <Text maxFontSizeMultiplier={1} style={styles.description}>{RESULTS[result].description}</Text>
              <Pressable accessibilityRole="button" onPress={onClose} style={styles.confirmButton}>
                <Text maxFontSizeMultiplier={1} style={styles.acceptText}>확인</Text>
              </Pressable>
            </>
          ) : (
            <>
              <Image source={require('@/assets/images/alram/mail-icon.svg')} style={styles.mailIcon} />
              {/* TODO: 파티 API를 연결하면 파티 이름과 멤버로 바꿉니다. */}
              <Text maxFontSizeMultiplier={1} accessibilityRole="header" style={styles.title}>
                {'‘주연이따랑해’ 파티에\n초대되었습니다.'}
              </Text>
              <Text maxFontSizeMultiplier={1} style={styles.memberLabel}>파티 멤버</Text>
              <View style={styles.memberRow}>
                <ProfileStack size={27} />
                <Text maxFontSizeMultiplier={1} numberOfLines={1} style={styles.memberNames}>
                  김뫄뫄, 이뫄뫄... 외 2명
                </Text>
              </View>
              {/* TODO: 파티 API를 연결하면 초대 거절·수락을 요청하고, 성공하면 결과를 보여줍니다. */}
              <View style={styles.buttonRow}>
                <Pressable
                  accessibilityRole="button"
                  onPress={() => setResult('declined')}
                  style={styles.button}>
                  <Text maxFontSizeMultiplier={1} style={styles.declineText}>거절하기</Text>
                </Pressable>
                <Pressable
                  accessibilityRole="button"
                  onPress={() => setResult('accepted')}
                  style={[styles.button, styles.acceptButton]}>
                  <Text maxFontSizeMultiplier={1} style={styles.acceptText}>수락하기</Text>
                </Pressable>
              </View>
            </>
          )}
        </View>
      </View>
    </Modal>
  );
}

const styles = StyleSheet.create({
  center: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
  },
  backdrop: {
    ...StyleSheet.absoluteFill,
    backgroundColor: Palette.blackAlpha60,
  },
  card: {
    width: 339,
    paddingVertical: 14,
    paddingHorizontal: 26,
    borderRadius: 16,
    backgroundColor: Palette.white,
  },
  resultCard: {
    paddingHorizontal: 16,
  },
  resultTitle: {
    marginTop: 12,
  },
  description: {
    marginTop: 5,
    textAlign: 'center',
    color: Palette.black,
    fontFamily: Fonts.medium,
    fontSize: 14,
  },
  confirmButton: {
    marginTop: Spacing.four,
    paddingVertical: 13,
    alignItems: 'center',
    borderRadius: 8,
    backgroundColor: Palette.main1,
  },
  mailIcon: {
    width: 79,
    height: 79,
    marginTop: 16,
    alignSelf: 'center',
  },
  title: {
    marginTop: 25,
    textAlign: 'center',
    color: Palette.black,
    fontFamily: Fonts.bold,
    fontSize: 20,
    letterSpacing: -0.5,
  },
  memberLabel: {
    marginTop: 13,
    color: Palette.black,
    fontFamily: Fonts.medium,
    fontSize: 14,
  },
  memberRow: {
    marginTop: 6,
    flexDirection: 'row',
    alignItems: 'center',
    gap: 9,
  },
  memberNames: {
    flexShrink: 1,
    color: Palette.black,
    fontFamily: Fonts.regular,
    fontSize: 13,
  },
  buttonRow: {
    marginTop: Spacing.four,
    flexDirection: 'row',
    justifyContent: 'space-between',
    // 파티 멤버 영역(양옆 26)보다 버튼을 11씩 바깥에 둡니다.
    marginHorizontal: -11,
  },
  // 두 버튼의 크기가 같도록 테두리를 함께 둡니다.
  button: {
    paddingHorizontal: 50,
    paddingVertical: 13,
    borderWidth: 1,
    borderColor: Palette.main1,
    borderRadius: 8,
  },
  acceptButton: {
    backgroundColor: Palette.main1,
  },
  declineText: {
    color: Palette.main1,
    fontFamily: Fonts.semiBold,
    fontSize: 16,
    letterSpacing: -0.4,
  },
  acceptText: {
    color: Palette.white,
    fontFamily: Fonts.semiBold,
    fontSize: 16,
    letterSpacing: -0.4,
  },
});
