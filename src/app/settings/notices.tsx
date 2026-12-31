import { StyleSheet, Text, View } from 'react-native';

import SheetLayout from '@/components/common/SheetLayout';
import NoticeItem from '@/components/my/NoticeItem';
import { Fonts, Palette, Spacing } from '@/constants/theme';
import { MOCK_NOTICES } from '@/mocks/notices';

export default function NoticesScreen() {
  // TODO: 공지 API를 연결하면 FlatList로 바꾸고 로딩·에러·빈 상태를 처리합니다.
  return (
    <SheetLayout title="공지사항">
      <View style={styles.content}>
        {MOCK_NOTICES.length === 0 ? (
          <Text style={styles.empty}>아직 등록된 공지사항이 없어요</Text>
        ) : (
          <View style={styles.list}>
            {MOCK_NOTICES.map(({ id, ...notice }, index) => (
              <View key={id} style={index > 0 && styles.divider}>
                <NoticeItem {...notice} />
              </View>
            ))}
          </View>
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
    fontSize: 14,
  },
  list: {
    borderWidth: 1,
    borderColor: Palette.grey1,
    borderRadius: 16,
  },
  divider: {
    borderTopWidth: 1,
    borderTopColor: Palette.grey1,
  },
});
