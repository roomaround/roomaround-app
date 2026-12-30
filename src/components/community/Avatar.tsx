import { Image } from 'expo-image';
import { StyleSheet, View } from 'react-native';

import { Palette } from '@/constants/theme';

type AvatarProps = {
  size: number;
};

// 후기 프로필과 같은 모양입니다.
// TODO: 게시글 API를 연결하면 작성자의 프로필 이미지를 보여줍니다.
export default function Avatar({ size }: AvatarProps) {
  // 그림은 원 지름의 65%로 둡니다.
  const imageSize = Math.round(size * 0.65);

  return (
    <View style={[styles.circle, { width: size, height: size }]}>
      <Image
        source={require('@/assets/images/theme/character-wink.svg')}
        style={{ width: imageSize, height: imageSize }}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  circle: {
    borderRadius: 99,
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: Palette.white,
    boxShadow: [
      { offsetX: 0, offsetY: 2, blurRadius: 4, spreadDistance: 0, color: Palette.blackAlpha15 },
    ],
  },
});
