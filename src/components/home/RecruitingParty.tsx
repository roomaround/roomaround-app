import { Image } from 'expo-image';
import { Pressable, StyleSheet, Text, View } from 'react-native';

import MoreButton from '@/components/common/MoreButton';
import { Fonts, Palette, Spacing } from '@/constants/theme';

export default function RecruitingParty() {
  // TODO: 동행 모집 API를 연결하면 아래 고정 문구를 바꿉니다.
  return (
    <View style={styles.section}>
      <View style={styles.header}>
        <Text accessibilityRole="header" style={styles.sectionTitle}>
          동행 모집 중인 파티
        </Text>
        <MoreButton />
      </View>

      <View style={styles.card}>
        <View style={styles.writer}>
          <Image
            source={require('@/assets/images/login/profile3.png')}
            contentFit="contain"
            style={styles.profile}
          />
          <View style={styles.writerTexts}>
            <Text style={styles.nickname}>탈출조아</Text>
            <Text style={styles.date}>2026 . 12 . 25</Text>
          </View>
          <View style={styles.badge}>
            <Text style={styles.badgeText}>25방</Text>
          </View>
        </View>
        <Text style={styles.title}>이번 주 주말에 방탈출 하실 분 구합니다!</Text>
        <View style={styles.divider} />
        <Text style={styles.body}>
          {'현재 3명 모였고, 1분만 더 구해요!\n공포 테마, 난이도 중상'}
        </Text>
      </View>

      {/* TODO: 참여 신청 API를 연결합니다. */}
      <Pressable accessibilityRole="button" style={styles.button}>
        <Text style={styles.buttonText}>참여 신청하기</Text>
      </Pressable>
    </View>
  );
}

const styles = StyleSheet.create({
  section: {
    marginTop: 20,
    paddingTop: 27,
    // 하단 내비게이션이 16px 겹치므로 그만큼 더 띄웁니다.
    paddingBottom: Spacing.four,
    paddingHorizontal: Spacing.four,
    borderTopLeftRadius: 30,
    borderTopRightRadius: 30,
    backgroundColor: Palette.white,
  },
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  sectionTitle: {
    color: Palette.black,
    fontFamily: Fonts.gangwon,
    fontSize: 24,
  },
  card: {
    minHeight: 140,
    marginTop: Spacing.three,
    paddingVertical: 12,
    paddingHorizontal: 19,
    borderWidth: 1,
    borderColor: Palette.grey2,
    borderRadius: 8,
  },
  writer: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  profile: {
    width: 45,
    height: 41,
  },
  writerTexts: {
    flex: 1,
    marginLeft: 12,
  },
  nickname: {
    color: Palette.black,
    fontFamily: Fonts.semiBold,
    fontSize: 16,
    letterSpacing: -1,
  },
  date: {
    color: Palette.black,
    fontFamily: Fonts.regular,
    fontSize: 13,
    letterSpacing: -1,
  },
  // 닉네임 줄의 맨 오른쪽. 글자가 40보다 넓어 최소 너비로 둡니다.
  badge: {
    alignSelf: 'flex-start',
    minWidth: 40,
    minHeight: 20,
    paddingHorizontal: Spacing.one,
    justifyContent: 'center',
    alignItems: 'center',
    borderRadius: 99,
    backgroundColor: Palette.peach,
  },
  badgeText: {
    color: Palette.main1,
    fontFamily: Fonts.semiBold,
    fontSize: 14,
    letterSpacing: -1,
  },
  title: {
    marginTop: 10,
    color: Palette.black,
    fontFamily: Fonts.bold,
    fontSize: 16,
    letterSpacing: -1,
  },
  divider: {
    height: 1,
    marginVertical: Spacing.two,
    backgroundColor: Palette.grey2,
  },
  body: {
    color: Palette.black,
    fontFamily: Fonts.regular,
    fontSize: 14,
    letterSpacing: -1,
  },
  button: {
    marginTop: 9,
    paddingVertical: 12,
    alignItems: 'center',
    borderWidth: 1,
    borderColor: Palette.main1,
    borderRadius: 8,
  },
  buttonText: {
    color: Palette.main1,
    fontFamily: Fonts.semiBold,
    fontSize: 18,
    letterSpacing: -0.45,
  },
});
