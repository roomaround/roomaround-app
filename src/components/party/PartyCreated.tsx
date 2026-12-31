import { Image } from 'expo-image';
import { router } from 'expo-router';
import { StyleSheet, Text, View } from 'react-native';

import PartyButton from '@/components/common/PartyButton';
import SheetLayout from '@/components/common/SheetLayout';
import { Fonts, Palette, Spacing } from '@/constants/theme';

// 파티를 만든 뒤에 보여주는 화면
export default function PartyCreated({ partyName }: { partyName: string }) {
  return (
    <SheetLayout
      title="파티 생성 완료"
      raised
      hideBack
      footer={<PartyButton primary label="확인" onPress={() => router.dismissTo('/my-party')} />}>
      <View style={styles.body}>
        <Image
          source={require('@/assets/images/common/door.png')}
          contentFit="contain"
          style={styles.door}
        />
        <Text maxFontSizeMultiplier={1} style={styles.message}>{partyName} 파티를 만들었어요!</Text>
        <View style={styles.card}>
          <Text maxFontSizeMultiplier={1} style={styles.guide}>
            {'함께 하고 싶은 파티원에게 아래 링크를 공유하고,\n편리하게 방탈출을 확인, 예약해 보세요.'}
          </Text>
          <View style={styles.copy}>
            {/* TODO: 초대 링크 API와 클립보드를 연결합니다. */}
            <PartyButton smallText verticalPadding={12} label="링크 복사하기" />
          </View>
          <Text maxFontSizeMultiplier={1} style={styles.notice}>링크는 한 번만 생성돼요. 클립보드에 복사해 두세요!</Text>
        </View>
      </View>
    </SheetLayout>
  );
}

const styles = StyleSheet.create({
  body: {
    paddingTop: 42,
    paddingBottom: Spacing.four,
    paddingHorizontal: Spacing.four,
  },
  door: {
    width: 260,
    height: 176,
    alignSelf: 'center',
  },
  message: {
    marginTop: 18,
    textAlign: 'center',
    color: Palette.black,
    fontFamily: Fonts.bold,
    fontSize: 22,
  },
  card: {
    marginTop: 30,
    paddingHorizontal: 20,
    paddingVertical: Spacing.four,
    borderWidth: 1,
    borderColor: Palette.grey2,
    borderRadius: 16,
    backgroundColor: Palette.main3,
  },
  guide: {
    textAlign: 'center',
    color: Palette.black,
    fontFamily: Fonts.medium,
    fontSize: 16,
  },
  copy: {
    marginTop: 20,
  },
  notice: {
    marginTop: 12,
    textAlign: 'center',
    color: Palette.grey1,
    fontFamily: Fonts.regular,
    fontSize: 13,
  },
});
