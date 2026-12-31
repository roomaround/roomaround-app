import { router, useLocalSearchParams } from 'expo-router';
import { StatusBar } from 'expo-status-bar';
import { FlatList, Pressable, StyleSheet, Text, View } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';

import BackHeader from '@/components/common/BackHeader';
import Avatar from '@/components/common/Avatar';
import { DESIGN_WIDTH, Fonts, Palette, Spacing } from '@/constants/theme';
import { useDesignScale } from '@/hooks/useDesignScale';
import { MOCK_COMMENTS, MOCK_POSTS } from '@/mocks/posts';

export default function PostDetailScreen() {
  const insets = useSafeAreaInsets();
  // 홈 화면처럼 시안 폭으로 배치한 내용을 기기 폭에 맞춰 확대·축소합니다.
  const scale = useDesignScale();
  const { postId } = useLocalSearchParams<{ postId: string }>();
  // TODO: 게시글 API를 연결하면 로딩·에러 상태를 처리합니다.
  const post = MOCK_POSTS.find((item) => String(item.id) === postId);
  const comments = MOCK_COMMENTS.filter((comment) => String(comment.postId) === postId);

  const postHeader = post && (
    <>
      <View style={styles.titleRow}>
        <Text accessibilityRole="header" style={styles.title}>{post.title}</Text>
        {/* TODO: 신고 API를 연결하면 신고할 대상의 ID를 넘깁니다. */}
        <Pressable
          accessibilityRole="button"
          accessibilityLabel="게시글 신고"
          hitSlop={Spacing.three}
          onPress={() => router.push('/report')}>
          <Text style={styles.report}>신고</Text>
        </Pressable>
      </View>
      <View style={styles.writer}>
        <Avatar size={40} profileId={post.profileId} />
        <View>
          <Text style={styles.nickname}>{post.nickname}</Text>
          <Text style={styles.time}>{post.time}</Text>
        </View>
      </View>
      <Text style={styles.body}>{post.content}</Text>
      <View style={styles.commentHeader}>
        <Text accessibilityRole="header" style={styles.commentTitle}>댓글</Text>
        {/* TODO: 댓글 입력 모양이 정해지면 연결합니다. */}
        <Pressable accessibilityRole="button" hitSlop={Spacing.two} style={styles.writeButton}>
          <Text maxFontSizeMultiplier={1} style={styles.writeText}>댓글 작성</Text>
        </Pressable>
      </View>
    </>
  );

  return (
    <View style={styles.container}>
      <StatusBar style="dark" />
      <View style={[styles.safeArea, { marginTop: insets.top }]}>
        {/* 축소·확대한 뒤에도 화면 밑까지 닿도록 높이를 배율만큼 거꾸로 줍니다. */}
        <View style={[styles.content, { height: `${100 / scale}%`, transform: [{ scale }] }]}>
          <View style={styles.header}>
            <BackHeader title="게시글 상세" />
          </View>

          {post ? (
            <FlatList
              data={comments}
              keyExtractor={(comment) => String(comment.id)}
              ListHeaderComponent={postHeader}
              ListEmptyComponent={<Text style={styles.empty}>아직 댓글이 없어요</Text>}
              renderItem={({ item }) => (
                <View style={styles.comment}>
                  <Avatar size={30} profileId={item.profileId} />
                  <View style={styles.commentTexts}>
                    <View style={styles.commentWriter}>
                      <Text style={styles.commentNickname}>{item.nickname}</Text>
                      <Text style={styles.commentTime}>{item.time}</Text>
                      <Pressable
                        accessibilityRole="button"
                        accessibilityLabel={`${item.nickname} 댓글 신고`}
                        hitSlop={Spacing.three}
                        onPress={() => router.push('/report')}
                        style={styles.commentReport}>
                        <Text style={styles.commentReportText}>신고</Text>
                      </Pressable>
                    </View>
                    <Text style={styles.commentBody}>{item.content}</Text>
                  </View>
                </View>
              )}
              showsVerticalScrollIndicator={false}
              contentContainerStyle={[
                styles.list,
                { paddingBottom: Spacing.four + insets.bottom / scale },
              ]}
            />
          ) : (
            <Text style={styles.empty}>게시글을 찾을 수 없어요</Text>
          )}
        </View>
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
  safeArea: {
    flex: 1,
  },
  content: {
    width: DESIGN_WIDTH,
    alignSelf: 'center',
    transformOrigin: 'top',
  },
  header: {
    marginTop: Spacing.two,
    paddingHorizontal: Spacing.four,
  },
  list: {
    paddingTop: 20,
    paddingHorizontal: Spacing.four,
  },
  titleRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: Spacing.two,
  },
  title: {
    flex: 1,
    color: Palette.black,
    fontFamily: Fonts.semiBold,
    fontSize: 20,
  },
  report: {
    color: Palette.red,
    fontFamily: Fonts.regular,
    fontSize: 10,
  },
  writer: {
    marginTop: Spacing.three,
    flexDirection: 'row',
    alignItems: 'center',
    gap: Spacing.two,
  },
  nickname: {
    color: Palette.black,
    fontFamily: Fonts.bold,
    fontSize: 16,
  },
  time: {
    color: Palette.grey1,
    fontFamily: Fonts.regular,
    fontSize: 13,
  },
  body: {
    marginTop: Spacing.three,
    color: Palette.black,
    fontFamily: Fonts.regular,
    fontSize: 14,
  },
  commentHeader: {
    marginTop: 45,
    // 첫 댓글은 25px 아래에 옵니다. 댓글마다 주는 위 여백을 뺀 값입니다.
    marginBottom: 25 - Spacing.three,
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  commentTitle: {
    color: Palette.black,
    fontFamily: Fonts.regular,
    fontSize: 20,
  },
  writeButton: {
    paddingHorizontal: 17,
    paddingVertical: 6,
    borderWidth: 1,
    borderColor: Palette.main1,
    borderRadius: 8,
  },
  writeText: {
    color: Palette.main1,
    fontFamily: Fonts.semiBold,
    fontSize: 16,
    letterSpacing: -0.4,
  },
  comment: {
    marginTop: Spacing.three,
    flexDirection: 'row',
    alignItems: 'flex-start',
    gap: 11,
  },
  commentTexts: {
    flex: 1,
  },
  commentWriter: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 11,
  },
  commentNickname: {
    flexShrink: 1,
    color: Palette.black,
    fontFamily: Fonts.bold,
    fontSize: 16,
  },
  commentTime: {
    color: Palette.grey1,
    fontFamily: Fonts.regular,
    fontSize: 12,
  },
  commentReport: {
    marginLeft: 'auto',
  },
  commentReportText: {
    color: Palette.red,
    fontFamily: Fonts.regular,
    fontSize: 12,
  },
  commentBody: {
    marginTop: Spacing.one,
    color: Palette.black,
    fontFamily: Fonts.regular,
    fontSize: 14,
  },
  empty: {
    marginTop: Spacing.five,
    textAlign: 'center',
    color: Palette.grey1,
    fontFamily: Fonts.regular,
    fontSize: 14,
  },
});
