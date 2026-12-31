import { Image } from 'expo-image';
import { router } from 'expo-router';
import { useState } from 'react';
import { StyleSheet, Text, TextInput, View, type TextInputProps } from 'react-native';

import PartyButton from '@/components/common/PartyButton';
import SavePopup from '@/components/common/SavePopup';
import SheetLayout from '@/components/common/SheetLayout';
import { Fonts, Palette, Spacing } from '@/constants/theme';

type FieldProps = TextInputProps & {
  label: string;
  // 입력칸 맨 왼쪽의 아이콘
  icon?: number;
};

// 숫자만 받아 두 자리마다 ':'를 넣습니다. 숫자 키패드에는 ':'가 없습니다.
const formatTime = (text: string) =>
  text.replace(/\D/g, '').slice(0, 6).replace(/(\d{2})(?=\d)/g, '$1:');

function Field({ label, icon, ...inputProps }: FieldProps) {
  return (
    <View>
      <Text maxFontSizeMultiplier={1} style={styles.label}>{label}</Text>
      {/* Android는 TextInput에 테두리를 주면 기본 밑줄이 보여, 테두리를 바깥에 둡니다. */}
      <View style={styles.box}>
        {icon && <Image source={icon} style={styles.icon} />}
        <TextInput
          accessibilityLabel={label}
          placeholderTextColor={Palette.grey1}
          maxFontSizeMultiplier={1}
          style={styles.input}
          {...inputProps}
        />
      </View>
    </View>
  );
}

export default function NewRecordScreen() {
  const [theme, setTheme] = useState('');
  const [spentTime, setSpentTime] = useState('');
  const [leftTime, setLeftTime] = useState('');
  const [hintCount, setHintCount] = useState('');
  const [popupMessage, setPopupMessage] = useState<string | null>(null);

  // 팝업이 닫히면 마이 화면으로 돌아갑니다.
  const handleClosePopup = () => {
    setPopupMessage(null);
    router.back();
  };

  return (
    <SheetLayout
      title="탈출 후기 작성"
      footer={
        // TODO: 플레이 기록 API를 연결하면 입력값을 검사해 저장한 뒤에 팝업을 띄웁니다.
        <PartyButton
          primary
          label="플레이 기록 추가하기"
          onPress={() => setPopupMessage('플레이 기록이 추가되었어요!')}
        />
      }>
      <View style={styles.form}>
        {/* TODO: 테마 검색 API를 연결합니다. */}
        <Field
          label="탈출한 테마"
          icon={require('@/assets/images/theme/search.svg')}
          placeholder="테마명, 매장명 검색"
          value={theme}
          onChangeText={setTheme}
        />
        <Field
          label="탈출까지 걸린 시간"
          placeholder="HH:MM:SS"
          keyboardType="number-pad"
          value={spentTime}
          onChangeText={(text) => setSpentTime(formatTime(text))}
        />
        <Field
          label="탈출하고 남은 시간"
          placeholder="HH:MM:SS"
          keyboardType="number-pad"
          value={leftTime}
          onChangeText={(text) => setLeftTime(formatTime(text))}
        />
        <Field
          label="사용한 힌트 개수"
          placeholder="사용한 힌트 개수 입력"
          keyboardType="number-pad"
          maxLength={2}
          value={hintCount}
          onChangeText={(text) => setHintCount(text.replace(/\D/g, ''))}
        />
      </View>
      <SavePopup message={popupMessage} onClose={handleClosePopup} />
    </SheetLayout>
  );
}

const styles = StyleSheet.create({
  form: {
    paddingHorizontal: Spacing.four,
    paddingVertical: 30,
    gap: Spacing.four,
  },
  label: {
    color: Palette.black,
    fontFamily: Fonts.bold,
    fontSize: 17,
  },
  box: {
    marginTop: 10,
    height: 48,
    flexDirection: 'row',
    alignItems: 'center',
    gap: Spacing.two,
    paddingHorizontal: 12,
    borderWidth: 1,
    borderColor: Palette.grey2,
    borderRadius: 8,
  },
  icon: {
    width: 24,
    height: 24,
  },
  input: {
    flex: 1,
    height: '100%',
    padding: 0,
    color: Palette.black,
    fontFamily: Fonts.regular,
    fontSize: 14,
  },
});
