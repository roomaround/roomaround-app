import { Image } from 'expo-image';
import { StyleSheet, Text, View } from 'react-native';

import { Fonts, Palette } from '@/constants/theme';

// TODO: 알림 API를 연결하면 최신 알림 문구로 바꿉니다.
const NOTICE = '내 동행 모집글에 무무님이 신청을 보냈어요. 신청을 확인해보세요';

type NoticeBarProps = {
  backgroundColor?: string;
};

export default function NoticeBar({ backgroundColor = Palette.white }: NoticeBarProps) {
  return (
    <View style={[styles.notice, { backgroundColor }]}>
      <Image source={require('@/assets/images/alram/alarm-m.svg')} style={styles.icon} />
      <Text numberOfLines={1} maxFontSizeMultiplier={1} style={styles.text}>
        {NOTICE}
      </Text>
    </View>
  );
}

const styles = StyleSheet.create({
  // 높이 33을 지키려고 세로 여백 대신 가운데 정렬을 씁니다.
  notice: {
    width: 345,
    maxWidth: '100%',
    height: 33,
    alignSelf: 'center',
    flexDirection: 'row',
    alignItems: 'center',
    gap: 5,
    paddingHorizontal: 14,
    borderRadius: 99,
  },
  icon: {
    width: 21,
    height: 21,
  },
  text: {
    flex: 1,
    color: Palette.black,
    fontFamily: Fonts.medium,
    fontSize: 14,
    letterSpacing: -0.35,
  },
});
