import { Image, type ImageProps } from 'expo-image';
import { StyleSheet, Text, View } from 'react-native';

import { Fonts, Palette, Spacing } from '@/constants/theme';

type CharacterBubbleProps = {
  message: string;
  // 글 앞에 느낌표 아이콘을 붙입니다.
  alert?: boolean;
  // 기본 캐릭터 대신 보여줄 그림
  character?: ImageProps['source'];
};

export default function CharacterBubble({
  message,
  alert,
  character = require('@/assets/images/common/character-head.svg'),
}: CharacterBubbleProps) {
  return (
    <View style={styles.container}>
      {alert && <Image source={require('@/assets/images/party/alert.svg')} style={styles.alert} />}
      <Text maxFontSizeMultiplier={1} style={styles.message}>{message}</Text>
      <Image source={character} style={styles.character} />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    paddingHorizontal: 14,
    paddingTop: 6,
    paddingBottom: 8,
    flexDirection: 'row',
    alignItems: 'center',
    gap: Spacing.two,
    borderRadius: 99,
    backgroundColor: Palette.main2,
    // Figma의 Drop shadow (X 0, Y 2, Blur 10, Spread 0, 검정 15%)
    boxShadow: [
      { offsetX: 0, offsetY: 2, blurRadius: 10, spreadDistance: 0, color: Palette.blackAlpha15 },
    ],
  },
  alert: {
    width: 16,
    height: 16,
  },
  message: {
    flex: 1,
    color: Palette.black,
    fontFamily: Fonts.medium,
    fontSize: 13,
    letterSpacing: -1,
  },
  character: {
    width: 33,
    height: 33,
    // 상자 높이는 글자에 맞추고, 그림은 위로 살짝 튀어나오게 합니다.
    marginTop: -14,
    marginRight: -8,
  },
});
