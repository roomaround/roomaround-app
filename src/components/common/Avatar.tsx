import { Image } from 'expo-image';
import { StyleSheet, View } from 'react-native';

import { PROFILES } from '@/components/common/ProfileStack';
import { Palette } from '@/constants/theme';
import { useMyProfileId } from '@/hooks/useProfileId';

type AvatarProps = {
  size: number;
  // 다른 사람의 프로필 번호입니다. 내 글이면 비워 둡니다.
  profileId?: number;
};

export default function Avatar({ size, profileId }: AvatarProps) {
  const myProfileId = useMyProfileId();

  return (
    <View style={styles.circle}>
      <Image
        source={PROFILES[(profileId ?? myProfileId) - 1]}
        style={{ width: size, height: size }}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  circle: {
    borderRadius: 99,
    backgroundColor: Palette.white,
    boxShadow: [
      { offsetX: 0, offsetY: 2, blurRadius: 4, spreadDistance: 0, color: Palette.blackAlpha15 },
    ],
  },
});
