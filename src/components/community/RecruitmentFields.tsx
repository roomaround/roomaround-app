import { StyleSheet, Text, View } from 'react-native';

import ChipGroup from '@/components/party/ChipGroup';
import DateWheel, { type Schedule } from '@/components/party/DateWheel';
import MemberCountField from '@/components/party/MemberCountField';
import { REGION_ROWS, THEME_ROWS } from '@/constants/preferences';
import { Fonts, Palette, Spacing } from '@/constants/theme';

export type Recruitment = {
  themes: string[];
  memberCount: number;
  regions: string[];
  schedule: Schedule;
};

type RecruitmentFieldsProps = {
  value: Recruitment;
  onChange: (value: Recruitment) => void;
};

// 동행 모집글에서 제목 위에 두는 선택 항목
export default function RecruitmentFields({ value, onChange }: RecruitmentFieldsProps) {
  return (
    <View style={styles.fields}>
      <ChipGroup
        title="함께 탈출하고 싶은 테마를 선택해 주세요"
        rows={THEME_ROWS}
        selected={value.themes}
        onChange={(themes) => onChange({ ...value, themes })}
      />
      <View style={styles.line} />
      <MemberCountField
        value={value.memberCount}
        onChange={(memberCount) => onChange({ ...value, memberCount })}
      />
      <View style={styles.line} />
      <ChipGroup
        title="선호하는 지역을 선택해 주세요"
        rows={REGION_ROWS}
        selected={value.regions}
        onChange={(regions) => onChange({ ...value, regions })}
      />
      <View style={styles.line} />
      <View>
        <Text maxFontSizeMultiplier={1} style={styles.label}>예상 일정을 선택해 주세요</Text>
        <View style={styles.wheel}>
          <DateWheel value={value.schedule} onChange={(schedule) => onChange({ ...value, schedule })} />
        </View>
      </View>
      <View style={styles.line} />
    </View>
  );
}

const styles = StyleSheet.create({
  fields: {
    gap: 20,
  },
  // 화면 여백을 되돌려 양 끝까지 긋습니다.
  line: {
    height: 1,
    marginHorizontal: -Spacing.four,
    backgroundColor: Palette.divider,
  },
  label: {
    color: Palette.black,
    fontFamily: Fonts.bold,
    fontSize: 17,
  },
  wheel: {
    marginTop: 12,
  },
});
