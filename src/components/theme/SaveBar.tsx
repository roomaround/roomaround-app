import { useState } from 'react';
import { Pressable, StyleSheet, Text, View } from 'react-native';

import SavePopup from '@/components/common/SavePopup';
import { Fonts, Palette, Spacing } from '@/constants/theme';
import { toggleBookmark, useBookmarks } from '@/hooks/useBookmarks';

type SaveBarProps = {
  themeId: string;
};

// 화면 아래의 테마 담기 버튼. 제목 옆 북마크와 같은 저장 상태를 씁니다.
export default function SaveBar({ themeId }: SaveBarProps) {
  const saved = useBookmarks().includes(themeId);
  const [popupMessage, setPopupMessage] = useState<string | null>(null);

  const handleToggleSave = () => {
    toggleBookmark(themeId);
    setPopupMessage(saved ? '테마 저장이 해제되었습니다.' : '테마가 저장되었습니다.');
  };

  return (
    <View style={styles.bottomBar}>
      <Pressable
        accessibilityRole="button"
        onPress={handleToggleSave}
        style={[styles.addButton, saved && styles.savedButton]}>
        <Text style={[styles.addButtonText, saved && styles.savedButtonText]}>
          {saved ? '테마 해제' : '테마 담기'}
        </Text>
      </Pressable>
      <SavePopup message={popupMessage} onClose={() => setPopupMessage(null)} />
    </View>
  );
}

const styles = StyleSheet.create({
  bottomBar: {
    paddingTop: Spacing.two,
    // 하단 내비게이션이 16px 겹치므로 그만큼 더 띄웁니다.
    paddingBottom: Spacing.three + Spacing.two,
    paddingHorizontal: Spacing.four,
  },
  // 글자 양옆 142를 그대로 주면 화면을 넘어, 화면 여백을 뺀 폭을 채웁니다.
  addButton: {
    paddingVertical: 12,
    alignItems: 'center',
    borderRadius: 8,
    backgroundColor: Palette.main1,
  },
  savedButton: {
    backgroundColor: Palette.savedButton,
  },
  addButtonText: {
    color: Palette.white,
    fontFamily: Fonts.semiBold,
    fontSize: 18,
    // -2.5%
    letterSpacing: -0.45,
  },
  savedButtonText: {
    color: Palette.main1,
  },
});
