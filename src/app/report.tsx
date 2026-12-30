import { Image } from 'expo-image';
import { router } from 'expo-router';
import { StatusBar } from 'expo-status-bar';
import { useState } from 'react';
import {
  Keyboard,
  KeyboardAvoidingView,
  Platform,
  Pressable,
  ScrollView,
  StyleSheet,
  Text,
  TextInput,
  View,
} from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';

import BackHeader from '@/components/common/BackHeader';
import { DESIGN_WIDTH, Fonts, Palette, Spacing } from '@/constants/theme';
import { useDesignScale } from '@/hooks/useDesignScale';

const REASONS = [
  '부적절한 언행이나 태도를 했어요',
  '약속 장소에 나타나지 않았어요 (노쇼)',
  '안전을 위협하거나 위험 행동을 했어요',
  '금전 요구를 했어요',
  '기타',
];
// 서버는 고른 사유와 상세 내용을 합친 문자열 하나를 최대 500자까지 받습니다.
const MAX_DETAIL_LENGTH = 500 - REASONS.join('\n').length - 1;

export default function ReportScreen() {
  const insets = useSafeAreaInsets();
  // 홈 화면처럼 시안 폭으로 배치한 내용을 기기 폭에 맞춰 확대·축소합니다.
  const scale = useDesignScale();
  const [selected, setSelected] = useState<string[]>([]);
  const [detail, setDetail] = useState('');
  // 뒤로 가면 작성 화면이 아니라 신고 전 화면으로 가도록, 화면을 쌓지 않고 내용을 바꿉니다.
  const [isDone, setIsDone] = useState(false);
  const canSubmit = selected.length > 0;

  const handleToggle = (reason: string) => {
    setSelected(
      selected.includes(reason)
        ? selected.filter((item) => item !== reason)
        : [...selected, reason],
    );
  };

  // TODO: 신고 API를 연결하면 대상 ID와 사유를 보내고, 성공했을 때 완료 화면을 보여줍니다.
  const handleSubmit = () => {
    Keyboard.dismiss();
    setIsDone(true);
  };

  if (isDone) {
    return (
      <View style={styles.container}>
        <StatusBar style="dark" />
        <View style={[styles.safeArea, { marginTop: insets.top }]}>
          {/* 축소·확대한 뒤에도 화면 밑까지 닿도록 높이를 배율만큼 거꾸로 줍니다. */}
          <View style={[styles.content, { height: `${100 / scale}%`, transform: [{ scale }] }]}>
            <View style={styles.done}>
              <Image
                source={require('@/assets/images/community/character-check.svg')}
                contentFit="contain"
                style={styles.character}
              />
              <Text accessibilityRole="header" style={styles.doneTitle}>
                신고가 접수되었어요
              </Text>
              <Text style={styles.doneText}>
                {'검토한 뒤 빠르게 조치할게요.\n소중한 제보 감사합니다.'}
              </Text>
            </View>
            <View style={[styles.footer, { paddingBottom: Spacing.three + insets.bottom / scale }]}>
              <Pressable
                accessibilityRole="button"
                onPress={() => router.back()}
                style={styles.submit}>
                <Text maxFontSizeMultiplier={1} style={styles.submitText}>확인</Text>
              </Pressable>
            </View>
          </View>
        </View>
      </View>
    );
  }

  return (
    <View style={styles.container}>
      <StatusBar style="dark" />
      {/* Android는 키보드가 올라오면 창이 알아서 줄어들어, 여백을 또 주면 두 번 줄어듭니다. */}
      <KeyboardAvoidingView
        behavior={Platform.OS === 'ios' ? 'padding' : undefined}
        style={[styles.safeArea, { marginTop: insets.top }]}>
        {/* 축소·확대한 뒤에도 화면 밑까지 닿도록 높이를 배율만큼 거꾸로 줍니다. */}
        <View style={[styles.content, { height: `${100 / scale}%`, transform: [{ scale }] }]}>
          <View style={styles.header}>
            <BackHeader title="신고하기" />
          </View>

          <ScrollView
            keyboardShouldPersistTaps="handled"
            showsVerticalScrollIndicator={false}
            contentContainerStyle={styles.body}>
            <Text style={styles.question}>어떤 점이 불편하셨나요?</Text>
            <Text style={styles.guide}>신고하신 내용은 비공개로 안전하게 처리됩니다.</Text>
            <View style={styles.reasons}>
              {REASONS.map((reason) => {
                const checked = selected.includes(reason);

                return (
                  <Pressable
                    key={reason}
                    accessibilityRole="checkbox"
                    accessibilityState={{ checked }}
                    hitSlop={10}
                    onPress={() => handleToggle(reason)}
                    style={styles.reason}>
                    <View style={[styles.checkbox, checked && styles.checkboxChecked]} />
                    <Text style={styles.reasonText}>{reason}</Text>
                  </Pressable>
                );
              })}
            </View>
            {/* Android는 TextInput에 테두리를 주면 기본 밑줄이 보여, 테두리를 바깥에 둡니다. */}
            <View style={styles.detailBox}>
              <TextInput
                accessibilityLabel="상세 내용"
                placeholder="상세 내용을 입력해 주세요. (선택)"
                placeholderTextColor={Palette.grey4}
                maxLength={MAX_DETAIL_LENGTH}
                multiline
                textAlignVertical="top"
                value={detail}
                onChangeText={setDetail}
                style={styles.detail}
              />
            </View>
          </ScrollView>

          <View style={[styles.footer, { paddingBottom: Spacing.three + insets.bottom / scale }]}>
            <Pressable
              accessibilityRole="button"
              disabled={!canSubmit}
              onPress={handleSubmit}
              style={[styles.submit, !canSubmit && styles.submitDisabled]}>
              <Text maxFontSizeMultiplier={1} style={styles.submitText}>신고하기</Text>
            </Pressable>
          </View>
        </View>
      </KeyboardAvoidingView>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    overflow: 'hidden',
    backgroundColor: Palette.white,
  },
  safeArea: {
    flex: 1,
  },
  content: {
    width: DESIGN_WIDTH,
    alignSelf: 'center',
    transformOrigin: 'top',
  },
  header: {
    marginTop: Spacing.two,
    paddingHorizontal: Spacing.four,
  },
  body: {
    paddingTop: 35,
    paddingHorizontal: Spacing.four,
    paddingBottom: Spacing.three,
  },
  question: {
    color: Palette.black,
    fontFamily: Fonts.semiBold,
    fontSize: 24,
    letterSpacing: -0.6,
  },
  guide: {
    marginTop: Spacing.two,
    color: Palette.textMuted,
    fontFamily: Fonts.medium,
    fontSize: 16,
  },
  reasons: {
    marginTop: 30,
    gap: 20,
  },
  reason: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
  },
  checkbox: {
    width: 24,
    height: 24,
    alignItems: 'center',
    justifyContent: 'center',
    borderWidth: 2,
    borderColor: Palette.grey4,
    borderRadius: 8,
  },
  checkboxChecked: {
    borderColor: Palette.main1,
    backgroundColor: Palette.main1,
  },
  reasonText: {
    flex: 1,
    color: Palette.black,
    fontFamily: Fonts.medium,
    fontSize: 16,
  },
  detailBox: {
    marginTop: 20,
    borderWidth: 1,
    borderColor: Palette.wheelText,
    borderRadius: 12,
  },
  detail: {
    minHeight: 120,
    paddingHorizontal: Spacing.three,
    paddingVertical: 15,
    color: Palette.black,
    fontFamily: Fonts.medium,
    fontSize: 14,
  },
  // 아래 여백을 더해 가운데보다 살짝 위에 둡니다.
  done: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    paddingHorizontal: Spacing.four,
    paddingBottom: Spacing.six,
  },
  character: {
    width: 130,
    height: 150,
  },
  doneTitle: {
    marginTop: 40,
    color: Palette.black,
    fontFamily: Fonts.semiBold,
    fontSize: 24,
    letterSpacing: -0.6,
  },
  doneText: {
    marginTop: 7,
    textAlign: 'center',
    color: Palette.textMuted,
    fontFamily: Fonts.medium,
    fontSize: 16,
  },
  footer: {
    paddingTop: Spacing.two,
    paddingHorizontal: Spacing.four,
  },
  submit: {
    paddingVertical: 12,
    alignItems: 'center',
    borderRadius: 8,
    backgroundColor: Palette.main1,
  },
  submitDisabled: {
    backgroundColor: Palette.grey2,
  },
  submitText: {
    color: Palette.white,
    fontFamily: Fonts.semiBold,
    fontSize: 18,
    letterSpacing: -0.45,
  },
});
