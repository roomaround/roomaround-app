import { Image } from 'expo-image';
import { router } from 'expo-router';
import { StatusBar } from 'expo-status-bar';
import { useState } from 'react';
import { Pressable, ScrollView, StyleSheet, Text, View } from 'react-native';

import HeaderButton from '@/components/common/HeaderButton';
import TabHeader from '@/components/common/TabHeader';
import UnderlineTabs from '@/components/common/UnderlineTabs';
import EscapeType from '@/components/my/EscapeType';
import PlayRecords from '@/components/my/PlayRecords';
import ProfileSummary from '@/components/my/ProfileSummary';
import { Fonts, Palette, Spacing } from '@/constants/theme';
import { useDesignScale } from '@/hooks/useDesignScale';

// background.svg(393x1616)를 시안 폭에 그렸을 때의 높이
const BACKGROUND_HEIGHT = 1616;
const TABS = ['내 탈출 타입', '내 기록'] as const;

export default function MyScreen() {
  // 홈 화면처럼 시안 폭으로 배치한 내용을 기기 폭에 맞춰 확대·축소합니다.
  const scale = useDesignScale();
  // 하단 내비게이션이 겹치는 만큼에 여백을 더합니다.
  const bottomPadding = Spacing.three / scale + 25;
  const [tab, setTab] = useState<(typeof TABS)[number]>('내 탈출 타입');

  return (
    <View style={styles.container}>
      <StatusBar style="dark" />
      <Image
        source={require('@/assets/images/common/background.svg')}
        style={[styles.background, { height: BACKGROUND_HEIGHT * scale }]}
      />
      {/* 축소·확대한 뒤에도 화면 끝까지 닿도록 폭과 높이를 배율만큼 거꾸로 줍니다. */}
      <View
        style={[
          styles.content,
          { width: `${100 / scale}%`, height: `${100 / scale}%`, transform: [{ scale }] },
        ]}>
        <ScrollView
          bounces={false}
          showsVerticalScrollIndicator={false}
          contentContainerStyle={styles.scroll}>
          <TabHeader
            title="마이페이지"
            description="내 탈출 정보를 한눈에 모아보세요."
            icon={require('@/assets/images/my/compass.svg')}
            iconStyle={styles.icon}
            action={
              <View style={styles.setting}>
                <HeaderButton
                  label="설정"
                  icon={require('@/assets/images/my/setting.svg')}
                  iconStyle={styles.settingIcon}
                  onPress={() => router.push('/settings')}
                />
              </View>
            }
          />
          <View style={[styles.sheet, { paddingBottom: bottomPadding }]}>
            <Image source={require('@/assets/images/my/character-note.svg')} style={styles.character} />

            <ProfileSummary />

            <Pressable
              accessibilityRole="button"
              onPress={() => router.push('/records/new')}
              style={styles.record}>
              <Image source={require('@/assets/images/my/character-book.svg')} style={styles.book} />
              <Text maxFontSizeMultiplier={1} style={styles.recordText}>
                {'내 플레이 기록\n추가하기'}
              </Text>
              <View style={styles.arrowPill}>
                <Image source={require('@/assets/images/my/arrow-left.svg')} style={styles.arrow} />
              </View>
            </Pressable>

            <View style={styles.tabs}>
              <UnderlineTabs tabs={TABS} selected={tab} onSelect={setTab} />
            </View>
            <View style={styles.tabContent}>
              {tab === '내 탈출 타입' ? <EscapeType /> : <PlayRecords />}
            </View>
          </View>
        </ScrollView>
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
  icon: {
    width: 35,
    height: 40,
    // 커진 높이가 제목 줄을 밀지 않게 위아래를 당깁니다.
    marginVertical: -6,
  },
  // 홈처럼 화면 오른쪽 끝에 붙입니다.
  setting: {
    marginRight: -Spacing.four,
  },
  settingIcon: {
    width: 24,
    height: 24,
  },
  // 흰색 영역의 윗변에 올려놓습니다. 높이(87)만큼 위로 올립니다.
  character: {
    position: 'absolute',
    top: -87,
    right: Spacing.six,
    width: 57,
    height: 87,
  },
  scroll: {
    flexGrow: 1,
  },
  sheet: {
    flexGrow: 1,
    marginTop: 34,
    paddingHorizontal: Spacing.four,
    paddingTop: 25,
    borderTopLeftRadius: 16,
    borderTopRightRadius: 16,
    backgroundColor: Palette.white,
  },
  record: {
    marginTop: Spacing.three,
    height: 92,
    flexDirection: 'row',
    alignItems: 'center',
    borderRadius: 8,
    backgroundColor: Palette.main1,
  },
  book: {
    width: 63,
    height: 80,
    marginLeft: Spacing.five,
    alignSelf: 'flex-end',
  },
  recordText: {
    marginLeft: 'auto',
    marginRight: Spacing.four,
    color: Palette.white,
    fontFamily: Fonts.semiBold,
    fontSize: 18,
    letterSpacing: -0.45,
    textAlign: 'right',
  },
  // 원을 카드 밖까지 그대로 그립니다. 밖은 흰색이라 잘린 모양으로 보이고, 끝에 주황색 실선이 남지 않습니다.
  arrowPill: {
    marginRight: -26,
    paddingVertical: 28,
    paddingLeft: 6,
    paddingRight: 49,
    borderRadius: 41.5,
    backgroundColor: Palette.white,
  },
  // 두 탭의 안쪽 여백(55)이 흰색 영역의 양옆 여백보다 넓게 필요합니다.
  tabs: {
    marginTop: Spacing.three,
    marginHorizontal: -Spacing.four,
  },
  tabContent: {
    marginTop: Spacing.three,
  },
  arrow: {
    width: 28,
    height: 28,
  },
});
