import { Image } from 'expo-image';
import { Pressable, StyleSheet, Text, View } from 'react-native';

import Avatar from '@/components/common/Avatar';
import { Fonts, Palette, Spacing } from '@/constants/theme';
import { useMyNickname } from '@/hooks/useProfileId';

// 마이와 설정 화면 위쪽의 프로필 사진, 닉네임, 이메일, 탐험 회차
export default function ProfileSummary() {
  const nickname = useMyNickname();

  return (
    <View style={styles.profile}>
      <Avatar size={77} />
      <View style={styles.profileTexts}>
        <View style={styles.nicknameRow}>
          <Text maxFontSizeMultiplier={1} style={styles.nickname}>{nickname}</Text>
          {/* TODO: 닉네임 수정 화면을 만들면 연결합니다. */}
          <Pressable accessibilityRole="button" accessibilityLabel="닉네임 수정" hitSlop={14}>
            <Image source={require('@/assets/images/my/edit-g.svg')} style={styles.editIcon} />
          </Pressable>
        </View>
        {/* TODO: 회원 API를 연결하면 가입 이메일과 탐험 회차를 받습니다. */}
        <Text maxFontSizeMultiplier={1} style={styles.email}>talchoolie@gmail.com</Text>
        {/* TODO: 이동할 화면이 정해지면 연결합니다. */}
        <Pressable accessibilityRole="button" hitSlop={Spacing.three} style={styles.levelRow}>
          <Text maxFontSizeMultiplier={1} style={styles.level}>42회차 탐험가</Text>
          <Image
            source={require('@/assets/images/login/next.svg')}
            contentFit="fill"
            style={styles.nextIcon}
          />
        </Pressable>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  profile: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: Spacing.four,
  },
  profileTexts: {
    flex: 1,
  },
  nicknameRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: Spacing.two,
  },
  nickname: {
    flexShrink: 1,
    color: Palette.black,
    fontFamily: Fonts.extraBold,
    fontSize: 20,
  },
  editIcon: {
    width: 16,
    height: 16,
  },
  email: {
    color: Palette.grey1,
    fontFamily: Fonts.regular,
    fontSize: 14,
  },
  levelRow: {
    marginTop: 5,
    alignSelf: 'flex-start',
    flexDirection: 'row',
    alignItems: 'center',
    gap: 13,
  },
  level: {
    color: Palette.black,
    fontFamily: Fonts.regular,
    fontSize: 14,
  },
  // next.svg는 40x40 안에 4x8 화살표가 있어, 40x30으로 그려 4x6으로 맞추고 빈 둘레는 당깁니다.
  nextIcon: {
    width: 40,
    height: 30,
    marginLeft: -20,
    marginRight: -16,
    marginVertical: -12,
  },
});
