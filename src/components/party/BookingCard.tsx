import { Image } from 'expo-image';
import { StyleSheet, Text, View } from 'react-native';

import { Fonts, Palette } from '@/constants/theme';
import type { Booking } from '@/mocks/booking';

const ROWS = [
  { key: 'place', label: '장소', icon: require('@/assets/images/party/location-icon.svg') },
  { key: 'schedule', label: '일정', icon: require('@/assets/images/party/calender-icon.svg') },
  { key: 'people', label: '인원', icon: require('@/assets/images/party/people-icon.svg') },
] as const;

// 예약 장소, 일정, 인원을 보여주는 상자
export default function BookingCard({ booking }: { booking: Booking }) {
  return (
    <View style={styles.card}>
      {ROWS.map(({ key, label, icon }) => (
        <View key={key} accessible accessibilityLabel={`${label}, ${booking[key]}`} style={styles.row}>
          <Image source={icon} contentFit="contain" style={styles.icon} />
          <Text maxFontSizeMultiplier={1} style={styles.value}>{booking[key]}</Text>
        </View>
      ))}
    </View>
  );
}

const styles = StyleSheet.create({
  card: {
    paddingVertical: 22,
    paddingHorizontal: 20,
    gap: 11,
    borderWidth: 1,
    borderColor: Palette.grey2,
    borderRadius: 16,
    backgroundColor: Palette.main3,
  },
  row: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
  },
  icon: {
    width: 20,
    height: 20,
  },
  value: {
    flexShrink: 1,
    color: Palette.black,
    fontFamily: Fonts.medium,
    fontSize: 16,
  },
});
