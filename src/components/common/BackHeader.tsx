import { Image } from 'expo-image';
import { router } from 'expo-router';
import { Pressable, StyleSheet, View } from 'react-native';

import { Spacing } from '@/constants/theme';

const HEADER_HEIGHT = 44;

export default function BackHeader() {
  return (
    <View style={styles.header}>
      <Pressable
        accessibilityRole="button"
        accessibilityLabel="뒤로가기"
        hitSlop={Spacing.two}
        onPress={() => router.back()}>
        <Image source={require('@/assets/images/common/back_icon.svg')} style={styles.backIcon} />
      </Pressable>
    </View>
  );
}

const styles = StyleSheet.create({
  header: {
    height: HEADER_HEIGHT,
    justifyContent: 'center',
    alignItems: 'flex-start',
  },
  backIcon: {
    width: 28,
    height: 28,
    // 아이콘 안의 왼쪽 여백만큼 당겨, 화살표 끝을 화면 여백에 맞춥니다.
    marginLeft: -4,
  },
});
