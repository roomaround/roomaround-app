import { StyleSheet, Text, View } from 'react-native';

import { Fonts, Palette, Spacing } from '@/constants/theme';

type PolicyTextProps = {
  body: string;
};

// 조 제목과 부칙은 굵게 보여줍니다.
const HEADING = /^(제\d+조 |부칙$)/;

// 회원가입의 약관 상세와 설정의 운영 정책 화면이 함께 쓰는 약관 본문
export default function PolicyText({ body }: PolicyTextProps) {
  return (
    <View style={styles.body}>
      {body.split('\n').map((line, index) => (
        <Text key={index} style={[styles.line, HEADING.test(line) && styles.heading]}>
          {line}
        </Text>
      ))}
    </View>
  );
}

const styles = StyleSheet.create({
  body: {
    gap: Spacing.one,
  },
  line: {
    color: Palette.grey1,
    fontFamily: Fonts.regular,
    fontSize: 13,
    letterSpacing: -0.325,
  },
  heading: {
    marginTop: Spacing.two,
    color: Palette.black,
    fontFamily: Fonts.semiBold,
  },
});
