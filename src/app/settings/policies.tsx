import { Image } from 'expo-image';
import { useState } from 'react';
import { Pressable, StyleSheet, Text, View } from 'react-native';

import SheetLayout from '@/components/common/SheetLayout';
import { Fonts, Palette, Spacing } from '@/constants/theme';
import { PRIVACY_POLICY, SERVICE_TERMS } from '@/constants/terms';

// TODO: 마케팅 정책의 원문을 받으면 body에 넣습니다.
const POLICIES = [
  { title: '서비스 이용 약관', body: SERVICE_TERMS },
  { title: '개인정보 처리방침', body: PRIVACY_POLICY },
  { title: '마케팅 및 광고성 정보 수신 정책', body: null },
];
// 조 제목과 부칙은 굵게 보여줍니다.
const HEADING = /^(제\d+조 |부칙$)/;

export default function PoliciesScreen() {
  const [openTitle, setOpenTitle] = useState<string | null>(null);

  return (
    <SheetLayout title="서비스 운영 정책">
      <View style={styles.content}>
        <View style={styles.list}>
          {POLICIES.map(({ title, body }, index) => {
            const expanded = openTitle === title;

            return (
              <View key={title} style={index > 0 && styles.divider}>
                <Pressable
                  accessibilityRole="button"
                  accessibilityState={{ expanded }}
                  onPress={() => body && setOpenTitle(expanded ? null : title)}
                  style={styles.item}>
                  <Text style={styles.title}>{title}</Text>
                  <Image
                    source={require('@/assets/images/my/arrow-down.svg')}
                    style={[styles.arrow, expanded && styles.arrowUp]}
                  />
                </Pressable>
                {expanded && body && (
                  <View style={styles.body}>
                    {body.split('\n').map((line, lineIndex) => (
                      <Text key={lineIndex} style={[styles.line, HEADING.test(line) && styles.heading]}>
                        {line}
                      </Text>
                    ))}
                  </View>
                )}
              </View>
            );
          })}
        </View>
      </View>
    </SheetLayout>
  );
}

const styles = StyleSheet.create({
  content: {
    paddingHorizontal: Spacing.four,
    paddingVertical: 28,
  },
  list: {
    borderWidth: 1,
    borderColor: Palette.grey1,
    borderRadius: 16,
  },
  item: {
    paddingVertical: 14,
    paddingHorizontal: Spacing.three,
    flexDirection: 'row',
    alignItems: 'center',
    gap: Spacing.two,
  },
  divider: {
    borderTopWidth: 1,
    borderTopColor: Palette.grey1,
  },
  title: {
    flex: 1,
    color: Palette.black,
    fontFamily: Fonts.bold,
    fontSize: 16,
    letterSpacing: -0.4,
  },
  arrow: {
    width: 9,
    height: 5,
  },
  arrowUp: {
    transform: [{ rotate: '180deg' }],
  },
  body: {
    paddingHorizontal: Spacing.three,
    paddingBottom: 14,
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
