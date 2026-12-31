import { router } from 'expo-router';
import { Pressable, StyleSheet, Text, View } from 'react-native';

import Avatar from '@/components/common/Avatar';
import { Fonts, Palette, Spacing } from '@/constants/theme';
import type { Post } from '@/mocks/posts';

type PostCardProps = {
  post: Post;
};

export default function PostCard({ post }: PostCardProps) {
  const { nickname, time, title, content, category, profileId } = post;

  return (
    <Pressable
      accessibilityRole="button"
      onPress={() => router.push({ pathname: '/posts/[postId]', params: { postId: post.id } })}
      style={styles.card}>
      <View style={styles.writer}>
        <Avatar size={40} profileId={profileId} />
        <View>
          <Text style={styles.nickname}>{nickname}</Text>
          <Text style={styles.time}>{time}</Text>
        </View>
      </View>
      <Text style={styles.title}>{title}</Text>
      {/* 스포일러를 막기 위해 탈출 후기 본문은 상세에서만 보여줍니다. */}
      {category === '탈출후기' ? (
        <View style={styles.spoiler}>
          <Text style={styles.spoilerText}>
            {'모든 후기는 스포일러를 고려하여\n본문 미리보기가 제공되지 않습니다.'}
          </Text>
        </View>
      ) : (
        <Text numberOfLines={6} style={styles.content}>
          {content}
        </Text>
      )}
      <Text style={styles.category}>{category}</Text>
    </Pressable>
  );
}

const styles = StyleSheet.create({
  card: {
    paddingHorizontal: 20,
    paddingVertical: Spacing.three,
    borderWidth: 1,
    borderColor: Palette.main1,
    borderRadius: 8,
  },
  writer: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: Spacing.two,
  },
  nickname: {
    color: Palette.black,
    fontFamily: Fonts.bold,
    fontSize: 12,
  },
  time: {
    color: Palette.grey1,
    fontFamily: Fonts.regular,
    fontSize: 10,
  },
  title: {
    marginTop: Spacing.two,
    color: Palette.black,
    fontFamily: Fonts.bold,
    fontSize: 16,
  },
  content: {
    marginTop: Spacing.two,
    color: Palette.black,
    fontFamily: Fonts.regular,
    fontSize: 14,
  },
  spoiler: {
    marginTop: Spacing.two,
    paddingHorizontal: 50,
    paddingVertical: 14,
    borderRadius: 8,
    backgroundColor: Palette.grey2,
    // Figma의 Drop shadow (X 0, Y 2, Blur 4, Spread 0, 검정 15%)
    boxShadow: [
      { offsetX: 0, offsetY: 2, blurRadius: 4, spreadDistance: 0, color: Palette.blackAlpha15 },
    ],
  },
  spoilerText: {
    textAlign: 'center',
    color: Palette.black,
    fontFamily: Fonts.semiBold,
    fontSize: 14,
  },
  category: {
    marginTop: Spacing.two,
    color: Palette.grey1,
    fontFamily: Fonts.regular,
    fontSize: 14,
  },
});
