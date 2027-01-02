import { useLocalSearchParams } from 'expo-router';
import { StyleSheet, Text, View } from 'react-native';

import PolicyText from '@/components/common/PolicyText';
import SheetLayout from '@/components/common/SheetLayout';
import { PRIVACY_POLICY, SERVICE_TERMS } from '@/constants/terms';
import { Fonts, Palette, Spacing } from '@/constants/theme';

// TODO: 마케팅 정책의 원문을 받으면 추가합니다.
const TERM_DETAILS = [
  { id: 'service', title: '서비스 이용약관', body: SERVICE_TERMS },
  { id: 'privacy', title: '개인정보 처리방침', body: PRIVACY_POLICY },
];

export default function TermDetailScreen() {
  const { termId } = useLocalSearchParams<{ termId: string }>();
  const term = TERM_DETAILS.find(({ id }) => id === termId);

  return (
    <SheetLayout title={term?.title ?? '약관 안내'}>
      <View style={styles.content}>
        {term ? (
          <PolicyText body={term.body} />
        ) : (
          <Text style={styles.empty}>아직 준비 중인 내용이에요</Text>
        )}
      </View>
    </SheetLayout>
  );
}

const styles = StyleSheet.create({
  content: {
    paddingHorizontal: Spacing.four,
    paddingVertical: 28,
  },
  empty: {
    textAlign: 'center',
    color: Palette.grey1,
    fontFamily: Fonts.regular,
    fontSize: 16,
  },
});
