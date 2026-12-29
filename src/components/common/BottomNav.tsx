import { Image } from 'expo-image';
import type { BottomTabBarProps } from 'expo-router/js-tabs';
import { Pressable, StyleSheet, Text, View } from 'react-native';

import { Fonts, Palette, Spacing } from '@/constants/theme';

// name은 (tabs) 폴더의 라우트 파일 이름과 같아야 합니다.
const TABS = [
  {
    name: 'index',
    label: '홈',
    icon: require('@/assets/images/common/nav-home-b.svg'),
    activeIcon: require('@/assets/images/common/nav-home-m.svg'),
  },
  {
    name: 'explore',
    label: '탐색',
    icon: require('@/assets/images/common/nav-search-b.svg'),
    activeIcon: require('@/assets/images/common/nav-search-m.svg'),
  },
  {
    name: 'my-party',
    label: '내 파티',
    icon: require('@/assets/images/common/nav-door-b.svg'),
    activeIcon: require('@/assets/images/common/nav-door-m.svg'),
  },
  {
    name: 'community',
    label: '커뮤니티',
    icon: require('@/assets/images/common/nav-people-b.svg'),
    activeIcon: require('@/assets/images/common/nav-people-m.svg'),
  },
  {
    name: 'my',
    label: '마이',
    icon: require('@/assets/images/common/nav-mypage-b.svg'),
    activeIcon: require('@/assets/images/common/nav-mypage-m.svg'),
  },
];

export default function BottomNav({ state, emitter, navigateToTab, insets }: BottomTabBarProps) {
  return (
    <View style={[styles.bar, { paddingBottom: insets.bottom + Spacing.two }]}>
      {TABS.map((tab) => {
        const index = state.routes.findIndex((route) => route.name === tab.name);
        const route = state.routes[index];
        const focused = state.index === index;
        // 테마 상세를 보는 동안에는 탐색 탭을, 파티 하위 화면에서는 내 파티 탭을 선택된 것으로 표시합니다.
        const currentName = state.routes[state.index].name;
        const selected =
          focused ||
          (tab.name === 'explore' && currentName.startsWith('themes/')) ||
          (tab.name === 'my-party' && currentName.startsWith('parties/'));

        const handlePress = () => {
          const event = emitter.emit({
            type: 'tabPress',
            target: route.key,
            canPreventDefault: true,
          });
          if (!focused && !event.defaultPrevented) navigateToTab(route.key);
        };

        return (
          <Pressable
            key={tab.name}
            accessibilityRole="tab"
            accessibilityState={{ selected }}
            onPress={handlePress}
            style={styles.tab}>
            <Image source={selected ? tab.activeIcon : tab.icon} style={styles.icon} />
            <Text numberOfLines={1} maxFontSizeMultiplier={1} style={styles.label}>{tab.label}</Text>
          </Pressable>
        );
      })}
    </View>
  );
}

const styles = StyleSheet.create({
  bar: {
    // 둥근 모서리 뒤로 화면이 보이도록 화면 위에 살짝 겹칩니다.
    marginTop: -Spacing.three,
    paddingTop: Spacing.three,
    flexDirection: 'row',
    borderTopLeftRadius: 16,
    borderTopRightRadius: 16,
    backgroundColor: Palette.white,
    // Figma의 Drop shadow (X 0, Y 0, Blur 10, Spread 0, 검정 18%)
    boxShadow: [
      { offsetX: 0, offsetY: 0, blurRadius: 10, spreadDistance: 0, color: Palette.blackAlpha18 },
    ],
  },
  tab: {
    flex: 1,
    alignItems: 'center',
  },
  icon: {
    width: 23,
    height: 23,
  },
  label: {
    top: 5,
    color: Palette.black,
    fontFamily: Fonts.regular,
    fontSize: 14,
  },
});
