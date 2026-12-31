import { router } from 'expo-router';
import { StyleSheet, Text, View } from 'react-native';

import ThemeCard from '@/components/common/ThemeCard';
import { Fonts, Palette, Spacing } from '@/constants/theme';
import { MOCK_RECORDS } from '@/mocks/records';
import { MOCK_THEMES } from '@/mocks/themes';

const POSTER_RATIO = 169 / 214;

export default function PlayRecords() {
  // TODO: 플레이 기록 API를 연결하면 로딩·에러·빈 상태를 처리합니다.
  // 기록이 많아지므로 그때 마이 화면 전체를 FlatList로 바꿉니다.
  return (
    <View style={styles.grid}>
      {MOCK_RECORDS.map(({ id, themeId, escapeTime }) => {
        const theme = MOCK_THEMES.find((item) => item.id === themeId);
        if (!theme) return null;

        return (
          <View key={id} style={styles.cell}>
            <View style={styles.timeRow}>
              <Text maxFontSizeMultiplier={1} style={styles.timeLabel}>탈출시간</Text>
              <Text maxFontSizeMultiplier={1} style={styles.time}>{escapeTime}</Text>
            </View>
            {/* TODO: 기록 상세 화면을 만들면 그쪽으로 연결합니다. */}
            <ThemeCard
              {...theme}
              posterRatio={POSTER_RATIO}
              onPress={() =>
                router.push({ pathname: '/themes/[themeId]', params: { themeId: theme.id } })
              }
            />
          </View>
        );
      })}
    </View>
  );
}

const styles = StyleSheet.create({
  // 칸의 안쪽 여백(4)을 양끝에서 상쇄해, 두 칸 사이와 줄 사이가 8이 되게 합니다.
  grid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    marginHorizontal: -Spacing.one,
    rowGap: Spacing.two,
  },
  cell: {
    width: '50%',
    paddingHorizontal: Spacing.one,
  },
  timeRow: {
    marginBottom: 13,
    flexDirection: 'row',
    justifyContent: 'center',
    alignItems: 'baseline',
    gap: Spacing.two,
  },
  timeLabel: {
    color: Palette.main1,
    fontFamily: Fonts.regular,
    fontSize: 14,
  },
  time: {
    color: Palette.main1,
    fontFamily: Fonts.semiBold,
    fontSize: 20,
  },
});
