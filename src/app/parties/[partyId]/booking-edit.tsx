import { router } from 'expo-router';
import { useState } from 'react';
import { StyleSheet, Text, TextInput, View } from 'react-native';

import BookingCard from '@/components/party/BookingCard';
import SheetLayout from '@/components/common/SheetLayout';
import PartyButton from '@/components/common/PartyButton';
import { Fonts, Palette, Spacing } from '@/constants/theme';
import { saveBooking, useBooking } from '@/mocks/booking';

const FIELDS = [
  { key: 'place', label: '장소', placeholder: '장소를 입력해 주세요' },
  { key: 'schedule', label: '일정', placeholder: '일정을 입력해 주세요' },
  { key: 'people', label: '인원', placeholder: '인원을 입력해 주세요' },
] as const;

export default function PartyBookingEditScreen() {
  const booking = useBooking();
  // 저장하기 전까지는 화면 안에서만 바꿉니다. 뒤로 가면 버립니다.
  const [form, setForm] = useState(booking);
  const hasEmptyField = FIELDS.some(({ key }) => !form[key].trim());

  const handleConfirm = () => {
    saveBooking(form);
    router.dismissTo('/');
  };

  return (
    <SheetLayout
      title="예약 정보 수정"
      footer={
        <PartyButton
          primary
          label="예약 정보 확정하기"
          disabled={hasEmptyField}
          onPress={handleConfirm}
        />
      }>
      <View style={styles.body}>
        <View style={styles.fields}>
          {FIELDS.map(({ key, label, placeholder }) => (
            <View key={key}>
              <Text maxFontSizeMultiplier={1} style={styles.label}>{label}</Text>
              <TextInput
                maxFontSizeMultiplier={1}
                accessibilityLabel={label}
                value={form[key]}
                onChangeText={(value) => setForm({ ...form, [key]: value })}
                placeholder={placeholder}
                placeholderTextColor={Palette.grey1}
                style={styles.input}
              />
            </View>
          ))}
        </View>

        <Text maxFontSizeMultiplier={1} accessibilityRole="header" style={[styles.label, styles.previewTitle]}>
          예약 정보 미리보기
        </Text>
        <View style={styles.preview}>
          <BookingCard booking={form} />
        </View>
      </View>
    </SheetLayout>
  );
}

const styles = StyleSheet.create({
  body: {
    paddingHorizontal: Spacing.four,
    paddingVertical: 30,
  },
  fields: {
    gap: 22,
  },
  label: {
    color: Palette.black,
    fontFamily: Fonts.bold,
    fontSize: 16,
  },
  input: {
    height: 52,
    marginTop: 9,
    paddingHorizontal: Spacing.three,
    borderWidth: 1,
    borderColor: Palette.grey2,
    borderRadius: 16,
    color: Palette.black,
    fontFamily: Fonts.regular,
    fontSize: 16,
  },
  previewTitle: {
    marginTop: 36,
  },
  preview: {
    marginTop: 10,
  },
});
