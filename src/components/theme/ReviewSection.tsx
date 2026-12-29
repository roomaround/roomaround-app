import { Image } from 'expo-image';
import { router } from 'expo-router';
import { Pressable, StyleSheet, Text, View } from 'react-native';

import ReviewCard from '@/components/theme/ReviewCard';
import ReviewHeader from '@/components/theme/ReviewHeader';
import { Fonts, Palette, Spacing } from '@/constants/theme';
import { MOCK_REVIEWS } from '@/mocks/reviews';

type ReviewSectionProps = {
  themeId: string;
};

export default function ReviewSection({ themeId }: ReviewSectionProps) {
  return (
    <View>
      <ReviewHeader>
        <Pressable accessibilityRole="button" hitSlop={Spacing.three}
          onPress={() =>
            router.push({ pathname: '/themes/[themeId]/reviews', params: { themeId } })
          }
          style={styles.more}>
          <Text style={styles.moreText}>더보기</Text>
          <Image
            source={require('@/assets/images/login/next.svg')}
            tintColor={Palette.grey1}
            style={styles.moreIcon}
          />
        </Pressable>
      </ReviewHeader>
      <View style={styles.card}>
        <ReviewCard review={MOCK_REVIEWS[0]} />
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  card: {
    marginTop: 18,
  },
  more: {
    marginLeft: 'auto',
    flexDirection: 'row',
    alignItems: 'center',
  },
  moreText: {
    color: Palette.grey1,
    fontFamily: Fonts.regular,
    fontSize: 14,
  },
  // next.svg는 40x40 안에 4x8 화살표가 있어, 20으로 그리면 화살표가 2x4입니다.
  // 둘레의 빈 9px을 당겨 글자와 6px 띄우고 오른쪽 끝에 붙입니다.
  moreIcon: {
    width: 20,
    height: 20,
    marginLeft: -3,
    marginRight: -9,
  },
});
