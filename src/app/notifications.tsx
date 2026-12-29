import { Image } from 'expo-image';
import { router } from 'expo-router';
import { StatusBar } from 'expo-status-bar';
import { useState } from 'react';
import { Pressable, SectionList, StyleSheet, Text, useWindowDimensions, View } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';

import InvitePopup from '@/components/party/InvitePopup';
import { Fonts, Palette, Spacing } from '@/constants/theme';
import { NOTIFICATION_SECTIONS } from '@/mocks/notifications';

// 시안의 화면 폭과 헤더 크기. 홈 화면과 같은 값입니다.
const DESIGN_WIDTH = 393;
const HEADER_HEIGHT = 53;
const HEADER_BOX_WIDTH = 67;
const ALL_ITEMS = NOTIFICATION_SECTIONS.flatMap((section) => section.data);
// 화면을 나갔다 와도 읽음 표시가 유지되게 화면 밖에 둡니다.
// TODO: 알림 API를 연결하면 서버의 읽음 상태를 씁니다.
const readIds = new Set(ALL_ITEMS.filter((item) => !item.unread).map((item) => item.id));

export default function NotificationsScreen() {
  const insets = useSafeAreaInsets();
  const { width } = useWindowDimensions();
  // 홈 화면처럼 시안 폭으로 배치한 내용을 기기 폭에 맞춰 확대·축소합니다.
  const scale = width / DESIGN_WIDTH;
  const [read, setRead] = useState(() => new Set(readIds));

  const [inviteVisible, setInviteVisible] = useState(false);
  // 다시 열 때마다 초대 내용부터 보이게 팝업을 새로 만듭니다.
  const [inviteKey, setInviteKey] = useState(0);

  const markRead = (ids: string[]) => {
    ids.forEach((id) => readIds.add(id));
    setRead(new Set(readIds));
  };

  const handlePressItem = (id: string) => {
    markRead([id]);
    // TODO: 다른 알림은 이동할 화면이 생기면 연결합니다.
    if (id === 'invite') {
      setInviteKey((key) => key + 1);
      setInviteVisible(true);
    }
  };

  return (
    <View style={styles.container}>
      <StatusBar style="dark" />
      <Image
        source={require('@/assets/images/common/background.svg')}
        style={[styles.background, { height: 1616 * scale }]}
      />
      <View style={[styles.safeArea, { marginTop: insets.top }]}>
        {/* 축소·확대한 뒤에도 화면 밑까지 닿도록 높이를 배율만큼 거꾸로 줍니다. */}
        <View style={[styles.content, { height: `${100 / scale}%`, transform: [{ scale }] }]}>
          <View style={styles.header}>
            <Pressable
              accessibilityRole="button"
              accessibilityLabel="뒤로가기"
              onPress={() => router.back()}
              style={styles.backBox}>
              <Image source={require('@/assets/images/common/back_icon.svg')} style={styles.backIcon} />
            </Pressable>
            <Text accessibilityRole="header" style={styles.title}>
              알림
            </Text>
            {/* 제목이 화면 가운데에 오도록 왼쪽 상자만큼 비웁니다. */}
            <View style={styles.headerSpacer} />
          </View>

          <View style={styles.sheet}>
            <SectionList
              sections={NOTIFICATION_SECTIONS}
              extraData={read}
              keyExtractor={(item) => item.id}
              stickySectionHeadersEnabled={false}
              showsVerticalScrollIndicator={false}
              contentContainerStyle={[
                styles.list,
                { paddingBottom: 19 + insets.bottom / scale },
              ]}
              renderSectionHeader={({ section }) => (
                <View style={styles.sectionHeader}>
                  <Text accessibilityRole="header" style={styles.sectionTitle}>
                    {section.title}
                  </Text>
                  {section === NOTIFICATION_SECTIONS[0] && (
                    <Pressable
                      accessibilityRole="button"
                      hitSlop={Spacing.three}
                      onPress={() => markRead(ALL_ITEMS.map((item) => item.id))}
                      style={styles.readAll}>
                      <Text style={styles.readAllText}>모두 읽음 처리</Text>
                    </Pressable>
                  )}
                </View>
              )}
              renderItem={({ item }) => {
                const unread = !read.has(item.id);

                return (
                  <Pressable
                    accessibilityRole="button"
                    accessibilityLabel={`${unread ? '안 읽음, ' : ''}${item.title}, ${item.body}, ${item.time}`}
                    onPress={() => handlePressItem(item.id)}
                    style={styles.item}>
                    <Image source={item.icon} contentFit="contain" style={styles.icon} />
                    <View style={styles.texts}>
                      <Text style={styles.itemTitle}>{item.title}</Text>
                      <Text lineBreakStrategyIOS="hangul-word" style={styles.itemBody}>
                        {item.body}
                      </Text>
                    </View>
                    {/* 내용이 시간과 점 아래로 넘어오지 않게 따로 자리를 둡니다. */}
                    <View style={styles.side}>
                      <Text style={styles.time}>{item.time}</Text>
                      {unread && <View style={styles.dot} />}
                    </View>
                  </Pressable>
                );
              }}
            />
          </View>
        </View>
      </View>
      <InvitePopup
        key={inviteKey}
        visible={inviteVisible}
        onClose={() => setInviteVisible(false)}
      />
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
    transformOrigin: 'top left',
  },
  header: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  backBox: {
    width: HEADER_BOX_WIDTH,
    height: HEADER_HEIGHT,
    justifyContent: 'center',
    alignItems: 'flex-end',
    paddingRight: 15,
    borderTopRightRadius: 99,
    borderBottomRightRadius: 99,
    backgroundColor: Palette.white,
  },
  backIcon: {
    width: 30,
    height: 30,
  },
  title: {
    flex: 1,
    textAlign: 'center',
    color: Palette.black,
    fontFamily: Fonts.gangwon,
    fontSize: 24,
    letterSpacing: -1,
  },
  headerSpacer: {
    width: HEADER_BOX_WIDTH,
  },
  sheet: {
    flex: 1,
    marginTop: Spacing.three,
    overflow: 'hidden',
    borderTopLeftRadius: 26,
    borderTopRightRadius: 26,
    backgroundColor: Palette.white,
  },
  list: {
    paddingHorizontal: 24,
    paddingTop: 19,
  },
  sectionHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  sectionTitle: {
    color: Palette.black,
    fontFamily: Fonts.bold,
    fontSize: 16,
    letterSpacing: -0.4,
  },
  // textDecorationLine은 간격과 두께를 바꿀 수 없어, 아래 테두리로 밑줄을 그립니다.
  readAll: {
    borderBottomWidth: 1.5,
    borderBottomColor: Palette.grey1,
  },
  readAllText: {
    color: Palette.grey1,
    fontFamily: Fonts.bold,
    fontSize: 16,
    letterSpacing: -0.4,
  },
  item: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    paddingVertical: Spacing.three+Spacing.one,
    paddingLeft: 11,
  },
  icon: {
    width: 36,
    height: 36,
  },
  texts: {
    flex: 1,
    marginLeft: 21,
    marginRight: Spacing.two,
  },
  itemTitle: {
    color: Palette.black,
    fontFamily: Fonts.semiBold,
    fontSize: 20,
    lineHeight: 24,
    letterSpacing: -0.5,
  },
  itemBody: {
    marginTop: 3,
    color: Palette.black,
    fontFamily: Fonts.regular,
    fontSize: 16,
    lineHeight: 21,
    letterSpacing: -0.4,
  },
  side: {
    alignItems: 'flex-end',
  },
  time: {
    color: Palette.grey1,
    fontFamily: Fonts.semiBold,
    fontSize: 14,
    lineHeight: 24,
    letterSpacing: -0.35,
  },
  // 내용 첫 줄의 가운데에 맞춥니다.
  dot: {
    width: 10,
    height: 10,
    marginTop: 8,
    borderRadius: 99,
    backgroundColor: Palette.main1,
  },
});
