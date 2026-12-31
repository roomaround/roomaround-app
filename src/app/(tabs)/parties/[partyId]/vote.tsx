import { Image } from 'expo-image';
import { router, useLocalSearchParams } from 'expo-router';
import { Pressable, ScrollView, StyleSheet, Text, View } from 'react-native';

import { PROFILES } from '@/components/common/ProfileStack';
import PartyButton from '@/components/common/PartyButton';
import PartyScreen from '@/components/party/PartyScreen';
import { Fonts, Palette, Spacing } from '@/constants/theme';

// TODO: 파티 API를 연결하면 일정과 선호 정보를 받습니다.
const SCHEDULE = ['06월', '29일', '11시'];
const PREFERRED_THEMES = ['공포', '스릴러', '판타지'];
const PREFERRED_DIFFICULTY = '어려움';

export default function PartyVoteScreen() {
  const { partyId } = useLocalSearchParams<{ partyId: string }>();

  return (
    <PartyScreen partyId={partyId}>
      <Text maxFontSizeMultiplier={1} accessibilityRole="header" style={styles.sectionTitle}>파티원</Text>
      <ScrollView
        horizontal
        showsHorizontalScrollIndicator={false}
        style={styles.members}
        contentContainerStyle={styles.memberList}>
        {PROFILES.map((source, index) => (
          <Image key={index} source={source} contentFit="contain" style={styles.profile} />
        ))}
        <Pressable
          accessibilityRole="button"
          accessibilityLabel="파티원 추가"
          onPress={() =>
            router.push({ pathname: '/parties/[partyId]/invite', params: { partyId } })
          }
          style={styles.addMember}>
          <Image
            source={require('@/assets/images/party/plus-m.svg')}
            style={styles.plus}
          />
        </Pressable>
      </ScrollView>

      <Text maxFontSizeMultiplier={1} accessibilityRole="header" style={[styles.sectionTitle, styles.section]}>
        탈출 일정
      </Text>
      <View style={styles.schedule}>
        {SCHEDULE.map((value) => (
          <Text maxFontSizeMultiplier={1} key={value} style={styles.scheduleText}>{value}</Text>
        ))}
      </View>

      <View style={styles.preference}>
        <Text maxFontSizeMultiplier={1} accessibilityRole="header" style={styles.sectionTitle}>선호 테마</Text>
        <View style={styles.chips}>
          {PREFERRED_THEMES.map((value) => (
            <View key={value} style={styles.chip}>
              <Text maxFontSizeMultiplier={1} style={styles.chipText}>{value}</Text>
            </View>
          ))}
        </View>
        <View style={styles.divider} />
        <Text maxFontSizeMultiplier={1} accessibilityRole="header" style={styles.sectionTitle}>선호 난이도</Text>
        <View style={styles.chips}>
          <View style={styles.chip}>
            <Text maxFontSizeMultiplier={1} style={styles.chipText}>{PREFERRED_DIFFICULTY}</Text>
          </View>
        </View>
      </View>

      <View style={styles.footer}>
        <PartyButton
          primary
          label="탈출할 방 추천받기"
          onPress={() =>
            router.push({ pathname: '/parties/[partyId]/recommendations', params: { partyId } })
          }
        />
        {/* TODO: 초대 링크 API와 클립보드를 연결합니다. */}
        <PartyButton label="파티 초대 링크 복사하기" />
      </View>
    </PartyScreen>
  );
}

const styles = StyleSheet.create({
  sectionTitle: {
    color: Palette.black,
    fontFamily: Fonts.bold,
    fontSize: 17,
  },
  section: {
    marginTop: 30,
  },
  // 옆으로 넘길 때 시트 끝까지 보이도록 본문 여백을 되돌립니다.
  members: {
    marginTop: 30,
    marginHorizontal: -Spacing.four,
  },
  memberList: {
    paddingHorizontal: Spacing.four,
    gap: Spacing.two,
  },
  profile: {
    width: 70,
    height: 70,
  },
  addMember: {
    width: 70,
    height: 70,
    justifyContent: 'center',
    alignItems: 'center',
    borderWidth: 1,
    borderColor: Palette.black,
    borderRadius: 99,
  },
  plus: {
    width: 20,
    height: 20,
  },
  schedule: {
    width: 340,
    maxWidth: '100%',
    height: 52,
    marginTop: 10,
    alignSelf: 'center',
    flexDirection: 'row',
    justifyContent: 'center',
    alignItems: 'center',
    gap: 18,
    borderWidth: 1,
    borderColor: Palette.main1,
    borderRadius: 8,
    backgroundColor: Palette.main3,
  },
  scheduleText: {
    color: Palette.main1,
    fontFamily: Fonts.bold,
    fontSize: 18,
  },
  preference: {
    marginTop: 30,
    paddingVertical: 20,
    paddingHorizontal: 18,
    borderWidth: 1,
    borderColor: Palette.grey2,
    borderRadius: 8,
  },
  chips: {
    marginTop: 8,
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 6,
  },
  chip: {
    paddingVertical: 7,
    paddingHorizontal: 10,
    borderRadius: 99,
    backgroundColor: Palette.main1,
  },
  chipText: {
    color: Palette.white,
    fontFamily: Fonts.bold,
    fontSize: 14,
  },
  divider: {
    height: 1,
    marginVertical: 20,
    backgroundColor: Palette.grey2,
  },
  footer: {
    marginTop: 30,
    gap: Spacing.two,
  },
});
