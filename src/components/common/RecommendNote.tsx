import { Image } from 'expo-image';
import { StyleSheet, Text, View } from 'react-native';

import { Fonts, Palette } from '@/constants/theme';

export default function RecommendNote() {
  return (
    <View style={styles.container}>
      <View style={styles.texts}>
        <Text numberOfLines={1} adjustsFontSizeToFit style={styles.title}>
          아직 못 가본 테마만 골라봤어요!
        </Text>
        <Text style={styles.description}>
          {'우리 파티가 모두 안 해본 방을\n우선으로 추천해드려요.'}
        </Text>
      </View>
      <Image source={require('@/assets/images/common/character-flag.svg')} style={styles.character} />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    width: 345,
    maxWidth: '100%',
    minHeight: 100,
    alignSelf: 'center',
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 17,
    paddingVertical: 24,
    borderRadius: 30,
    borderTopLeftRadius: 4,
    backgroundColor: Palette.recommendTint,
    // Figma의 Drop shadow (X 0, Y 2, Blur 10, Spread 0, 검정 15%)
    boxShadow: [
      { offsetX: 0, offsetY: 2, blurRadius: 10, spreadDistance: 0, color: Palette.blackAlpha15 },
    ],
  },
  texts: {
    flex: 1,
  },
  title: {
    color: Palette.black,
    fontFamily: Fonts.semiBold,
    fontSize: 16,
    letterSpacing: -0.4,
  },
  description: {
    color: Palette.black,
    fontFamily: Fonts.regular,
    fontSize: 14,
  },
  // 그림(72)이 세로 여백 안쪽(52)보다 커서, 상자가 늘어나지 않게 위아래를 당깁니다.
  character: {
    width: 60,
    height: 72,
    marginVertical: -10,
    bottom: -3,
  },
});
