import { Image } from 'expo-image';
import { router } from 'expo-router';
import { StatusBar } from 'expo-status-bar';
import { useState } from 'react';
import { Pressable, ScrollView, StyleSheet, Text, TextInput, View } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';

import BackHeader from '@/components/common/BackHeader';
import { PROFILES } from '@/components/common/ProfileStack';
import { Fonts, Palette, Spacing } from '@/constants/theme';
import { setMyNickname, setMyProfileId } from '@/hooks/useProfileId';
import { getNicknameError } from '@/utils/nickname';

const SCREEN_PADDING = 21;
const LOGIN_ROW_HEIGHT = 28;

const TERMS = [
  { id: 'service', tag: '[필수]', title: '서비스 이용약관', tagColor: Palette.main1 },
  { id: 'privacy', tag: '[필수]', title: '개인정보 처리방침', tagColor: Palette.main1 },
  { id: 'marketing', tag: '[선택]', title: '마케팅 및 광고성 정보 수신 동의', tagColor: Palette.grey1 },
];

const CHANNELS = [
  { id: 'push', label: '앱 PUSH' },
  { id: 'email', label: '이메일' },
  { id: 'sms', label: 'SMS/MMS' },
];

function Checkbox({ checked, borderColor }: { checked: boolean; borderColor: string }) {
  return (
    <View style={[styles.checkbox, { borderColor }, checked && styles.checkboxChecked]}>
      {checked && <View style={styles.checkMark} />}
    </View>
  );
}

