import { Image } from 'expo-image';
import { StyleSheet, View } from 'react-native';

import { Palette } from '@/constants/theme';

// TODO: 파티 API를 연결하면 참여자 프로필을 받습니다.
export const PROFILES = [
  require('@/assets/images/login/profile1.svg'),
  require('@/assets/images/login/profile2.svg'),
  require('@/assets/images/login/profile3.svg'),
  require('@/assets/images/login/profile4.svg'),
];

type ProfileStackProps = {
  size: number;
  // 가로와 세로가 다를 때만 줍니다.
  height?: number;
};

export default function ProfileStack({ size, height = size }: ProfileStackProps) {
  return (
    <View style={styles.row}>
      {PROFILES.map((source, index) => (
        <View key={index} style={[styles.profile, index > 0 && styles.overlap]}>
          <Image source={source} style={{ width: size, height }} />
        </View>
      ))}
    </View>
  );
}

const styles = StyleSheet.create({
  row: {
    flexDirection: 'row',
  },
  profile: {
    borderWidth: 2,
    borderColor: Palette.white,
    borderRadius: 99,
    // Figma의 Drop shadow (X 0, Y 2, Blur 4, Spread 0, 검정 25%)
    boxShadow: [
      { offsetX: 0, offsetY: 2, blurRadius: 4, spreadDistance: 0, color: Palette.blackAlpha25 },
    ],
  },
  overlap: {
    marginLeft: -8,
  },
});
