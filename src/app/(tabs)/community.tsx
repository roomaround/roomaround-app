import { Image } from 'expo-image';
import { router } from 'expo-router';
import { StatusBar } from 'expo-status-bar';
import { useState } from 'react';
import { FlatList, Pressable, StyleSheet, Text, View } from 'react-native';

import AlarmButton from '@/components/common/AlarmButton';
import CharacterBubble from '@/components/common/CharacterBubble';
import CreateButton from '@/components/common/CreateButton';
import TabHeader from '@/components/common/TabHeader';
import CategoryChips from '@/components/community/CategoryChips';
import PostCard from '@/components/community/PostCard';
import { Fonts, Palette, Spacing } from '@/constants/theme';
import { useDesignScale } from '@/hooks/useDesignScale';
import { useHideOnScroll } from '@/hooks/useHideOnScroll';
import { MOCK_POSTS, POST_CATEGORIES, type PostCategory } from '@/mocks/posts';

// background.svg(393x1616)를 시안 폭에 그렸을 때의 높이
const BACKGROUND_HEIGHT = 1616;
const TABS = ['커뮤니티', '내 게시글'] as const;

export default function CommunityScreen() {
  // 홈 화면처럼 시안 폭으로 배치한 내용을 기기 폭에 맞춰 확대·축소합니다.
  const scale = useDesignScale();
  const [tab, setTab] = useState<(typeof TABS)[number]>('커뮤니티');
  const [category, setCategory] = useState<PostCategory>('전체글');
  const posts = MOCK_POSTS.filter(
    (post) =>
      (tab === '커뮤니티' || post.mine) && (category === '전체글' || post.category === category),
  );

  // 하단 내비게이션이 겹치는 만큼에 여백을 더합니다.
  const listBottomPadding = Spacing.three / scale + 15;
  const createButton = useHideOnScroll(listBottomPadding);

  const header = (
    <>
      <TabHeader
        title="탈출 커뮤니티"
        description="방탈출을 함께할 동행을 구해보세요"
        icon={require('@/assets/images/community/twinkle.svg')}
        iconStyle={styles.icon}
        action={
          <View style={styles.alarm}>
            <AlarmButton />
          </View>
        }
      />
      <View style={styles.bubble}>
        <CharacterBubble
          alert
          // 한 줄에 다 들어가지 않아, 마지막 글자만 떨어지지 않게 줄을 나눕니다.
          message={'탈출 후기 작성 시\n스토리 및 장치 스포일러를 자제해주세요'}
          character={require('@/assets/images/community/character-head-cry.svg')}
        />
      </View>
      <View style={styles.sheetTop}>
        <View accessibilityRole="tablist" style={styles.tabs}>
          {TABS.map((item) => (
            <Pressable
              key={item}
              accessibilityRole="tab"
              accessibilityState={{ selected: tab === item }}
              onPress={() => setTab(item)}
              style={[styles.tab, tab === item && styles.tabSelected]}>
              <Text maxFontSizeMultiplier={1} style={styles.tabText}>{item}</Text>
            </Pressable>
          ))}
        </View>
        <View style={styles.chips}>
          <CategoryChips
            shadow
            options={POST_CATEGORIES}
            selected={category}
            onSelect={setCategory}
          />
        </View>
      </View>
    </>
  );

  // TODO: 게시글 API를 연결하면 목록과 로딩·에러 상태를 처리합니다.
  return (
    <View style={styles.container}>
      <StatusBar style="dark" />
      <Image
        source={require('@/assets/images/common/background.svg')}
        style={[styles.background, { height: BACKGROUND_HEIGHT * scale }]}
      />
      {/* 축소·확대한 뒤에도 화면 끝까지 닿도록 폭과 높이를 배율만큼 거꾸로 줍니다.
          폴더블처럼 넓은 화면에서도 제목 상자와 흰색 영역이 양 끝에 붙습니다. */}
      <View
        style={[
          styles.content,
          { width: `${100 / scale}%`, height: `${100 / scale}%`, transform: [{ scale }] },
        ]}>
        <FlatList
          data={posts}
          keyExtractor={(post) => String(post.id)}
          ListHeaderComponent={header}
          renderItem={({ item }) => (
            <View style={styles.post}>
              <PostCard post={item} />
            </View>
          )}
          // 글이 적어도 흰색 영역이 화면 밑까지 이어지게 합니다.
          ListFooterComponent={
            <View style={{ paddingBottom: listBottomPadding }}>
              {posts.length === 0 && <Text style={styles.empty}>게시글이 없어요</Text>}
            </View>
          }
          ListFooterComponentStyle={styles.sheetBottom}
          bounces={false}
          showsVerticalScrollIndicator={false}
          contentContainerStyle={styles.list}
          onScroll={createButton.handleScroll}
          scrollEventThrottle={16}
        />
        <CreateButton
          label="새 글 작성하기"
          hidden={createButton.hidden}
          onPress={() => router.push('/posts/new')}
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
  background: {
    position: 'absolute',
    top: 0,
    left: 0,
    right: 0,
  },
  // twinkle.svg는 35x25 그림을 기울여 42x35에 담고 있습니다.
  icon: {
    width: 42,
    height: 35,
    // 커진 높이가 제목 줄을 밀지 않게 위아래를 당깁니다.
    marginVertical: -3,
  },
  // 홈처럼 화면 오른쪽 끝에 붙입니다.
  alarm: {
    marginRight: -Spacing.four,
  },
  bubble: {
    marginTop: 14,
    marginHorizontal: Spacing.four,
  },
  list: {
    flexGrow: 1,
  },
  sheetTop: {
    marginTop: 11,
    paddingTop: 15,
    paddingHorizontal: Spacing.four,
    borderTopLeftRadius: 16,
    borderTopRightRadius: 16,
    backgroundColor: Palette.white,
  },
  sheetBottom: {
    flexGrow: 1,
    backgroundColor: Palette.white,
  },
  // 두 버튼의 안쪽 여백(55)이 흰색 영역의 양옆 여백보다 넓게 필요합니다.
  tabs: {
    marginHorizontal: -Spacing.four,
    flexDirection: 'row',
    justifyContent: 'center',
  },
  tab: {
    paddingHorizontal: 55,
    paddingVertical: 10,
    borderBottomWidth: 2,
    borderBottomColor: 'transparent',
  },
  tabSelected: {
    borderBottomColor: Palette.main1,
  },
  tabText: {
    color: Palette.sub3,
    fontFamily: Fonts.bold,
    fontSize: 16,
  },
  chips: {
    marginTop: 12,
  },
  post: {
    paddingTop: 12,
    paddingHorizontal: Spacing.four,
    backgroundColor: Palette.white,
  },
  empty: {
    marginTop: Spacing.five,
    textAlign: 'center',
    color: Palette.grey1,
    fontFamily: Fonts.regular,
    fontSize: 14,
  },
});
