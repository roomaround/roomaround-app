import { Image } from 'expo-image';
import { router, useLocalSearchParams } from 'expo-router';
import { StyleSheet, Text, View } from 'react-native';

import ThemeMeta from '@/components/common/ThemeMeta';
import PartyButton from '@/components/common/PartyButton';
import PartyScreen from '@/components/party/PartyScreen';
import { Fonts, Palette, Spacing } from '@/constants/theme';
import { MOCK_PARTIES } from '@/mocks/parties';
import { MOCK_THEMES } from '@/mocks/themes';

// TODO: 투표 결과와 예약 API를 연결하면 바꿉니다.
const DECIDED_THEME = MOCK_THEMES[0];
const DECIDED_DATE = '12월 23일 (토)';
const DECIDED_PLACE = '강남 13:00~';

export default function PartyDecisionScreen() {
  const { partyId } = useLocalSearchParams<{ partyId: string }>();
  // 파티가 없으면 PartyScreen이 내 파티로 돌려보냅니다.
  const party = MOCK_PARTIES.find((item) => String(item.id) === partyId);

  return (
    <PartyScreen
      partyId={partyId}
      hideAlarm
      top={
        <View style={styles.row}>
          <Image
            source={require('@/assets/images/common/character-decision.svg')}
            style={styles.character}
          />
          <View style={styles.bubbleArea}>
            <View style={styles.tail} />
            <View style={styles.bubble}>
              <Text maxFontSizeMultiplier={1} style={styles.message}>
                {`${party?.name}의\n다음 탈출이 결정되었어요!`}
              </Text>
            </View>
          </View>
        </View>
      }>
      <Text maxFontSizeMultiplier={1} style={styles.schedule}>
        <Text maxFontSizeMultiplier={1} style={styles.date}>{DECIDED_DATE}</Text> {DECIDED_PLACE}
      </Text>

      <View style={styles.theme}>
        <Image source={DECIDED_THEME.image} style={styles.poster} />
        <View style={styles.info}>
          <Text maxFontSizeMultiplier={1} style={styles.themeTitle}>{DECIDED_THEME.title}</Text>
          <ThemeMeta
            minutes={DECIDED_THEME.minutes}
            people={DECIDED_THEME.people}
            difficulty={DECIDED_THEME.difficulty}
            category={DECIDED_THEME.category}
          />
        </View>
      </View>

      <View style={styles.booking}>
        {/* TODO: 예약 링크를 받으면 외부 링크도 함께 엽니다. */}
        <PartyButton
          verticalPadding={11}
          label="예약 링크 바로가기"
          onPress={() =>
            router.push({ pathname: '/parties/[partyId]/booking', params: { partyId } })
          }
        />
      </View>
      <Text maxFontSizeMultiplier={1} style={styles.bookingNotice}>
        방방곳곳은 예약 대행 서비스가 아니에요. 예약은 반드시 직접 진행해 주세요!
      </Text>

      <View style={styles.record}>
        <View style={styles.recordText}>
          <Text maxFontSizeMultiplier={1} style={styles.recordTitle}>탈출 후에는 기록을 남겨 보세요!</Text>
          <Text maxFontSizeMultiplier={1} style={styles.recordDescription}>
            후기를 남기면 하나뿐인 방탈출 기록 프레임을 드려요
          </Text>
        </View>
        <Image
          source={require('@/assets/images/common/character-record.svg')}
          style={styles.recordCharacter}
        />
      </View>

      <View style={styles.home}>
        <PartyButton primary label="홈으로 돌아가기" onPress={() => router.navigate('/')} />
      </View>
    </PartyScreen>
  );
}

const styles = StyleSheet.create({
  row: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 7,
  },
  character: {
    width: 72,
    height: 94,
  },
  bubbleArea: {
    flex: 1,
    marginRight: Spacing.three,
    flexDirection: 'row',
    alignItems: 'center',
  },
  // 왼쪽 아래가 비어 있는 말풍선 꼬리(11x12)
  tail: {
    // 말풍선 아래쪽의 둥근 모서리 바로 위에 둡니다.
    alignSelf: 'flex-end',
    marginBottom: 16,
    width: 0,
    height: 0,
    borderTopWidth: 12,
    borderTopColor: Palette.white,
    borderLeftWidth: 11,
    borderLeftColor: 'transparent',
  },
  bubble: {
    flex: 1,
    paddingVertical: 16,
    paddingLeft: 22,
    // 폭이 조금 모자란 기기에서 글자가 한 자만 넘어가지 않게 오른쪽 여백을 줄입니다.
    paddingRight: 12,
    borderRadius: 16,
    backgroundColor: Palette.white,
  },
  message: {
    color: Palette.black,
    fontFamily: Fonts.semiBold,
    fontSize: 20,
    letterSpacing: -1,
  },
  schedule: {
    color: Palette.black,
    fontFamily: Fonts.semiBold,
    fontSize: 16,
    letterSpacing: -1,
  },
  date: {
    fontSize: 24,
  },
  theme: {
    marginTop: 19,
    flexDirection: 'row',
    alignItems: 'center',
    gap: Spacing.three,
  },
  poster: {
    width: 169,
    height: 214,
    borderTopLeftRadius: 40,
    borderTopRightRadius: 40,
    borderBottomLeftRadius: 8,
    borderBottomRightRadius: 8,
  },
  info: {
    flex: 1,
    gap: Spacing.one,
  },
  themeTitle: {
    color: Palette.black,
    fontFamily: Fonts.semiBold,
    fontSize: 16,
  },
  booking: {
    marginTop: 19,
  },
  bookingNotice: {
    marginTop: 9,
    color: Palette.textSub,
    fontFamily: Fonts.regular,
    fontSize: 12,
    letterSpacing: -0.3,
  },
  record: {
    marginTop: 26,
    paddingHorizontal: 19,
    paddingVertical: Spacing.three,
    flexDirection: 'row',
    alignItems: 'center',
    borderRadius: 8,
    backgroundColor: Palette.main2,
  },
  recordText: {
    flex: 1,
    gap: Spacing.one,
  },
  recordTitle: {
    color: Palette.textStrong,
    fontFamily: Fonts.semiBold,
    fontSize: 18,
    letterSpacing: -0.45,
  },
  recordDescription: {
    color: Palette.textSub,
    fontFamily: Fonts.regular,
    fontSize: 14,
    letterSpacing: -0.35,
  },
  recordCharacter: {
    width: 70,
    height: 86,
    // 상자 높이는 글자에 맞추고, 그림은 위로 살짝 튀어나오게 합니다.
    marginTop: -45,
    // 보이는 위치는 오른쪽으로 내밀고, 차지하는 폭은 줄여 글자 자리를 넓힙니다.
    marginRight: -Spacing.four,
    marginLeft: -Spacing.four,
  },
  home: {
    marginTop: 12,
  },
});
