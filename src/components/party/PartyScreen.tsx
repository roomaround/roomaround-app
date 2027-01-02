import { Image } from 'expo-image';
import { Redirect } from 'expo-router';
import { StatusBar } from 'expo-status-bar';
import type { ReactNode } from 'react';
import { ScrollView, StyleSheet, Text, View } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';

import AlarmButton, { ALARM_BOX_WIDTH } from '@/components/common/AlarmButton';
import BackTab from '@/components/common/BackTab';
import { DESIGN_WIDTH, Fonts, Palette, Spacing } from '@/constants/theme';
import { useDesignScale } from '@/hooks/useDesignScale';
import { MOCK_PARTIES } from '@/mocks/parties';

type PartyScreenProps = {
  partyId: string;
  // 헤더와 흰 시트 사이, 배경 위에 놓는 내용
  top?: ReactNode;
  hideAlarm?: boolean;
  children?: ReactNode;
};

// 파티 하위 화면이 함께 쓰는 배경, 파티 이름 헤더, 흰 시트
export default function PartyScreen({ partyId, top, hideAlarm, children }: PartyScreenProps) {
  const insets = useSafeAreaInsets();
  // 홈 화면처럼 시안 폭으로 배치한 내용을 기기 폭에 맞춰 확대·축소합니다.
  const scale = useDesignScale();
  const party = MOCK_PARTIES.find((item) => String(item.id) === partyId);

  if (!party) return <Redirect href="/my-party" />;

  return (
    <View style={styles.container}>
      <StatusBar style="dark" />
      <Image
        source={require('@/assets/images/common/background.png')}
        style={[styles.background, { height: 1616 * scale }]}
      />
      <View style={[styles.safeArea, { marginTop: insets.top }]}>
        {/* 축소·확대한 뒤에도 화면 밑까지 닿도록 높이를 배율만큼 거꾸로 줍니다. */}
        <View style={[styles.content, { height: `${100 / scale}%`, transform: [{ scale }] }]}>
          <View style={styles.header}>
            <BackTab />
            <View style={styles.titleArea}>
              <Text
                accessibilityRole="header"
                numberOfLines={1}
                maxFontSizeMultiplier={1}
                style={styles.title}>
                {party.name}
              </Text>
              <Text numberOfLines={1} maxFontSizeMultiplier={1} style={styles.description}>
                {party.description}
              </Text>
            </View>
            {/* 알림이 없어도 제목이 같은 자리에 오도록 폭은 남깁니다. */}
            {hideAlarm ? <View style={styles.alarmSpace} /> : <AlarmButton />}
          </View>

          {top && <View style={styles.top}>{top}</View>}

          <View style={[styles.sheet, !!top && styles.sheetBelowTop]}>
            <ScrollView
              showsVerticalScrollIndicator={false}
              // 하단 내비게이션이 화면에 16px 겹치므로 그만큼 더 띄웁니다.
              contentContainerStyle={[
                styles.body,
                !!top && styles.bodyBelowTop,
                { paddingBottom: 28 + Spacing.three / scale },
              ]}>
              {children}
            </ScrollView>
          </View>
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
  background: {
    position: 'absolute',
    top: 0,
    left: 0,
    right: 0,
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
    flexDirection: 'row',
    alignItems: 'center',
  },
  alarmSpace: {
    width: ALARM_BOX_WIDTH,
  },
  titleArea: {
    flex: 1,
    alignItems: 'center',
    paddingHorizontal: Spacing.two,
  },
  title: {
    color: Palette.black,
    fontFamily: Fonts.gangwon,
    fontSize: 24,
    letterSpacing: -1,
  },
  description: {
    color: Palette.black,
    fontFamily: Fonts.medium,
    fontSize: 13,
    letterSpacing: -1,
  },
  top: {
    marginTop: 17,
    paddingHorizontal: Spacing.four,
  },
  sheet: {
    flex: 1,
    marginTop: 16,
    overflow: 'hidden',
    borderTopLeftRadius: 16,
    borderTopRightRadius: 16,
    backgroundColor: Palette.white,
  },
  sheetBelowTop: {
    marginTop: 21,
  },
  body: {
    paddingHorizontal: Spacing.four,
    paddingVertical: 28,
  },
  bodyBelowTop: {
    paddingTop: 25,
  },
});
