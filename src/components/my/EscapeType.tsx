import { StyleSheet, Text, View } from 'react-native';

import ProgressBar from '@/components/common/ProgressBar';
import { Fonts, Palette, Spacing } from '@/constants/theme';

// TODO: 회원 API를 연결하면 탈출 타입, 성향 수치, 선호 키워드를 받습니다. 지금은 예시 값입니다.
const TRAITS = [
  { label: '스토리', ratio: 0.9 },
  { label: '장치', ratio: 0.7 },
  { label: '활동성', ratio: 0.5 },
];
const KEYWORDS = ['#미스터리', '#판타지', '#난이도 3'];

export default function EscapeType() {
  return (
    <View>
      <Text accessibilityRole="header" style={styles.title}>나의 탈출 DNA</Text>
      <View style={styles.typeBox}>
        <Text style={styles.typeName}>스토리 몰입형 탐험가</Text>
        <Text style={styles.typeDescription}>이야기 속 주인공이 되는 경험이 좋아요!</Text>
      </View>

      {/* 위 상자의 글자 시작선에 맞춰 들여 씁니다. */}
      <View style={styles.details}>
        <View style={styles.traits}>
          {TRAITS.map(({ label, ratio }) => (
            <View key={label} style={styles.trait}>
              <Text maxFontSizeMultiplier={1} style={styles.traitLabel}>{label}</Text>
              <View style={styles.bar}>
                <ProgressBar
                  ratio={ratio}
                  label={`${label} ${Math.round(ratio * 100)}%`}
                  trackColor={Palette.sub3}
                  fillColor={Palette.yellow}
                />
              </View>
            </View>
          ))}
        </View>
        <View style={styles.divider} />

        <Text style={styles.keywordTitle}>선호 키워드</Text>
        <View style={styles.keywords}>
          {KEYWORDS.map((keyword) => (
            <Text key={keyword} style={styles.keyword}>{keyword}</Text>
          ))}
        </View>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  title: {
    color: Palette.black,
    fontFamily: Fonts.semiBold,
    fontSize: 20,
  },
  typeBox: {
    marginTop: Spacing.two,
    padding: 22,
    borderRadius: 8,
    backgroundColor: Palette.main2,
  },
  typeName: {
    color: Palette.sub3,
    fontFamily: Fonts.bold,
    fontSize: 20,
  },
  typeDescription: {
    marginTop: 6,
    color: Palette.black,
    fontFamily: Fonts.regular,
    fontSize: 14,
  },
  details: {
    paddingHorizontal: 22,
  },
  traits: {
    marginTop: Spacing.three,
    gap: 12,
  },
  trait: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 15,
  },
  // 막대의 시작선이 맞도록 가장 긴 '활동성'의 폭을 잡아 둡니다.
  traitLabel: {
    width: 40,
    color: Palette.sub3,
    fontFamily: Fonts.bold,
    fontSize: 14,
  },
  bar: {
    flex: 1,
  },
  divider: {
    marginTop: Spacing.three,
    height: 1,
    backgroundColor: Palette.yellow,
  },
  keywordTitle: {
    marginTop: 20,
    color: Palette.sub3,
    fontFamily: Fonts.bold,
    fontSize: 14,
  },
  keywords: {
    marginTop: Spacing.two,
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 19,
  },
  keyword: {
    color: Palette.sub3,
    fontFamily: Fonts.regular,
    fontSize: 14,
  },
});
