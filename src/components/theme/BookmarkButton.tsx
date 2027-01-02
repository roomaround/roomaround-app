import { Image } from 'expo-image';
import { Pressable, StyleSheet } from 'react-native';

import { toggleBookmark, useBookmarks } from '@/hooks/useBookmarks';

type BookmarkButtonProps = {
  themeId: string;
  title: string;
};

export default function BookmarkButton({ themeId, title }: BookmarkButtonProps) {
  const bookmarked = useBookmarks().includes(themeId);

  return (
    <Pressable
      accessibilityRole="button"
      accessibilityLabel={`${title} 북마크`}
      accessibilityState={{ selected: bookmarked }}
      hitSlop={10}
      onPress={() => toggleBookmark(themeId)}>
      <Image
        source={
          bookmarked
            ? require('@/assets/images/theme/bookmark-m.svg')
            : require('@/assets/images/theme/bookmark-w.svg')
        }
        style={styles.icon}
      />
    </Pressable>
  );
}

const styles = StyleSheet.create({
  icon: {
    width: 24,
    height: 24,
  },
});