export default function SignupScreen() {
  const insets = useSafeAreaInsets();
  const [nickname, setNickname] = useState('');
  const [nicknameFocused, setNicknameFocused] = useState(false);
  const [profileId, setProfileId] = useState<number | null>(null);
  const [agreedIds, setAgreedIds] = useState<string[]>([]);
  const [channelIds, setChannelIds] = useState<string[]>([]);
  // 아직 입력하지 않았으면 오류로 보여주지 않습니다.
  const nicknameError = nickname === '' ? null : getNicknameError(nickname);
  // 'ㅌ'을 '탈'로 조합하는 동안에는 안내가 깜빡이지 않게 숨깁니다.
  const isComposing = nicknameFocused && /[ㄱ-ㅎㅏ-ㅣ]$/.test(nickname);
  const allAgreed = agreedIds.length === TERMS.length;

  // 마케팅 수신에 동의하면 수신 방법을 하나 이상 골라야 합니다.
  const needsChannel = agreedIds.includes('marketing') && channelIds.length === 0;

  // 닉네임, 프로필, 필수 약관을 모두 채워야 가입할 수 있습니다.
  const canSubmit =
    !needsChannel &&
    nickname !== '' &&
    !nicknameError &&
    profileId !== null &&
    TERMS.every(({ id, tag }) => tag !== '[필수]' || agreedIds.includes(id));

  const toggleAll = () => setAgreedIds(allAgreed ? [] : TERMS.map(({ id }) => id));
  const toggleTerm = (termId: string) =>
    setAgreedIds(
      agreedIds.includes(termId) ? agreedIds.filter((id) => id !== termId) : [...agreedIds, termId],
    );

  const toggleChannel = (channelId: string) =>
    setChannelIds(
      channelIds.includes(channelId)
        ? channelIds.filter((id) => id !== channelId)
        : [...channelIds, channelId],
    );

  return (
    <View style={[styles.container, { paddingTop: insets.top }]}>
      <StatusBar style="dark" />
      <BackHeader />

      <ScrollView
        keyboardShouldPersistTaps="handled"
        showsVerticalScrollIndicator={false}
        contentContainerStyle={[
          styles.content,
          { paddingBottom: insets.bottom + Spacing.six - LOGIN_ROW_HEIGHT },
        ]}>
        <Text style={styles.title}>회원가입</Text>
        <Text style={styles.description}>계정을 만들어 주세요</Text>

        <View style={styles.field}>
          <Text style={styles.label}>닉네임</Text>
          <View style={styles.inputBox}>
            {/* 안내 문구만 Light이고, 입력한 글자는 Regular입니다. */}
            <TextInput
              accessibilityLabel="닉네임"
              value={nickname}
              onChangeText={setNickname}
              onFocus={() => setNicknameFocused(true)}
              onBlur={() => setNicknameFocused(false)}
              placeholder="한글 2~8자, 영문 4~16자"
              placeholderTextColor={Palette.grey1}
              autoCapitalize="none"
              autoCorrect={false}
              style={[styles.input, { fontFamily: nickname ? Fonts.regular : Fonts.light }]}
            />
            {/* TODO: 간편 로그인을 연결하면 중복확인 API를 연결합니다. 가입 토큰이 필요합니다. */}
            <Pressable accessibilityRole="button" hitSlop={Spacing.three} style={styles.checkButton}>
              <Text style={styles.checkButtonText}>닉네임 중복확인</Text>
            </Pressable>
          </View>
          {nicknameError && !isComposing && (
            <Text accessibilityLiveRegion="polite" style={[styles.errorText, styles.nicknameError]}>
              {nicknameError}
            </Text>
          )}
        </View>

        <View style={styles.profileField}>
          <Text style={styles.label}>프로필을 골라주세요</Text>
          <View accessibilityRole="radiogroup" style={styles.profiles}>
            {PROFILES.map((source, index) => {
              const id = index + 1;
              return (
                <Pressable
                  key={id}
                  accessibilityRole="radio"
                  accessibilityLabel={`프로필 ${id}`}
                  accessibilityState={{ checked: profileId === id }}
                  onPress={() => setProfileId(id)}
                  style={styles.profile}>
                  <Image source={source} style={styles.profileImage} />
                  {profileId === id && <View style={styles.selectedRing} />}
                </Pressable>
              );
            })}
          </View>
        </View>

        <View style={styles.termsField}>
          <Text style={styles.label}>서비스 이용약관에 동의해주세요</Text>
          <View>
            <Pressable
              accessibilityRole="checkbox"
              accessibilityState={{ checked: allAgreed }}
              onPress={toggleAll}
              style={[styles.termRow, styles.allRow]}>
              <Checkbox checked={allAgreed} borderColor={Palette.main1} />
              <Text style={[styles.termText, styles.allText]}>전체 동의하기</Text>
            </Pressable>

            {TERMS.map(({ id, tag, title, tagColor }) => {
              const checked = agreedIds.includes(id);
              return (
                <View key={id} style={styles.termRow}>
                  <Pressable
                    accessibilityRole="checkbox"
                    accessibilityState={{ checked }}
                    onPress={() => toggleTerm(id)}
                    style={styles.termCheck}>
                    <Checkbox checked={checked} borderColor={Palette.grey1} />
                    <Text style={styles.termText}>
                      <Text style={{ color: tagColor }}>{tag}</Text> {title}
                    </Text>
                  </Pressable>
                  <Pressable
                    accessibilityRole="button"
                    accessibilityLabel={`${title} 보기`}
                    hitSlop={Spacing.one}
                    onPress={() =>
                      router.push({ pathname: '/terms/[termId]', params: { termId: id } })
                    }>
                    <Image source={require('@/assets/images/login/next.svg')} style={styles.nextIcon} />
                  </Pressable>
                </View>
              );
            })}

            {/* 선택 항목인 마케팅 수신 동의의 글자 시작선에 맞춰 들여 씁니다. */}
            <View style={styles.channelField}>
              <Text style={styles.channelTitle}>수신 방법</Text>
              <View style={styles.channels}>
                {CHANNELS.map(({ id, label }) => {
                  const checked = channelIds.includes(id);
                  return (
                    <Pressable
                      key={id}
                      accessibilityRole="checkbox"
                      accessibilityState={{ checked }}
                      hitSlop={{ top: 12, bottom: 12 }}
                      onPress={() => toggleChannel(id)}
                      style={styles.channel}>
                      <Checkbox checked={checked} borderColor={Palette.grey1} />
                      <Text style={styles.channelText}>{label}</Text>
                    </Pressable>
                  );
                })}
              </View>
              {needsChannel && (
                <Text accessibilityLiveRegion="polite" style={styles.errorText}>
                  수신 방법을 1개 이상 선택해 주세요
                </Text>
              )}
            </View>
          </View>
        </View>

        {/* 내용과 함께 스크롤됩니다. 화면에 여유가 있으면 온보딩의 '탐험 시작하기' 높이에 놓입니다. */}
        <View style={styles.footer}>
          <Pressable
            accessibilityRole="button"
            disabled={!canSubmit}
            // TODO: 회원가입 API를 연결하면 성공한 뒤에 이동합니다.
            onPress={() => {
              if (profileId !== null) setMyProfileId(profileId);
              setMyNickname(nickname);
              router.push('/preferences');
            }}
            style={[styles.signupButton, !canSubmit && styles.signupButtonDisabled]}>
            <Text style={[styles.signupButtonText, !canSubmit && styles.signupButtonTextDisabled]}>
              회원가입
            </Text>
          </Pressable>
          <View style={styles.loginRow}>
            <Text style={styles.loginGuide}>이미 계정이 있으신가요?</Text>
            <Pressable
              accessibilityRole="button"
              hitSlop={Spacing.three}
              onPress={() => router.dismissTo('/login')}>
              <Text style={styles.loginText}>로그인</Text>
            </Pressable>
          </View>
        </View>
      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: Palette.white,
    paddingHorizontal: SCREEN_PADDING,
  },
  title: {
    marginTop: Spacing.four,
    color: Palette.black,
    fontFamily: Fonts.medium,
    fontSize: 24,
    lineHeight: 32,
    letterSpacing: -0.5,
    textAlign: 'center',
  },
  description: {
    marginTop: 3,
    color: Palette.black,
    fontFamily: Fonts.regular,
    fontSize: 15,
    letterSpacing: -0.375,
    textAlign: 'center',
  },
  field: {
    marginTop: 35,
  },
  label: {
    color: Palette.black,
    fontFamily: Fonts.semiBold,
    fontSize: 14,
    letterSpacing: -0.35,
  },
  inputBox: {
    height: 40,
    flexDirection: 'row',
    alignItems: 'center',
    gap: Spacing.two,
    borderBottomWidth: 1,
    borderBottomColor: Palette.grey1,
  },
  input: {
    flex: 1,
    minWidth: 0,
    height: '100%',
    padding: 0,
    color: Palette.black,
    fontSize: 14,
    letterSpacing: -0.35,
  },
  checkButton: {
    width: 114,
    height: 35,
    justifyContent: 'center',
    alignItems: 'center',
    borderRadius: 4,
    backgroundColor: Palette.main1,
  },
  checkButtonText: {
    color: Palette.white,
    fontFamily: Fonts.medium,
    fontSize: 14,
    letterSpacing: -0.35,
  },
  profileField: {
    marginTop: 18,
    gap: Spacing.two,
  },
  profiles: {
    flexDirection: 'row',
    gap: 12,
  },
  // 폭이 좁은 기기에서는 네 개가 한 줄에 들어가도록 함께 줄어듭니다.
  profile: {
    flexShrink: 1,
    width: 70,
    aspectRatio: 1,
    borderRadius: 35,
    overflow: 'hidden',
  },
  profileImage: {
    width: '100%',
    height: '100%',
  },
  selectedRing: {
    ...StyleSheet.absoluteFill,
    borderRadius: 35,
    borderWidth: 3,
    borderColor: Palette.main1,
  },
  termsField: {
    marginTop: 18,
    gap: Spacing.two,
  },
  termRow: {
    height: 44,
    flexDirection: 'row',
    alignItems: 'center',
    paddingLeft: 12,
    // 1번 줄의 테두리 두께만큼 맞춰 체크박스를 한 줄로 정렬합니다.
    borderWidth: 1,
    borderColor: 'transparent',
  },
  allRow: {
    gap: 15,
    borderRadius: 8,
    borderColor: Palette.main1,
    backgroundColor: Palette.main3,
  },
  termCheck: {
    flex: 1,
    height: '100%',
    flexDirection: 'row',
    alignItems: 'center',
    gap: 15,
  },
  termText: {
    flexShrink: 1,
    color: Palette.black,
    fontFamily: Fonts.medium,
    fontSize: 14,
    letterSpacing: -0.35,
  },
  allText: {
    fontFamily: Fonts.semiBold,
  },
  checkbox: {
    width: 19,
    height: 19,
    borderRadius: 4,
    borderWidth: 1,
    backgroundColor: Palette.white,
    justifyContent: 'center',
    alignItems: 'center',
  },
  checkboxChecked: {
    borderColor: Palette.main1,
    backgroundColor: Palette.main1,
  },
  checkMark: {
    width: 6,
    height: 10,
    marginBottom: 2,
    borderRightWidth: 2,
    borderBottomWidth: 2,
    borderColor: Palette.white,
    transform: [{ rotate: '45deg' }],
  },
  channelField: {
    // 줄 테두리(1) + 왼쪽 여백(12) + 체크박스(19) + 간격(15)
    marginLeft: 47,
    gap: Spacing.two,
  },
  channelTitle: {
    color: Palette.black,
    fontFamily: Fonts.regular,
    fontSize: 14,
    letterSpacing: -0.35,
  },
  channels: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: Spacing.three,
  },
  nicknameError: {
    marginTop: Spacing.one,
  },
  errorText: {
    color: Palette.main1,
    fontFamily: Fonts.medium,
    fontSize: 12,
  },
  channel: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: Spacing.one,
  },
  channelText: {
    color: Palette.grey1,
    fontFamily: Fonts.regular,
    fontSize: 14,
    letterSpacing: -0.35,
  },
  nextIcon: {
    width: 40,
    height: 40,
  },
  content: {
    flexGrow: 1,
  },
  footer: {
    marginTop: 'auto',
    paddingTop: Spacing.four,
  },
  signupButton: {
    height: 48,
    justifyContent: 'center',
    alignItems: 'center',
    borderRadius: 8,
    backgroundColor: Palette.main1,
  },
  signupButtonDisabled: {
    backgroundColor: Palette.main1Alpha30,
  },
  signupButtonText: {
    color: Palette.white,
    fontFamily: Fonts.semiBold,
    fontSize: 18,
    letterSpacing: -0.45,
  },
  signupButtonTextDisabled: {
    color: Palette.main1,
  },
  loginRow: {
    height: LOGIN_ROW_HEIGHT,
    flexDirection: 'row',
    justifyContent: 'center',
    alignItems: 'flex-end',
    gap: 11,
  },
  loginGuide: {
    color: Palette.grey1,
    fontFamily: Fonts.medium,
    fontSize: 14,
    letterSpacing: -0.5,
  },
  loginText: {
    color: Palette.main1,
    fontFamily: Fonts.semiBold,
    fontSize: 14,
  },
});
