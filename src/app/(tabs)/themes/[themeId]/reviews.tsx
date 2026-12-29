import { useIsFocused, useLocalSearchParams } from 'expo-router';
import { StatusBar } from 'expo-status-bar';
import { FlatList, StyleSheet, Text, View } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';

import BackTab, { BACK_TAB_WIDTH } from '@/components/common/BackTab';
import ReviewCard from '@/components/theme/ReviewCard';
import ReviewHeader from '@/components/theme/ReviewHeader';
import SaveBar from '@/components/theme/SaveBar';
import { Fonts, Palette, Spacing } from '@/constants/theme';
import { MOCK_REVIEWS } from '@/mocks/reviews';
import { MOCK_THEMES } from '@/mocks/themes';

export default function ThemeReviewsScreen() {
  const insets = useSafeAreaInsets();
  const focused = useIsFocused();
  const { themeId } = useLocalSearchParams<{ themeId: string }>();
  // TODO: 후기 API를 연결하면 로딩·에러·빈 화면과 함께 조회합니다.
  const theme = MOCK_THEMES.find((item) => String(item.id) === themeId);

  return (
    <View style={[styles.container, { paddingTop: insets.top }]}>
      {/* 벗어난 뒤에는 상세 화면의 상태바 색으로 돌아가게, 보일 때만 그립니다. */}
      {focused && <StatusBar style="dark" />}
      <View style={styles.header}>
        <BackTab />
        <Text accessibilityRole="header" numberOfLines={1} style={styles.title}>
          {theme?.title}
        </Text>
        <View style={styles.headerSpacer} />
      </View>
      <FlatList
        alwaysBounceVertical
        overScrollMode="always"
        // 탭 화면은 재사용되므로, 다른 테마를 열면 스크롤과 펼침 상태를 새로 시작합니다.
        key={themeId}
        data={theme ? MOCK_REVIEWS : []}
        keyExtractor={(review) => String(review.id)}
        renderItem={({ item }) => <ReviewCard review={item} />}
        ListHeaderComponent={
          theme ? (
            <View style={styles.listHeader}>
              <ReviewHeader starsAtEnd />
            </View>
          ) : undefined
        }
        ListEmptyComponent={<Text style={styles.empty}>테마를 찾을 수 없어요.</Text>}
        ItemSeparatorComponent={Separator}
        contentContainerStyle={styles.list}
        showsVerticalScrollIndicator={false}
      />
      {theme && <SaveBar themeId={theme.id} />}
    </View>
  );
}

function Separator() {
  return <View style={styles.separator} />;
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: Palette.white,
  },
  header: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  title: {
    flex: 1,
    textAlign: 'center',
    color: Palette.black,
    fontFamily: Fonts.semiBold,
    fontSize: 24,
    letterSpacing: -1,
  },
  // 제목이 화면 가운데에 오도록 뒤로가기 버튼만큼 비웁니다.
  headerSpacer: {
    width: BACK_TAB_WIDTH,
  },
  // 후기가 적어도 화면 안에서 위아래로 움직이도록 남는 높이를 채웁니다.
  list: {
    flexGrow: 1,
    paddingTop: Spacing.three,
    paddingHorizontal: Spacing.four,
    paddingBottom: Spacing.four,
  },
  listHeader: {
    marginBottom: 18,
  },
  separator: {
    height: 20,
  },
  empty: {
    color: Palette.black,
    fontFamily: Fonts.regular,
    fontSize: 16,
  },
});
