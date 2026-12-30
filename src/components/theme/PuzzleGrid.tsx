import { Image } from 'expo-image';
import { Pressable, StyleSheet, Text, View } from 'react-native';

import { DESIGN_WIDTH, Fonts, Palette, Spacing } from '@/constants/theme';

// 양옆 여백을 뺀 폭에 두 개씩 놓고, 시안의 173x166 비율을 지킵니다.
const PIECE_WIDTH = (DESIGN_WIDTH - Spacing.four * 2) / 2;
const PIECE_SIZE = { width: PIECE_WIDTH, height: (PIECE_WIDTH * 166) / 173 };

// 왼쪽에서 오른쪽, 위에서 아래 순서의 조각 배경색
const PIECE_COLORS = [
  Palette.sub3,
  Palette.main2,
  Palette.main2,
  Palette.sub3,
  Palette.sub3,
  Palette.main2,
];

// PIECE_COLORS와 같은 순서. size는 SVG 원본 크기입니다.
const GENRES = [
  { label: '모험', image: require('@/assets/images/theme/character-adventure.svg'), size: { width: 118, height: 122 } },
  { label: '공포', image: require('@/assets/images/theme/character-fear.svg'), size: { width: 121, height: 121 } },
  { label: '감성', image: require('@/assets/images/theme/character-drama.svg'), size: { width: 108, height: 108 } },
  { label: '판타지', image: require('@/assets/images/theme/character-fantasy.svg'), size: { width: 101, height: 101 } },
  { label: 'SF', image: require('@/assets/images/theme/character-sf.svg'), size: { width: 101, height: 101 } },
  { label: '스릴러', image: require('@/assets/images/theme/character-thriller.svg'), size: { width: 108, height: 108 } },
];

// 원본보다 살짝 줄여 그립니다.
const IMAGE_SCALE = 0.88;

// 조각 밖으로 튀어나오는 반원의 지름
const TAB_SIZE = 46;

// 반원의 중심이 놓일 면 (조각 크기에 대한 비율)
const SIDE_CENTERS = {
  top: { x: 0.5, y: 0 },
  right: { x: 1, y: 0.5 },
  bottom: { x: 0.5, y: 1 },
  left: { x: 0, y: 0.5 },
};

// piece는 PIECE_COLORS의 순번이며, 반원은 그 조각과 같은 색입니다.
const TABS: { piece: number; side: keyof typeof SIDE_CENTERS }[] = [
  { piece: 0, side: 'right' },
  { piece: 0, side: 'bottom' },
  { piece: 2, side: 'bottom' },
  { piece: 3, side: 'top' },
  { piece: 3, side: 'left' },
  { piece: 3, side: 'bottom' },
  { piece: 4, side: 'right' },
];

type PuzzleGridProps = {
  onSelect: (genre: string) => void;
};

export default function PuzzleGrid({ onSelect }: PuzzleGridProps) {
  return (
    <View style={styles.grid}>
      {PIECE_COLORS.map((color, index) => (
        <View key={index} style={[styles.piece, PIECE_SIZE, { backgroundColor: color }]} />
      ))}
      {/* 이웃 조각에 가려지지 않게 조각을 모두 그린 뒤에 얹습니다.
          안쪽 절반은 조각과 색이 같아 바깥쪽 반원만 보입니다. */}
      {TABS.map(({ piece, side }) => (
        <View
          key={`${piece}-${side}`}
          style={[
            styles.tab,
            {
              left: ((piece % 2) + SIDE_CENTERS[side].x) * PIECE_SIZE.width - TAB_SIZE / 2,
              top:
                (Math.floor(piece / 2) + SIDE_CENTERS[side].y) * PIECE_SIZE.height - TAB_SIZE / 2,
              backgroundColor: PIECE_COLORS[piece],
            },
          ]}
        />
      ))}
      {/* 반원에 가려지지 않게 그림과 글자는 마지막에 그립니다.
          왼쪽 조각은 그림이 왼쪽 아래, 오른쪽 조각은 오른쪽 아래입니다. */}
      {GENRES.map(({ label, image, size }, index) => {
        const isLeft = index % 2 === 0;

        return (
          <Pressable
            key={label}
            accessibilityRole="button"
            accessibilityLabel={`${label} 필터 추가`}
            onPress={() => onSelect(label)}
            style={[
              styles.content,
              PIECE_SIZE,
              {
                left: (index % 2) * PIECE_SIZE.width,
                top: Math.floor(index / 2) * PIECE_SIZE.height,
              },
            ]}>
            <Image
              source={image}
              style={[
                { width: size.width * IMAGE_SCALE, height: size.height * IMAGE_SCALE },
                isLeft ? styles.imageLeft : styles.imageRight,
              ]}
            />
            <Text
              maxFontSizeMultiplier={1}
              style={[
                styles.label,
                isLeft ? styles.labelRight : styles.labelLeft,
                // 조각 색과 겹쳐 안 보이지 않게, 갈색 조각에는 흰 글자를 씁니다.
                { color: PIECE_COLORS[index] === Palette.sub3 ? Palette.white : Palette.sub3 },
              ]}>
              {label}
            </Text>
          </Pressable>
        );
      })}
    </View>
  );
}

const styles = StyleSheet.create({
  // 화면이 시안보다 넓으면 가운데에 둡니다.
  grid: {
    width: PIECE_WIDTH * 2,
    alignSelf: 'center',
    flexDirection: 'row',
    flexWrap: 'wrap',
  },
  piece: {
    borderRadius: 16,
  },
  tab: {
    position: 'absolute',
    width: TAB_SIZE,
    height: TAB_SIZE,
    borderRadius: TAB_SIZE / 2,
  },
  content: {
    position: 'absolute',
  },
  imageLeft: {
    position: 'absolute',
    left: Spacing.half,
    bottom: 14,
  },
  imageRight: {
    position: 'absolute',
    right: Spacing.half,
    bottom: 14,
  },
  label: {
    position: 'absolute',
    top: Spacing.four,
    fontFamily: Fonts.extraBold,
    fontSize: 20,
    // -2.5%
    letterSpacing: -0.5,
  },
  labelLeft: {
    left: 28,
  },
  labelRight: {
    right: 28,
  },
});
