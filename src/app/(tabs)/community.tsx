import { StyleSheet, Text, View } from 'react-native';

import { Fonts, Palette } from '@/constants/theme';

// TODO: 화면을 만들면 채웁니다.
export default function CommunityScreen() {
  return (
    <View style={styles.container}>
      <Text style={styles.text}>커뮤니티</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: Palette.white,
  },
  text: {
    color: Palette.black,
    fontFamily: Fonts.medium,
    fontSize: 18,
  },
});
