import { Image } from 'expo-image';
import { router } from 'expo-router';
import { Pressable, StyleSheet } from 'react-native';

import { Palette } from '@/constants/theme';

export const BACK_TAB_WIDTH = 67;

// 화면 왼쪽 끝에 붙는 흰색 뒤로가기 버튼
export default function BackTab() {
  return (
    <Pressable
      accessibilityRole="button"
      accessibilityLabel="뒤로가기"
      onPress={() => router.back()}
      style={styles.box}>
      <Image source={require('@/assets/images/common/back_icon.svg')} style={styles.icon} />
    </Pressable>
  );
}

const styles = StyleSheet.create({
  box: {
    width: BACK_TAB_WIDTH,
    height: 53,
    justifyContent: 'center',
    alignItems: 'flex-end',
    paddingRight: 15,
    borderTopRightRadius: 99,
    borderBottomRightRadius: 99,
    backgroundColor: Palette.white,
  },
  icon: {
    width: 30,
    height: 30,
  },
});
