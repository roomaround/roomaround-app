import { Fragment, useState } from 'react';
import { StyleSheet, Text, TextInput, View } from 'react-native';

import ChipGroup from '@/components/party/ChipGroup';
import DateWheel from '@/components/party/DateWheel';
import MemberCountField from '@/components/party/MemberCountField';
import PartyButton from '@/components/common/PartyButton';
import PartyCreated from '@/components/party/PartyCreated';
import SheetLayout from '@/components/common/SheetLayout';
import { ANY_OPTION, REGION_ROWS, THEME_ROWS } from '@/constants/preferences';
import { Fonts, Palette, Spacing } from '@/constants/theme';

const FIELDS = [
  { key: 'name', label: '파티 이름을 설정해 주세요', placeholder: '파티 이름을 입력해 주세요' },
  {
    key: 'description',
    label: '파티를 한 줄로 소개해 주세요',
    placeholder: '파티 한 줄 소개를 입력해 주세요',
  },
] as const;
const PREFERENCES = [
  {
    key: 'regions',
    title: '선호하는 지역을 선택해 주세요',
    rows: REGION_ROWS,
  },
  {
    key: 'themes',
    title: '함께 탈출하고 싶은 테마를 선택해 주세요',
    rows: THEME_ROWS,
  },
  {
    key: 'difficulties',
    title: '원하는 탈출 난이도를 선택해 주세요',
    rows: [[ANY_OPTION], ['매우 쉬움', '쉬움', '보통', '어려움', '매우 어려움']],
  },
] as const;

// TODO: 파티 생성 API를 연결하면 입력값을 보냅니다.
export default function NewPartyScreen() {
  const [form, setForm] = useState({ name: '', description: '' });
  const [memberCount, setMemberCount] = useState(1);
  const [schedule, setSchedule] = useState(() => {
    const now = new Date();
    return { month: now.getMonth() + 1, day: now.getDate(), hour: now.getHours() };
  });
  const [preference, setPreference] = useState<Record<string, string[]>>({});

  // 인원과 일정은 처음 값이 있으므로, 직접 채우는 항목만 확인합니다.
  const isComplete =
    Object.values(form).every((value) => value.trim()) &&
    PREFERENCES.every(({ key }) => preference[key]?.length);

  // 뒤로 가면 작성 화면이 아니라 내 파티로 가도록, 화면을 쌓지 않고 내용을 바꿉니다.
  const [isCreated, setIsCreated] = useState(false);

  if (isCreated) return <PartyCreated partyName={form.name.trim()} />;

  return (
    <SheetLayout
      title="새 파티 생성"
      raised
      // TODO: 파티 생성 API를 연결합니다.
      footer={
        <PartyButton
          primary
          smallText
          label="작성 완료하기"
          disabled={!isComplete}
          onPress={() => setIsCreated(true)}
        />
      }>
      <View style={styles.body}>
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

        <View>
          <MemberCountField value={memberCount} onChange={setMemberCount} />
          <View style={[styles.line, styles.divider]} />
        </View>

        <View style={styles.preferences}>
          <View>
            <Text maxFontSizeMultiplier={1} style={styles.label}>예상 일정을 선택해 주세요</Text>
            <View style={styles.wheel}>
              <DateWheel value={schedule} onChange={setSchedule} />
            </View>
          </View>
          {PREFERENCES.map(({ key, title, rows }) => (
            <Fragment key={key}>
              <View style={styles.line} />
              <ChipGroup
                title={title}
                rows={rows.map((row) => [...row])}
                selected={preference[key] ?? []}
                onChange={(selected) => setPreference({ ...preference, [key]: selected })}
              />
            </Fragment>
          ))}
        </View>
      </View>
    </SheetLayout>
  );
}

const styles = StyleSheet.create({
  body: {
    paddingHorizontal: Spacing.four,
    paddingVertical: 20,
    gap: Spacing.four,
  },
  label: {
    color: Palette.black,
    fontFamily: Fonts.bold,
    fontSize: 17,
  },
  input: {
    marginTop: 12,
    paddingVertical: 14,
    paddingHorizontal: Spacing.three,
    borderWidth: 1,
    borderColor: Palette.grey2,
    borderRadius: 16,
    color: Palette.black,
    fontFamily: Fonts.regular,
    fontSize: 15,
  },
  // 본문 여백을 되돌려 화면 양 끝까지 긋습니다.
  line: {
    height: 1,
    marginHorizontal: -Spacing.four,
    backgroundColor: Palette.divider,
  },
  divider: {
    marginTop: 20,
  },
  // 본문 간격(24)을 줄여 실선과 20px 떨어뜨립니다.
  // 선택 칸이 제목에서 58px 아래에 오도록 윗줄 높이(46)를 뺍니다.
  wheel: {
    marginTop: 12,
  },
  preferences: {
    marginTop: 20 - Spacing.four,
    gap: 20,
  },
});
