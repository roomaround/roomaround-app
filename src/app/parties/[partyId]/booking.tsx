import { Image } from 'expo-image';
import { router, useLocalSearchParams } from 'expo-router';
import { StyleSheet, Text, View } from 'react-native';

import BookingCard from '@/components/party/BookingCard';
import SheetLayout from '@/components/common/SheetLayout';
import PartyButton from '@/components/common/PartyButton';
import { Fonts, Palette, Spacing } from '@/constants/theme';
import { useBooking } from '@/mocks/booking';

export default function PartyBookingScreen() {
  const { partyId } = useLocalSearchParams<{ partyId: string }>();
  const booking = useBooking();

  return (
    <SheetLayout
      title="예약 정보 확인"
      footer={
        <>
          <PartyButton
            label="예약 정보 수정하기"
            onPress={() =>
              router.push({ pathname: '/parties/[partyId]/booking-edit', params: { partyId } })
            }
          />
          {/* TODO: 예약 확정 API를 연결합니다. */}
          <PartyButton primary label="예약 정보 확정하기" onPress={() => router.dismissTo('/')} />
        </>
      }>
      <View style={styles.body}>
        <View style={styles.circle}>
          <Image source={require('@/assets/images/party/ticket.svg')} style={styles.ticket} />
        </View>
        <Text maxFontSizeMultiplier={1} style={styles.message}>예약 정보를 확인해 주세요</Text>
        <View style={styles.card}>
          <BookingCard booking={booking} />
        </View>
      </View>
    </SheetLayout>
  );
}

const styles = StyleSheet.create({
  body: {
    paddingTop: 80,
    paddingBottom: Spacing.four,
    paddingHorizontal: Spacing.four,
  },
  circle: {
    width: 114,
    height: 114,
    alignSelf: 'center',
    justifyContent: 'center',
    alignItems: 'center',
    borderRadius: 99,
    backgroundColor: Palette.main3,
  },
  ticket: {
    width: 60,
    height: 60,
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
  },
});
