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
import SavePopup from '@/components/common/SavePopup';
import CategoryChips from '@/components/community/CategoryChips';
import RecruitmentFields, { type Recruitment } from '@/components/community/RecruitmentFields';
import { DESIGN_WIDTH, Fonts, Palette, Spacing } from '@/constants/theme';
import { useDesignScale } from '@/hooks/useDesignScale';

const CATEGORIES = ['자유 게시판', '방탈출 동행', '탈출 후기'] as const;
const MAX_TITLE_LENGTH = 80;
const MAX_CONTENT_LENGTH = 3000;

export default function NewPostScreen() {
  const insets = useSafeAreaInsets();
  // 홈 화면처럼 시안 폭으로 배치한 내용을 기기 폭에 맞춰 확대·축소합니다.
  const scale = useDesignScale();
  const [category, setCategory] = useState<(typeof CATEGORIES)[number]>('자유 게시판');
  const [title, setTitle] = useState('');
  const [content, setContent] = useState('');
  const [popupMessage, setPopupMessage] = useState<string | null>(null);
  // 카테고리를 바꿔도 고른 값이 남도록 화면에 둡니다.
  const [recruitment, setRecruitment] = useState<Recruitment>(() => {
    const now = new Date();
    return {
      themes: [],
      memberCount: 1,
      regions: [],
      schedule: { month: now.getMonth() + 1, day: now.getDate(), hour: now.getHours() },
    };
  });
  const isRecruitment = category === '방탈출 동행';
  const isReview = category === '탈출 후기';
  // 서버는 제목과 본문을 모두 1자 이상 받습니다. 공백만 있으면 빈 칸으로 봅니다.
  const canSubmit = title.trim().length > 0 && content.trim().length > 0;

  // TODO: 게시글 등록 API를 연결하면 성공했을 때 팝업을 띄웁니다.
  const handleSubmit = () => {
    Keyboard.dismiss();
    setPopupMessage('게시글이 등록되었습니다.');
  };

  // 팝업이 닫히면 커뮤니티 탭으로 돌아갑니다.
  const handleClosePopup = () => {
    setPopupMessage(null);
    router.back();
  };

  const inputs = (
    <>
      {/* Android는 TextInput에 테두리를 주면 기본 밑줄이 보여, 테두리를 바깥에 둡니다. */}
      <View style={[styles.box, styles.titleBox, isReview && styles.reviewTitleBox]}>
        <TextInput
          accessibilityLabel="제목"
          placeholder="제목을 입력해 주세요."
          placeholderTextColor={Palette.grey1}
          maxLength={MAX_TITLE_LENGTH}
          maxFontSizeMultiplier={1}
          value={title}
          onChangeText={setTitle}
          style={[styles.input, styles.titleInput]}
        />
      </View>
      <View
        style={[styles.box, isRecruitment ? styles.recruitmentContentBox : styles.contentBox]}>
        <TextInput
          accessibilityLabel="내용"
          placeholder="내용을 입력해 주세요."
          placeholderTextColor={Palette.grey1}
          maxLength={MAX_CONTENT_LENGTH}
          maxFontSizeMultiplier={1}
          multiline
          textAlignVertical="top"
          value={content}
          onChangeText={setContent}
          style={[styles.input, styles.contentInput]}
        />
      </View>
    </>
  );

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
            <BackHeader
              title="게시글 작성"
              right={
                <Pressable
                  accessibilityRole="button"
                  disabled={!canSubmit}
                  onPress={handleSubmit}
                  hitSlop={Spacing.two}
                  style={[styles.submit, canSubmit && styles.submitActive]}>
                  <Text
                    maxFontSizeMultiplier={1}
                    style={[styles.submitText, canSubmit && styles.submitTextActive]}>
                    등록
                  </Text>
                </Pressable>
              }
            />
          </View>

          {/* 작은 화면에서 키보드가 올라와 본문 칸이 최소 높이보다 좁아지면 스크롤됩니다. */}
          <ScrollView
            // 카테고리를 바꾸면 맨 위부터 보여줍니다.
            key={category}
            keyboardShouldPersistTaps="handled"
            showsVerticalScrollIndicator={false}
            style={[styles.scroll, isRecruitment && styles.recruitmentScroll]}
            contentContainerStyle={[
              styles.scrollContent,
              isRecruitment && styles.recruitmentScrollContent,
            ]}>
            {isRecruitment && <RecruitmentFields value={recruitment} onChange={setRecruitment} />}
            {isReview && (
              <View style={styles.notice}>
                <Image source={require('@/assets/images/party/alert.svg')} style={styles.alert} />
                <Text maxFontSizeMultiplier={1} style={styles.noticeText}>
                  {
                    '탈출 후기 작성 시 스토리 및 장치 스포일러를 자제해 주세요.\n후기는 스포일러를 고려하여 본문 미리보기를 제공하지 않습니다.'
                  }
                </Text>
              </View>
            )}
            {inputs}
          </ScrollView>

          <View style={[styles.footer, { paddingBottom: Spacing.three + insets.bottom / scale }]}>
            <CategoryChips options={CATEGORIES} selected={category} onSelect={setCategory} />
          </View>
        </View>
      </KeyboardAvoidingView>
      <SavePopup message={popupMessage} onClose={handleClosePopup} />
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
    paddingHorizontal: Spacing.four,
  },
  header: {
    marginTop: Spacing.two,
  },
  submit: {
    paddingVertical: 7,
    paddingHorizontal: 18,
    borderWidth: 1,
    borderColor: Palette.main1,
    borderRadius: 8,
  },
  submitActive: {
    backgroundColor: Palette.main1,
  },
  submitText: {
    color: Palette.main1,
    fontFamily: Fonts.semiBold,
    fontSize: 16,
    letterSpacing: -0.4,
  },
  // 화면 여백까지 스크롤 영역을 넓혀 구분선이 잘리지 않게 합니다.
  scroll: {
    marginHorizontal: -Spacing.four,
  },
  recruitmentScroll: {
    marginTop: Spacing.two,
  },
  scrollContent: {
    flexGrow: 1,
    paddingHorizontal: Spacing.four,
  },
  recruitmentScrollContent: {
    paddingVertical: 20,
  },
  box: {
    borderWidth: 1,
    borderColor: Palette.grey2,
    borderRadius: 16,
  },
  titleBox: {
    marginTop: Spacing.three,
  },
  // 남는 높이를 모두 쓰되, 글자가 잘리지 않을 만큼은 지킵니다.
  contentBox: {
    flex: 1,
    minHeight: 120,
    marginTop: 12,
  },
  submitTextActive: {
    color: Palette.white,
  },
  // 스크롤 안에서는 남는 높이가 없어 높이를 정합니다.
  recruitmentContentBox: {
    height: 240,
    marginTop: 12,
  },
  notice: {
    marginTop: Spacing.three,
    paddingVertical: Spacing.two,
    paddingHorizontal: 12,
    flexDirection: 'row',
    alignItems: 'flex-start',
    gap: 5,
    borderRadius: 16,
    backgroundColor: Palette.main2,
  },
  alert: {
    width: 16,
    height: 16,
  },
  noticeText: {
    flex: 1,
    color: Palette.black,
    fontFamily: Fonts.medium,
    fontSize: 13,
    letterSpacing: -1,
  },
  reviewTitleBox: {
    marginTop: 14,
  },
  input: {
    color: Palette.black,
    fontFamily: Fonts.regular,
  },
  titleInput: {
    paddingVertical: Spacing.three,
    paddingHorizontal: 15,
    fontSize: 20,
  },
  contentInput: {
    flex: 1,
    paddingVertical: 19,
    paddingHorizontal: 17,
    fontSize: 16,
  },
  footer: {
    // 카테고리 칩을 오른쪽에 붙입니다.
    alignItems: 'flex-end',
    paddingTop: 12,
  },
});
