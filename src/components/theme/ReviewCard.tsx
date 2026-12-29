import { Image } from 'expo-image';
import { useState } from 'react';
import { Pressable, StyleSheet, Text, View } from 'react-native';

import { Fonts, Palette, Spacing } from '@/constants/theme';
import type { Review } from '@/mocks/reviews';

const LEVELS = [1, 2, 3, 4, 5];
const MAX_CONTENT_LINES = 3;

type ReviewCardProps = {
  review: Review;
};

export default function ReviewCard({ review }: ReviewCardProps) {
  const [expanded, setExpanded] = useState(false);
  const [overflowing, setOverflowing] = useState(false);
  const { nickname, time, rating, title, content } = review;

  return (
    <View>
      <View style={styles.writer}>
        <View style={styles.avatar}>
          <Image
            source={require('@/assets/images/theme/character-wink.svg')}
            style={styles.avatarImage}
          />
        </View>
        <View>
          <Text style={styles.nickname}>{nickname}</Text>
          <Text style={styles.time}>{time}</Text>
        </View>
      </View>
      <View accessible accessibilityLabel={`별점 5점 중 ${rating}점`} style={styles.rating}>
        {LEVELS.map((level) => (
          <Image
            key={level}
            source={
              level <= rating
                ? require('@/assets/images/login/star-y.svg')
                : require('@/assets/images/login/star-g.svg')
            }
            style={styles.ratingStar}
          />
        ))}
      </View>
      <Text style={styles.title}>{title}</Text>
      <View>
        {/* 줄 수를 제한하지 않은 글을 안 보이게 그려, 3줄을 넘는지 잽니다. */}
        <Text
          aria-hidden
          onTextLayout={(event) =>
            setOverflowing(event.nativeEvent.lines.length > MAX_CONTENT_LINES)
          }
          style={[styles.content, styles.measure]}>
          {content}
        </Text>
        <Text numberOfLines={expanded ? undefined : MAX_CONTENT_LINES} style={styles.content}>
          {content}
        </Text>
      </View>
      {overflowing && !expanded && (
        <Pressable
          accessibilityRole="button"
          hitSlop={Spacing.three}
          onPress={() => setExpanded(true)}
          style={styles.expand}>
          <Text style={styles.expandText}>더보기</Text>
        </Pressable>
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  writer: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: Spacing.two,
  },
  avatar: {
    width: 46,
    height: 46,
    borderRadius: 23,
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: Palette.white,
    boxShadow: [
      { offsetX: 0, offsetY: 2, blurRadius: 4, spreadDistance: 0, color: Palette.blackAlpha15 },
    ],
  },
  avatarImage: {
    width: 30,
    height: 30,
  },
  nickname: {
    color: Palette.black,
    fontFamily: Fonts.bold,
    fontSize: 15,
  },
  time: {
    color: Palette.grey1,
    fontFamily: Fonts.regular,
    fontSize: 13,
  },
  rating: {
    marginTop: Spacing.two,
    flexDirection: 'row',
  },
  ratingStar: {
    width: 15,
    height: 15,
  },
  title: {
    marginTop: Spacing.two,
    color: Palette.black,
    fontFamily: Fonts.semiBold,
    fontSize: 16,
  },
  content: {
    marginTop: Spacing.one,
    color: Palette.grey1,
    fontFamily: Fonts.regular,
    fontSize: 14,
  },
  measure: {
    position: 'absolute',
    left: 0,
    right: 0,
    opacity: 0,
  },
  expand: {
    alignSelf: 'flex-start',
    marginTop: Spacing.one,
  },
  expandText: {
    color: Palette.black,
    fontFamily: Fonts.regular,
    fontSize: 14,
    textDecorationLine: 'underline',
  },
});
