import { useRef } from 'react';
import { ScrollView, type ScrollViewInstance, StyleSheet, Text, View } from 'react-native';

import { Fonts, Palette } from '@/constants/theme';

const ITEM_HEIGHT = 46;

export type Schedule = { month: number; day: number; hour: number };

type DateWheelProps = {
  value: Schedule;
  onChange: (value: Schedule) => void;
};

type WheelColumnProps = {
  label: string;
  values: number[];
  selected: number;
  onSelect: (value: number) => void;
};

const range = (start: number, end: number) =>
  Array.from({ length: end - start + 1 }, (_, index) => start + index);

// 월, 일, 시를 위아래로 넘겨 고릅니다.
export default function DateWheel({ value, onChange }: DateWheelProps) {
  // 연도를 고르지 않으므로 지난 달은 내년으로 보고 날짜 수를 셉니다.
  const today = new Date();
  const year = today.getFullYear() + (value.month < today.getMonth() + 1 ? 1 : 0);
  const lastDay = new Date(year, value.month, 0).getDate();

  return (
    <View style={styles.wheel}>
      <View style={styles.highlight} />
      <WheelColumn
        label="월"
        values={range(1, 12)}
        selected={value.month}
        onSelect={(month) => onChange({ ...value, month })}
      />
      <WheelColumn
        label="일"
        values={range(1, lastDay)}
        // 날짜가 적은 달로 바꾸면 마지막 날이 됩니다.
        selected={Math.min(value.day, lastDay)}
        onSelect={(day) => onChange({ ...value, day })}
      />
      <WheelColumn
        label="시"
        values={range(0, 23)}
        selected={value.hour}
        onSelect={(hour) => onChange({ ...value, hour })}
      />
    </View>
  );
}

function WheelColumn({ label, values, selected, onSelect }: WheelColumnProps) {
  const scrollRef = useRef<ScrollViewInstance>(null);
  const index = values.indexOf(selected);

  const scrollToIndex = (next: number, animated: boolean) =>
    scrollRef.current?.scrollTo({ y: next * ITEM_HEIGHT, animated });

  return (
    <View
      accessible
      accessibilityRole="adjustable"
      accessibilityLabel={label}
      accessibilityValue={{ text: `${selected}${label}` }}
      accessibilityActions={[{ name: 'increment' }, { name: 'decrement' }]}
      onAccessibilityAction={({ nativeEvent }) =>
        scrollToIndex(index + (nativeEvent.actionName === 'increment' ? 1 : -1), true)
      }
      style={styles.column}>
      <ScrollView
        ref={scrollRef}
        // 바깥 화면 스크롤 안에서도 Android에서 따로 움직이게 합니다.
        nestedScrollEnabled
        showsVerticalScrollIndicator={false}
        snapToInterval={ITEM_HEIGHT}
        decelerationRate="fast"
        scrollEventThrottle={16}
        onLayout={() => scrollToIndex(index, false)}
        onScroll={({ nativeEvent }) => {
          const next = values[Math.round(nativeEvent.contentOffset.y / ITEM_HEIGHT)];
          if (next !== undefined && next !== selected) onSelect(next);
        }}
        // 첫 값과 마지막 값도 가운데에 올 수 있게 한 칸씩 비웁니다.
        contentContainerStyle={styles.items}>
        {values.map((item) => (
          <View key={item} style={styles.item}>
            <Text
              maxFontSizeMultiplier={1}
              style={[styles.text, item === selected && styles.selectedText]}>
              {/* 선택한 값에만 월, 일, 시를 붙입니다. */}
              {item}
              {item === selected && label}
            </Text>
          </View>
        ))}
      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  // 위, 가운데, 아래 세 칸이 보입니다.
  wheel: {
    height: ITEM_HEIGHT * 3,
    flexDirection: 'row',
    justifyContent: 'center',
    gap: 12,
  },
  highlight: {
    position: 'absolute',
    top: ITEM_HEIGHT,
    left: 0,
    right: 0,
    height: ITEM_HEIGHT,
    borderWidth: 1,
    borderColor: Palette.main1,
    borderRadius: 8,
    backgroundColor: Palette.main3,
  },
  column: {
    width: 56,
  },
  items: {
    paddingVertical: ITEM_HEIGHT,
  },
  item: {
    height: ITEM_HEIGHT,
    justifyContent: 'center',
    alignItems: 'center',
  },
  text: {
    color: Palette.wheelText,
    fontFamily: Fonts.semiBold,
    fontSize: 20,
  },
  selectedText: {
    color: Palette.main1,
    fontFamily: Fonts.bold,
    fontSize: 18,
  },
});
