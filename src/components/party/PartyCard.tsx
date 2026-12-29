import { Image } from 'expo-image';
import { router } from 'expo-router';
import { Pressable, StyleSheet, Text, View } from 'react-native';

import CharacterBubble from '@/components/common/CharacterBubble';
import DdayBadge from '@/components/common/DdayBadge';
import ProfileStack from '@/components/common/ProfileStack';
import ProgressBar from '@/components/common/ProgressBar';
import { Fonts, Palette, Spacing } from '@/constants/theme';
import type { Party } from '@/mocks/parties';

type PartyCardProps = {
  party: Party;
  liked: boolean;
  onToggleLike: () => void;
};

export default function PartyCard({ party, liked, onToggleLike }: PartyCardProps) {
  const { vote } = party;
  const voteLabel = vote && `${vote.total}명 중 ${vote.done}명 투표 완료`;

  return (
    <View>
      <View style={styles.card}>
        <View style={styles.nameRow}>
          <Text maxFontSizeMultiplier={1} numberOfLines={1} style={styles.name}>
            {party.name}
          </Text>
          <Pressable
            accessibilityRole="button"
            accessibilityLabel={`${party.name} 좋아요`}
            accessibilityState={{ selected: liked }}
            hitSlop={14}
            onPress={onToggleLike}>
            <Image
              source={
                liked
                  ? require('@/assets/images/party/heart-r.svg')
                  : require('@/assets/images/party/heart-w.svg')
              }
              contentFit="contain"
              style={styles.heart}
            />
          </Pressable>
        </View>
        <Text maxFontSizeMultiplier={1} style={styles.description}>{party.description}</Text>
        <View style={styles.memberRow}>
          <ProfileStack size={28} height={27} />
          {/* TODO: 파티 정보 수정 화면을 만들면 연결합니다. */}
          <Pressable accessibilityRole="button" hitSlop={Spacing.three} style={styles.editButton}>
            <Image source={require('@/assets/images/home/edit.svg')} style={styles.editIcon} />
            <Text maxFontSizeMultiplier={1} style={styles.editText}>파티 정보 수정</Text>
          </Pressable>
        </View>
        <Text maxFontSizeMultiplier={1} style={styles.status}>{party.status}</Text>
        {vote && voteLabel && (
          <>
            <View style={styles.voteRow}>
              <Text maxFontSizeMultiplier={1} style={styles.voteStatus}>{voteLabel}</Text>
              <DdayBadge label={vote.dday} />
            </View>
            <View style={styles.progress}>
              <ProgressBar ratio={vote.done / vote.total} label={voteLabel} />
            </View>
          </>
        )}
      </View>
      <View style={styles.bubble}>
        <CharacterBubble alert message={party.notice} />
      </View>
      <View style={styles.buttonRow}>
        {/* TODO: 채팅은 API 범위에서 빠져 있어 연결하지 않았습니다. */}
        <Pressable accessibilityRole="button" style={styles.button}>
          <Text maxFontSizeMultiplier={1} style={styles.buttonText}>채팅하기</Text>
        </Pressable>
        <Pressable
          accessibilityRole="button"
          onPress={() =>
            router.push({ pathname: '/parties/[partyId]/vote', params: { partyId: party.id } })
          }
          style={[styles.button, styles.voteButton]}>
          <Text maxFontSizeMultiplier={1} style={[styles.buttonText, styles.voteButtonText]}>
            투표하기
          </Text>
        </Pressable>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  card: {
    paddingHorizontal: 25,
    paddingVertical: 20,
    borderTopLeftRadius: 60,
    borderTopRightRadius: 60,
    borderBottomLeftRadius: 16,
    borderBottomRightRadius: 16,
    backgroundColor: Palette.white,
  },
  nameRow: {
    marginTop: 8,
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    gap: Spacing.two,
  },
  name: {
    flexShrink: 1,
    color: Palette.black,
    fontFamily: Fonts.bold,
    fontSize: 24,
  },
  heart: {
    width: 19,
    height: 17,
  },
  description: {
    marginTop: 4,
    color: Palette.black,
    fontFamily: Fonts.medium,
    fontSize: 14,
    letterSpacing: -1,
  },
  memberRow: {
    marginTop: 6,
    flexDirection: 'row',
    alignItems: 'center',
  },
  editButton: {
    marginLeft: 7,
    flexDirection: 'row',
    alignItems: 'center',
    gap: 4,
  },
  editIcon: {
    width: 16,
    height: 16,
  },
  editText: {
    color: Palette.black,
    fontFamily: Fonts.regular,
    fontSize: 14,
    letterSpacing: -1,
  },
  status: {
    marginTop: 13,
    color: Palette.black,
    fontFamily: Fonts.bold,
    fontSize: 20,
    letterSpacing: -0.5,
  },
  voteRow: {
    marginTop: 7,
    flexDirection: 'row',
    alignItems: 'center',
    gap: Spacing.two,
  },
  voteStatus: {
    flexShrink: 1,
    color: Palette.black,
    fontFamily: Fonts.regular,
    fontSize: 16,
    letterSpacing: -0.4,
  },
  progress: {
    marginTop: 7,
  },
  bubble: {
    marginTop: 8,
  },
  buttonRow: {
    marginTop: 8,
    flexDirection: 'row',
    gap: 9,
  },
  // 두 버튼이 카드 폭을 똑같이 나눕니다.
  button: {
    flex: 1,
    alignItems: 'center',
    backgroundColor: Palette.white,
    paddingVertical: 11,
    borderWidth: 1,
    borderColor: Palette.main1,
    borderRadius: 8,
  },
  buttonText: {
    color: Palette.main1,
    fontFamily: Fonts.semiBold,
    fontSize: 17,
  },
  voteButton: {
    backgroundColor: Palette.main1,
  },
  voteButtonText: {
    color: Palette.white,
  },
});
