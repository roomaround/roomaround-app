import { Image } from 'expo-image';
import { router } from 'expo-router';
import { StatusBar } from 'expo-status-bar';
import { useState } from 'react';
import {
  FlatList,
  Pressable,
  StyleSheet,
  Text,
  TextInput,
  useWindowDimensions,
  View,
} from 'react-native';

import CharacterBubble from '@/components/common/CharacterBubble';
import RecommendNote from '@/components/common/RecommendNote';
import StatusMessage from '@/components/common/StatusMessage';
import TabHeader from '@/components/common/TabHeader';
import ThemeCard from '@/components/common/ThemeCard';
import BookmarkButton from '@/components/theme/BookmarkButton';
import FilterBar from '@/components/theme/FilterBar';
import PuzzleGrid from '@/components/theme/PuzzleGrid';
import { Fonts, Palette, Spacing } from '@/constants/theme';
import { useDesignScale } from '@/hooks/useDesignScale';
import { useThemeSearch } from '@/hooks/useThemeSearch';
import { formatPlayers, toMinutes } from '@/utils/theme';

const SEARCH_BAR_HEIGHT = 40;
// 서버가 받는 검색어의 최대 길이
const MAX_QUERY_LENGTH = 100;
// background.svg(393x1616)를 시안 폭에 그렸을 때의 높이
const BACKGROUND_HEIGHT = 1616;

