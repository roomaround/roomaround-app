import { Image } from 'expo-image';
import { router } from 'expo-router';
import { Pressable, StyleSheet } from 'react-native';

import { Palette } from '@/constants/theme';

export const ALARM_BOX_WIDTH = 67;

export default function AlarmButton() {
  return (
    <Pressable
      accessibilityRole="button"
      accessibilityLabel="알림"
      onPress={() => router.push('/notifications')}
      style={styles.box}>
      <Image source={require('@/assets/images/alram/alarm-b.svg')} style={styles.icon} />
    </Pressable>
  );
}

const styles = StyleSheet.create({
  box: {
    width: ALARM_BOX_WIDTH,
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
