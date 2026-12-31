import { Image } from 'expo-image';
import { router, useLocalSearchParams } from 'expo-router';
import { useState } from 'react';
import { Pressable, StyleSheet, Text, View } from 'react-native';

import { PROFILES } from '@/components/common/ProfileStack';
import PartyButton from '@/components/common/PartyButton';
import PartyScreen from '@/components/party/PartyScreen';
import ThemeVoteList from '@/components/party/ThemeVoteList';
import { Fonts, Palette, Spacing } from '@/constants/theme';

// TODO: 투표 API를 연결하면 아직 투표 중인 파티원을 받습니다. 지금은 profile4입니다.
const VOTING_INDEX = 3;

export default function PartyRecommendationsScreen() {
  const { partyId } = useLocalSearchParams<{ partyId: string }>();

  // 탭 화면은 계속 남아 있으므로, 선택한 파티를 함께 기억해 다른 파티에는 적용하지 않습니다.
  const [vote, setVote] = useState<{ partyId: string; themeId: number }>();
  const selectedId = vote?.partyId === partyId ? vote.themeId : null;

  return (
    <PartyScreen partyId={partyId}>
      <View style={styles.sectionHeader}>
        <Text maxFontSizeMultiplier={1} accessibilityRole="header" style={styles.sectionTitle}>투표한 파티원</Text>
        {/* TODO: 이동할 화면이 정해지면 연결합니다. */}
        <Pressable accessibilityRole="button" hitSlop={Spacing.three}>
          <Text maxFontSizeMultiplier={1} style={styles.viewAll}>전체보기</Text>
        </Pressable>
      </View>
      <View style={styles.members}>
        {PROFILES.map((source, index) => (
          <View key={index} style={styles.member}>
            <Image source={source} contentFit="contain" style={styles.profile} />
            {index === VOTING_INDEX && (
              <View style={styles.chip}>
                <Text maxFontSizeMultiplier={1} style={styles.chipText}>투표중</Text>
              </View>
            )}
          </View>
        ))}
      </View>

      <View style={[styles.sectionHeader, styles.themeHeader]}>
        <Text maxFontSizeMultiplier={1} accessibilityRole="header" style={styles.sectionTitle}>
          방방곳곳이 추천하는 테마 TOP 3
        </Text>
        {/* TODO: 이동할 화면이 정해지면 연결합니다. */}
        <Pressable accessibilityRole="button" hitSlop={Spacing.three}>
          <Text maxFontSizeMultiplier={1} style={styles.viewAll}>전체보기</Text>
        </Pressable>
      </View>
      <View style={styles.themes}>
        <ThemeVoteList
          selectedId={selectedId}
          onSelect={(themeId) => setVote({ partyId, themeId })}
        />
      </View>

      <Text maxFontSizeMultiplier={1} style={styles.voteNotice}>투표가 시작되면 팀원들에게 알림이 발송돼요!</Text>
      <View style={styles.footer}>
        {/* TODO: 투표 시작 API를 연결합니다. */}
        <PartyButton
          primary
          label="탈출할 방 투표하기"
          disabled={selectedId === null}
          onPress={() =>
            router.push({ pathname: '/parties/[partyId]/decision', params: { partyId } })
          }
        />
        {/* TODO: 추천 테마 API를 연결하면 다시 받아옵니다. */}
        <PartyButton label="다시 추천받기" />
      </View>
    </PartyScreen>
  );
}

const styles = StyleSheet.create({
  sectionHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    gap: Spacing.two,
  },
  sectionTitle: {
    flexShrink: 1,
    color: Palette.black,
    fontFamily: Fonts.semiBold,
    fontSize: 20,
  },
  viewAll: {
    color: Palette.grey3,
    fontFamily: Fonts.regular,
    fontSize: 14,
  },
  members: {
    marginTop: 16,
    flexDirection: 'row',
    gap: Spacing.two,
  },
  member: {
    alignItems: 'center',
  },
  profile: {
    width: 70,
    height: 70,
  },
  // 프로필 아래쪽에 걸치게 올립니다.
  chip: {
    marginTop: -14,
    paddingHorizontal: 12,
    paddingVertical: 5,
    borderRadius: 99,
    backgroundColor: Palette.main1,
  },
  chipText: {
    color: Palette.white,
    fontFamily: Fonts.medium,
    fontSize: 14,
  },
  themeHeader: {
    marginTop: 23,
  },
  themes: {
    marginTop: 24,
  },
  voteNotice: {
    marginTop: 24,
    textAlign: 'center',
    color: Palette.grey1,
    fontFamily: Fonts.regular,
    fontSize: 14,
  },
  footer: {
    marginTop: 11,
    gap: Spacing.two,
  },
});
