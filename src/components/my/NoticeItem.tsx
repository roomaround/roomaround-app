import { Image } from 'expo-image';
import { useState } from 'react';
import { Pressable, StyleSheet, Text, View } from 'react-native';

import { Fonts, Palette, Spacing } from '@/constants/theme';

type NoticeItemProps = {
  title: string;
  date: string;
  content: string;
};

// 누르면 본문을 펼치고, 다시 누르면 접습니다.
export default function NoticeItem({ title, date, content }: NoticeItemProps) {
  const [expanded, setExpanded] = useState(false);
  const [overflowing, setOverflowing] = useState(false);

  return (
    <Pressable
      accessibilityRole="button"
      accessibilityState={{ expanded }}
      onPress={() => setExpanded(!expanded)}
      style={styles.item}>
      <View style={styles.titleRow}>
        <Text style={styles.title}>{title}</Text>
        <Text style={styles.date}>{date}</Text>
      </View>
      <View style={styles.contentRow}>
        <View style={styles.contentBox}>
          {/* 줄 수를 제한하지 않은 글을 안 보이게 그려, 1줄을 넘는지 잽니다. */}
          <Text
            aria-hidden
            onTextLayout={(event) => setOverflowing(event.nativeEvent.lines.length > 1)}
            style={[styles.content, styles.measure]}>
            {content}
          </Text>
          <Text numberOfLines={expanded ? undefined : 1} style={[styles.content, styles.preview]}>
            {content}
          </Text>
          {overflowing && !expanded && <Text style={styles.content}> 더보기</Text>}
        </View>
        <Image
          source={require('@/assets/images/my/arrow-down.svg')}
          style={[styles.arrow, expanded && styles.arrowUp]}
        />
      </View>
    </Pressable>
  );
}

const styles = StyleSheet.create({
  item: {
    paddingVertical: 14,
    paddingHorizontal: Spacing.three,
  },
  titleRow: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    gap: Spacing.two,
  },
  title: {
    flex: 1,
    color: Palette.black,
    fontFamily: Fonts.bold,
    fontSize: 16,
    letterSpacing: -0.4,
  },
  date: {
    color: Palette.grey1,
    fontFamily: Fonts.medium,
    fontSize: 12,
    letterSpacing: -0.3,
  },
  contentRow: {
    marginTop: 7,
    flexDirection: 'row',
    alignItems: 'center',
    gap: Spacing.two,
  },
  contentBox: {
    flex: 1,
    flexDirection: 'row',
    alignItems: 'flex-end',
  },
  content: {
    color: Palette.grey1,
    fontFamily: Fonts.regular,
    fontSize: 13,
    letterSpacing: -0.325,
  },
  preview: {
    flexShrink: 1,
  },
  measure: {
    position: 'absolute',
    left: 0,
    right: 0,
    opacity: 0,
  },
  arrow: {
    width: 9,
    height: 5,
  },
  arrowUp: {
    transform: [{ rotate: '180deg' }],
  },
});