export default function ExploreScreen() {
  // 홈 화면처럼 시안 폭으로 배치한 내용을 기기 폭에 맞춰 확대·축소합니다.
  const scale = useDesignScale();
  const { width } = useWindowDimensions();
  // 양옆 여백과 가운데 간격을 뺀 폭에 두 개씩 놓습니다.
  const cardWidth = (width / scale - Spacing.four * 2 - Spacing.two) / 2;
  const [filters, setFilters] = useState<string[]>([]);
  const [query, setQuery] = useState('');
  // 지금 고를 수 있는 필터는 장르뿐입니다.
  const search = useThemeSearch(query, filters);
  const { isSearching, themes } = search;
  const hasResult = !search.isLoading && !search.failed;

  const handleAddFilter = (value: string) => {
    if (!filters.includes(value)) setFilters([...filters, value]);
  };

  const handleRemoveFilter = (value: string) => {
    setFilters(filters.filter((item) => item !== value));
  };

  const header = (
    <>
      <View>
        {/* 배경은 검색창 가운데에서 끝나고, 그 아래는 흰색입니다. */}
        <View style={styles.backgroundClip}>
          <Image
            source={require('@/assets/images/common/background.svg')}
            style={styles.background}
          />
        </View>
        <TabHeader
          title="테마 탐색"
          description="내 취향과 여건에 맞는 방탈출을 탐색해보세요"
          icon={require('@/assets/images/theme/card.svg')}
          action={
            // TODO: 보관함 화면을 만들면 연결합니다.
            <Pressable accessibilityRole="button" hitSlop={Spacing.three} style={styles.storageButton}>
              <Text maxFontSizeMultiplier={1} style={styles.storageText}>
                보관함
              </Text>
            </Pressable>
          }
        />
        <View style={styles.searchArea}>
          <View style={styles.searchBar}>
            <Image source={require('@/assets/images/theme/search.svg')} style={styles.searchIcon} />
            <TextInput
              accessibilityLabel="테마명, 매장명 검색"
              placeholder="테마명, 매장명 검색"
              placeholderTextColor={Palette.grey1}
              returnKeyType="search"
              maxFontSizeMultiplier={1}
              style={styles.searchInput}
              maxLength={MAX_QUERY_LENGTH}
              value={query}
              onChangeText={setQuery}
            />
          </View>
          {/* 검색창 위에 겹치도록 검색창 다음에 그립니다. */}
          <Image
            source={require('@/assets/images/theme/charcater-tablet.svg')}
            pointerEvents="none"
            style={styles.character}
          />
        </View>
      </View>
      <FilterBar selected={filters} onRemove={handleRemoveFilter} />
      {isSearching ? (
        <View style={styles.resultHeader}>
          <Text accessibilityRole="header" style={styles.resultTitle}>
            {/* 서버가 전체 개수를 주지 않아, 더 있으면 +를 붙입니다. */}
            검색 결과{hasResult && ` (${themes.length}${search.hasMore ? '+' : ''})`}
          </Text>
          {/* TODO: 정렬 목록이 정해지면 누를 때 엽니다. */}
          <Pressable
            accessibilityRole="button"
            hitSlop={Spacing.three}
            style={[styles.storageButton, styles.sortButton]}>
            <Text style={styles.storageText}>최신순</Text>
            <Image
              source={require('@/assets/images/theme/dropdown-b.svg')}
              contentFit="contain"
              style={styles.sortIcon}
            />
          </Pressable>
        </View>
      ) : (
        <>
          {/* TODO: 안내 문구가 정해지면 바꿉니다. */}
          <View style={styles.bubble}>
            <CharacterBubble message="어떤 테마를 찾고 계신가요?" />
          </View>
          <View style={styles.puzzle}>
            <PuzzleGrid onSelect={handleAddFilter} />
          </View>
        </>
      )}
    </>
  );

  return (
    <View style={styles.container}>
      <StatusBar style="dark" />
      {/* 축소·확대한 뒤에도 화면 끝까지 닿도록 폭과 높이를 배율만큼 거꾸로 줍니다.
          폴더블처럼 넓은 화면에서도 제목 상자가 왼쪽 끝에 붙습니다. */}
      <View
        style={[
          styles.content,
          { width: `${100 / scale}%`, height: `${100 / scale}%`, transform: [{ scale }] },
        ]}>
        <FlatList
          data={themes}
          numColumns={2}
          keyExtractor={(theme) => theme.id}
          ListHeaderComponent={header}
          ListEmptyComponent={
            !isSearching ? undefined : search.isLoading ? (
              <StatusMessage loading />
            ) : search.failed ? (
              <StatusMessage message="테마를 불러오지 못했어요." onRetry={search.retry} />
            ) : (
              <StatusMessage message="조건에 맞는 테마가 없어요." />
            )
          }
          onEndReached={() => {
            // 실패한 뒤에는 자동으로 반복하지 않고 버튼으로만 다시 요청합니다.
            if (!search.moreFailed) search.loadMore();
          }}
          ListFooterComponent={
            isSearching ? (
              <>
                {search.loadingMore && <StatusMessage loading />}
                {search.moreFailed && (
                  <StatusMessage message="더 불러오지 못했어요." onRetry={search.loadMore} />
                )}
                <View style={styles.recommendNote}>
                  <RecommendNote />
                </View>
              </>
            ) : undefined
          }
          renderItem={({ item }) => (
            <View style={{ width: cardWidth }}>
              <ThemeCard
                image={item.imageUrl}
                title={item.name}
                minutes={toMinutes(item.durationSeconds)}
                people={formatPlayers(item.minPlayers, item.maxPlayers)}
                difficulty={item.difficulty}
                category={item.genres.map((genre) => `#${genre}`).join(' ')}
                posterRatio={169 / 214}
                titleAction={<BookmarkButton themeId={item.id} title={item.name} />}
                onPress={() =>
                  router.push({ pathname: '/themes/[themeId]', params: { themeId: item.id } })
                }
              />
            </View>
          )}
          columnWrapperStyle={styles.resultRow}
          bounces={false}
          keyboardShouldPersistTaps="handled"
          showsVerticalScrollIndicator={false}
          contentContainerStyle={styles.list}
        />
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    overflow: 'hidden',
    backgroundColor: Palette.white,
  },
  content: {
    alignSelf: 'center',
    transformOrigin: 'top',
  },
  backgroundClip: {
    position: 'absolute',
    top: 0,
    left: 0,
    right: 0,
    bottom: SEARCH_BAR_HEIGHT / 2,
    overflow: 'hidden',
    borderBottomLeftRadius: 30,
    borderBottomRightRadius: 30,
  },
  background: {
    position: 'absolute',
    top: 0,
    left: 0,
    right: 0,
    height: BACKGROUND_HEIGHT,
  },
  bubble: {
    marginTop: 17,
    marginHorizontal: Spacing.four,
  },
  // 하단 내비게이션이 겹치는 16px보다 더 띄웁니다.
  list: {
    paddingBottom: Spacing.five,
  },
  puzzle: {
    marginTop: 12,
  },
  // 마지막 줄의 아래 간격(16)에 더해 띄웁니다.
  recommendNote: {
    marginTop: Spacing.two,
    paddingHorizontal: Spacing.four,
  },
  resultHeader: {
    marginTop: 30,
    marginBottom: 14,
    marginHorizontal: Spacing.four,
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  resultTitle: {
    color: Palette.black,
    fontFamily: Fonts.medium,
    fontSize: 16,
  },
  sortButton: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: Spacing.one,
  },
  sortIcon: {
    width: 6,
    height: 3,
  },
  resultRow: {
    marginBottom: Spacing.three,
    paddingHorizontal: Spacing.four,
    gap: Spacing.two,
  },
  storageButton: {
    paddingHorizontal: Spacing.two,
    paddingVertical: Spacing.one,
    borderRadius: 99,
    borderWidth: 1,
    borderColor: Palette.grey2,
    backgroundColor: Palette.white,
  },
  storageText: {
    color: Palette.black,
    fontFamily: Fonts.medium,
    fontSize: 14,
  },
  searchArea: {
    marginTop: 13,
    marginHorizontal: Spacing.four,
  },
  searchBar: {
    height: SEARCH_BAR_HEIGHT,
    padding: Spacing.two,
    flexDirection: 'row',
    alignItems: 'center',
    gap: Spacing.two,
    borderRadius: 8,
    borderWidth: 1,
    borderColor: Palette.grey1,
    backgroundColor: Palette.white,
  },
  searchIcon: {
    width: 24,
    height: 24,
  },
  // Android 기본 안쪽 여백을 없애야 높이 24 안에서 글자가 잘리지 않습니다.
  searchInput: {
    flex: 1,
    padding: 0,
    color: Palette.black,
    fontFamily: Fonts.regular,
    fontSize: 14,
  },
  // 아래쪽 20px이 검색창에 걸칩니다.
  character: {
    position: 'absolute',
    right: Spacing.one,
    bottom: 20,
    width: 56,
    height: 85,
  },
});
