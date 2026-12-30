import { Image } from 'expo-image';
import { router } from 'expo-router';
import { StatusBar } from 'expo-status-bar';
import { useState } from 'react';
import { FlatList, StyleSheet, View } from 'react-native';

import AlarmButton from '@/components/common/AlarmButton';
import CreateButton from '@/components/common/CreateButton';
import NoticeBar from '@/components/common/NoticeBar';
import TabHeader from '@/components/common/TabHeader';
import PartyCard from '@/components/party/PartyCard';
import { Palette, Spacing } from '@/constants/theme';
import { useDesignScale } from '@/hooks/useDesignScale';
import { useHideOnScroll } from '@/hooks/useHideOnScroll';
import { MOCK_PARTIES } from '@/mocks/parties';

// background.svg(393x1616)를 시안 폭에 그렸을 때의 높이
const BACKGROUND_HEIGHT = 1616;

export default function MyPartyScreen() {
  // 홈 화면처럼 시안 폭으로 배치한 내용을 기기 폭에 맞춰 확대·축소합니다.
  const scale = useDesignScale();
  // TODO: 파티 API를 연결하면 서버에 저장합니다.
  const [likedIds, setLikedIds] = useState<number[]>([]);
  // 좋아요한 파티를 최근에 누른 순서로 맨 위에 두고, 나머지는 원래 순서를 지킵니다.
  const parties = [
    ...likedIds.flatMap((id) => MOCK_PARTIES.filter((party) => party.id === id)),
    ...MOCK_PARTIES.filter((party) => !likedIds.includes(party.id)),
  ];
  // 하단 내비게이션이 겹치는 만큼에 여백을 더합니다.
  const listBottomPadding = Spacing.three / scale + Spacing.four;
  const createButton = useHideOnScroll(listBottomPadding);

  const handleToggleLike = (partyId: number) => {
    setLikedIds(
      likedIds.includes(partyId)
        ? likedIds.filter((id) => id !== partyId)
        : [partyId, ...likedIds],
    );
  };

  const header = (
    <>
      <TabHeader
        title="내 파티"
        description="내 친구들과 파티를 만들고 취향을 모아보세요"
        icon={require('@/assets/images/onboarding/puzzle.svg')}
        iconStyle={styles.icon}
        action={
          <View style={styles.alarm}>
            <AlarmButton />
          </View>
        }
      />
      <View style={styles.notice}>
        <NoticeBar backgroundColor={Palette.main2} />
      </View>
    </>
  );

  // TODO: 파티 API를 연결하면 목록과 로딩·에러·빈 상태를 처리합니다.
  return (
    <View style={styles.container}>
      <StatusBar style="dark" />
      <Image
        source={require('@/assets/images/common/background.svg')}
        style={[styles.background, { height: BACKGROUND_HEIGHT * scale }]}
      />
      {/* 축소·확대한 뒤에도 화면 끝까지 닿도록 폭과 높이를 배율만큼 거꾸로 줍니다.
          폴더블처럼 넓은 화면에서도 제목 상자가 왼쪽 끝에 붙습니다. */}
      <View
        style={[
          styles.content,
          { width: `${100 / scale}%`, height: `${100 / scale}%`, transform: [{ scale }] },
        ]}>
        <FlatList
          data={parties}
          keyExtractor={(party) => String(party.id)}
          ListHeaderComponent={header}
          renderItem={({ item, index }) => (
            <View style={[styles.party, index === 0 && styles.firstParty]}>
              <PartyCard
                party={item}
                liked={likedIds.includes(item.id)}
                onToggleLike={() => handleToggleLike(item.id)}
              />
            </View>
          )}
          bounces={false}
          showsVerticalScrollIndicator={false}
          onScroll={createButton.handleScroll}
          scrollEventThrottle={16}
          contentContainerStyle={{ paddingBottom: listBottomPadding }}
        />
        <CreateButton
          label="새 파티 만들기"
          hidden={createButton.hidden}
          onPress={() => router.push('/parties/new')}
        />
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
  // puzzle.svg는 144x79 그림을 기울여 165x142에 담고 있어, 그림이 56x31이 되게 전체를 키웁니다.
  icon: {
    width: 64,
    height: 55,
    // 커진 높이가 제목 줄을 밀지 않게 위아래를 당깁니다.
    marginVertical: -12,
    marginLeft: -10,
    transform: [{ rotate: '-45deg' }],
  },
  // 홈처럼 화면 오른쪽 끝에 붙입니다.
  alarm: {
    marginRight: -Spacing.four,
  },
  notice: {
    marginTop: 14,
  },
  party: {
    marginTop: 21,
    paddingHorizontal: Spacing.four,
  },
  firstParty: {
    marginTop: 14,
  },
});
