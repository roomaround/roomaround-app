import { Image, type ImageProps } from 'expo-image';
import { Pressable, StyleSheet } from 'react-native';

import { Palette } from '@/constants/theme';

export const HEADER_BUTTON_WIDTH = 67;

type HeaderButtonProps = {
  label: string;
  icon: ImageProps['source'];
  onPress?: () => void;
  // 기본(30x30)과 크기가 다른 아이콘에 씁니다.
  iconStyle?: ImageProps['style'];
};

// 화면 오른쪽 끝에 붙는 왼쪽이 둥근 흰색 버튼
export default function HeaderButton({ label, icon, onPress, iconStyle }: HeaderButtonProps) {
  return (
    <Pressable
      accessibilityRole="button"
      accessibilityLabel={label}
      onPress={onPress}
      style={styles.box}>
      <Image source={icon} style={[styles.icon, iconStyle]} />
    </Pressable>
  );
}

const styles = StyleSheet.create({
  box: {
    width: HEADER_BUTTON_WIDTH,
    height: 53,
    justifyContent: 'center',
    paddingLeft: 15,
    borderTopLeftRadius: 99,
    borderBottomLeftRadius: 99,
    backgroundColor: Palette.white,
  },
  icon: {
    width: 30,
    height: 30,
  },
});
