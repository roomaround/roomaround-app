# AGENTS.md

이 문서는 AI 코딩 에이전트가 이 레포(`roomaround-app`)에서 작업할 때 따라야 할 규칙입니다.

## 프로젝트 개요
- 방방곳곳. 방탈출 테마 탐색, 파티 모집, 테마 투표, 예약 등록, 후기와 기록까지 이어 주는 모바일 앱이다.
- **Android와 iOS를 하나의 코드로 함께 개발한다.** 웹은 대상이 아니다. 템플릿에 남은 `*.web.tsx`, `global.css`를 참고해 웹 전용 코드를 새로 만들지 않는다.
- 과한 추상화보다 동작하는 단순한 구현을 우선한다.
- 레포가 공개되어 있다. 기능명세 원문, 비공개 링크, 사용자 데이터, 인증 정보를 코드·주석·PR에 넣지 않는다.

## 기술 스택
- TypeScript(strict), React Native 0.88, React 19, Expo SDK 58, Expo Router, Reanimated 4, EAS Build
- 정확한 버전은 `package.json`이 기준이다.
- **Expo API를 기억에 의존해 쓰지 않는다.** SDK마다 이름과 사용법이 바뀐다. 코드를 쓰기 전에 `npx @expo/agent-cli docs:search <검색어>`로 찾고, 안 나오면 `https://docs.expo.dev/versions/v58.0.0/`에서 확인한다.
- `ios/`, `android/`는 자동 생성되는 폴더(CNG)라 커밋하지 않는다. 직접 만들거나 고치지 말고 `app.json`과 config plugin으로 설정한다.
- React Compiler가 켜져 있다(`app.json`). `useMemo`, `useCallback`, `memo`를 습관적으로 붙이지 않는다.
- 새 라이브러리는 사용자 확인 없이 추가하지 않는다. 필요하면 Expo 공식 모듈을 먼저 검토하고, Expo Go로 실행 가능한지 development build가 필요한지 함께 알린다.
- 전역 상태, 서버 상태, 폼 라이브러리는 아직 정하지 않았다. 필요해지면 먼저 제안하고 확인받는다.

## 명령어
- 설치: `npm install`
- 개발 서버: `npm start`
- Android / iOS로 열기: `npm run android` / `npm run ios` (iOS 시뮬레이터는 macOS에서만 가능)
- 패키지 추가: `npx @expo/agent-cli install <패키지>` (SDK에 맞는 버전을 고른다. `npm install <패키지>`로 추가하지 않는다)
- development build: `npx eas-cli@latest build --profile development --platform <android|ios>`

## 코드 품질 — PR 올리기 전 필수
```bash
npx tsc --noEmit         # 타입 검사
npm run lint             # ESLint 검사
npm run lint -- --fix    # ESLint 자동 수정
```
- 새로 클론한 직후 `tsc`가 CSS import 오류를 내면 `npm start`를 한 번 실행한다. Git에 올리지 않는 `expo-env.d.ts`가 이때 생성된다.
- 타입 오류를 `any`, `@ts-ignore`로, lint 오류를 `eslint-disable`로 덮지 않는다. 불가피하면 이유를 주석으로 남긴다.
- 화면을 바꿨다면 Android와 iOS에서 모두 확인한다. 한쪽만 확인했다면 확인하지 못한 플랫폼을 PR에 적는다.

## 작업 전에 읽을 문서
- **화면을 새로 만들거나 경로를 바꾸기 전** → [docs/screens.md](docs/screens.md): 화면 ID별 라우트 파일 위치
- **기능을 구현하거나 고치기 전** → [docs/domain-rules.md](docs/domain-rules.md): 닉네임·투표·예약 등의 규칙, 기능명세와 서버 API가 다른 부분
- 명세와 API가 다른 기능은 임의로 한쪽에 맞추지 말고 사용자에게 확인한다.
- 설정, 문서, 빌드만 바꾸는 작업이면 읽지 않아도 된다.

## 폴더 구조
```text
src/
├─ app/                 # 라우트 파일과 _layout.tsx만 둔다 (Expo Router)
│  ├─ (auth)/           # 로그인 전 화면
│  └─ (tabs)/           # 하단 탭 5개
├─ components/          # UI (common/, home/, theme/, party/, community/, my/, auth/)
├─ api/                 # client.ts(공통 요청·토큰 갱신), 도메인별 요청 함수와 타입
├─ mocks/               # 아직 서버에 없는 API의 모의 응답
├─ hooks/               # 여러 화면에서 쓰는 훅
├─ utils/               # 날짜, 글자 수 계산 등 순수 함수
└─ constants/           # theme.ts(색상·간격·폰트), 고정 값
assets/                 # 이미지, 폰트, 앱 아이콘
app.json, eas.json      # 네이티브 설정, 빌드 프로필
```
- 새 파일은 위 구조의 역할에 맞는 위치에 만든다. 아직 없는 폴더는 처음 필요할 때 만든다.

**폴더 선택 기준**
- 한 도메인에서만 쓰는 컴포넌트 → 해당 도메인 폴더 (`components/party/`)
- 두 도메인 이상에서 함께 쓰면 → `components/common/`
- `src/app/`의 모든 파일은 라우트가 된다. 컴포넌트, 훅, 유틸을 여기에 두지 않는다.
- 테마 카드, 난이도·키워드 표시, 확인 팝업, 토스트는 여러 화면에 나온다. 새로 만들기 전에 `components/common/`에 있는지 먼저 찾는다.

## 작업 흐름
ISSUE 생성 → `feat/{ISSUE_NUMBER}` 브랜치 생성 → 작업 → PR 생성 → 코드리뷰 → 병합 → PR 종료
- 브랜치명은 `feat/{ISSUE_NUMBER}` 형식을 따른다.
- PR 템플릿이 있으면 채워서 작성한다.
- 개발 내용의 푸시/병합 대상은 `develop` 브랜치다. `main`에 직접 push하지 않는다.
- 작업할 기능의 ID(예: `PTY-05-01`)와 완료 기준을 먼저 확인한다. 명세가 주어지지 않았으면 추측하지 말고 사용자에게 요청한다.

## 커밋 메시지
형식: `{ISSUE_NUMBER} {Type}: 한국어 설명`
- Type: `feat`(새 기능), `fix`(버그 수정), `refactor`(기능 변경 없는 개선), `style`(UI/스타일), `chore`(빌드/설정/의존성), `docs`(문서)
- 설명은 한국어로 최대한 구체적으로 쓴다.

## 코드 컨벤션
- 상수: `UPPER_SNAKE_CASE` (예: `MAX_REGION_COUNT`)
- 그 외 변수/함수: `lowerCamelCase`
- 컴포넌트, 타입과 컴포넌트 파일명: `PascalCase` (예: `ThemeCard.tsx`)
- 훅 파일명: `useParty.ts`, 라우트 파일명: 소문자 `kebab-case` (URL이 된다)
- 템플릿의 `kebab-case` 컴포넌트 파일은 예시 코드이므로 따라 하지 않는다.
- 들여쓰기는 스페이스 2칸, 문자열은 작은따옴표를 쓴다.

### 언어
**코드는 영어, UI 라벨과 주석은 한국어.**

### Import / Export
- `src/` 내부는 `@/` alias를 쓴다(`@/components/...`). 이미지는 `@/assets/...`로 불러온다. `../../` 상대경로를 쓰지 않는다.
- import 순서: 외부 패키지 → 내부 파일, 그 사이에 빈 줄.
- 라우트 화면과 컴포넌트는 `export default`, 그 외 훅/유틸/상수/API 함수는 named export.

### 컴포넌트 구조
파일 안에서 이 순서를 지킨다: import → 타입 → 컴포넌트(훅 → 이벤트 핸들러 → 렌더) → `StyleSheet`.
```tsx
import { Pressable, StyleSheet, Text } from 'react-native';

import { Spacing } from '@/constants/theme';
import { useTheme } from '@/hooks/use-theme';

type VoteButtonProps = {
  disabled: boolean;
  onVote: () => void;
};

export default function VoteButton({ disabled, onVote }: VoteButtonProps) {
  const theme = useTheme();

  // 투표를 제출한 뒤에는 다시 누를 수 없습니다.
  return (
    <Pressable
      accessibilityRole="button"
      disabled={disabled}
      onPress={onVote}
      style={[styles.button, { backgroundColor: theme.backgroundElement }]}>
      <Text style={{ color: theme.text }}>테마 투표하기</Text>
    </Pressable>
  );
}

const styles = StyleSheet.create({
  button: {
    padding: Spacing.three,
    alignItems: 'center',
  },
});
```

### 스타일
- `StyleSheet.create`를 파일 맨 아래에 둔다. 정적 값을 인라인 `style={{}}`로 쓰지 않는다. 런타임에 정해지는 값(테마 색상, 좌표)만 인라인으로 쓴다.
- 색상·간격·폰트는 `src/constants/theme.ts`에서 가져온다. 필요한 값이 없으면 거기에 추가하고, 화면에 색상 코드나 매직 넘버를 직접 쓰지 않는다.
- 화면 크기를 고정값으로 가정하지 않는다. `flex`를 쓰고, 크기가 필요하면 `useWindowDimensions()`를 쓴다.

### Android · iOS 공통 대응
- 노치와 하단 바는 `react-native-safe-area-context`로 처리한다. 상태바 높이를 숫자로 쓰지 않는다.
- 입력 화면은 키보드가 입력창과 하단 버튼을 가리지 않는지 두 플랫폼에서 확인한다.
- Android 뒤로 가기(버튼·제스처)와 iOS 스와이프 뒤로 가기는 화면의 "이전" 버튼과 같은 결과여야 한다.
- 작은 차이는 `Platform.select`, 구현 자체가 다르면 `*.ios.tsx` / `*.android.tsx`로 나눈다. 이유 없이 나누지 않는다.
- 권한은 기능을 쓰는 시점에 요청하고, 거부했을 때의 화면도 만든다.
- Apple 로그인은 iOS에서만 보여준다. 서버가 Android의 Apple 로그인을 거부한다.

### 라우팅
- 이동은 `expo-router`의 `Link`, `router`를 쓰고, 파라미터는 `useLocalSearchParams`로 읽는다. 타입 라우트가 켜져 있으므로 경로를 `as any`로 우회하지 않는다.
- 로그인 여부에 따른 접근 제어는 루트 `_layout.tsx`의 `Stack.Protected` 한 곳에서 한다. 화면마다 따로 검사하지 않는다.
- 앱 시작 분기: 로그인 유지 → 홈 / 비로그인이고 온보딩 이력 없음 → 온보딩 / 이력 있음 → 로그인.
- 로그인, 가입, 로그아웃, 탈퇴처럼 되돌아가면 안 되는 이동에는 `router.replace`를 쓴다.
- 라우트 파라미터로는 ID만 넘기고 데이터는 도착한 화면에서 조회한다.

### 목록과 이미지
- 길어질 수 있는 목록은 `ScrollView` + `map`이 아니라 `FlatList`를 쓴다. `keyExtractor`에는 서버 ID를 쓴다.
- 이미지는 `expo-image`의 `Image`를 쓴다.

### API 연동
- 계약의 기준은 [모바일 API 연동 가이드](https://github.com/roomaround/roomaround-be/blob/develop/docs/api/mobile.md)와 [공개 OpenAPI YAML](https://raw.githubusercontent.com/roomaround/roomaround-be/mobile-api-docs/mobile.yaml)이다. 필드와 오류 코드를 추측하지 않는다.
- YAML의 `x-status`가 `develop`이고 개발 서버 배포가 확인된 API만 실제로 호출한다. `design`이면 YAML 예시로 `src/mocks/`에 모의 응답을 만든다.
- 요청은 `src/api/`에만 둔다. 컴포넌트에서 `fetch`를 직접 부르지 않는다. `async`/`await`를 쓰고 `.then()` 체이닝은 쓰지 않는다.
- 토큰은 보안 저장소(`expo-secure-store`, 도입 시 설치)에만 둔다. AsyncStorage, 로그, URL에 남기지 않는다.
- 토큰 갱신은 `401 ACCESS_EXPIRED`일 때만, **동시에 하나만** 실행하고 대기 중인 요청이 결과를 공유한다. 사용한 갱신 토큰을 다시 보내면 세션이 폐기된다.
- 화면 분기에는 오류 문구가 아니라 `code`를 쓴다. `409`는 최신 상태를 다시 읽고, `429`는 `Retry-After`를 지킨다.
- 생성 요청의 `requestId`는 같은 요청을 재시도할 때만 재사용한다.
- 목록은 `cursor`로 이어 받고 `nextCursor`가 `null`이면 멈춘다. 필터가 바뀌면 첫 페이지부터 받는다.
- 시각은 UTC로 주고받고 한국 시간으로 표시한다.
- 환경 변수는 `EXPO_PUBLIC_` 접두사만 앱에서 읽히며, 앱 번들에 그대로 포함된다. **비밀키는 넣지 않는다.**

### 로딩 · 에러 · 빈 상태
- 데이터를 기다리는 화면에는 로딩, 에러(재시도 포함), 빈 상태를 항상 같이 만든다. 개발 서버의 테마 목록과 필터는 비어 있을 수 있다.
- 저장·등록 버튼은 요청 중에 비활성화해 중복 제출을 막는다. 실패해도 입력한 내용을 지우지 않는다.
- 이미 있는 에러 처리와 fallback을 지우지 않는다.

### 접근성
- 누를 수 있는 요소는 `Pressable`을 쓰고 `accessibilityRole`을 준다. `View`나 `Text`에 터치를 붙이지 않는다.
- 아이콘만 있는 버튼(알림, 북마크, 설정, 연필)은 `accessibilityLabel`로 뜻을 알려준다.
- 터치 영역은 최소 44×44를 확보한다. 작은 아이콘은 `hitSlop`으로 넓힌다.
- 선택·투표 완료·안 읽음 같은 상태를 색상만으로 구분하지 않는다.

## 하지 말아야 할 것
- `.env`, 키스토어, 인증서 등 비밀 값을 커밋하지 않는다.
- `package.json` 의존성을 상의 없이 추가·변경·삭제하지 않는다.
- `app.json`의 `bundleIdentifier`, `package`, `scheme`, `projectId`와 `eas.json`, `.github/`를 임의로 수정하지 않는다.
- 스토어 제출(`eas submit`), OTA 배포(`eas update`), production 빌드를 사용자 요청 없이 실행하지 않는다.
- 요청 범위를 벗어난 대규모 리팩터링이나 파일 이동을 하지 않는다.
- 작업 후 위 "코드 품질" 명령이 통과하는지 확인한다.

---

아래는 Expo CLI가 자동으로 관리하는 구역이다. 직접 고치지 않는다. 위 규칙과 다르면 위 규칙을 따른다.

<!-- BEGIN EXPO AGENT CLI MANAGED BLOCK -->
<!-- Generated by `npx @expo/agent-cli agents:setup`. Everything inside the markers is overwritten on the next run. -->

## Commands

For the operations listed below, use `@expo/agent-cli` in place of the equivalent commands elsewhere in this file or in loaded skills. Use `bunx` instead of `npx` when `bun.lock` is present.

- `npx @expo/agent-cli status` — the SDK version, the native directories, whether Expo Go can run the app, and suggested next steps
- `npx @expo/agent-cli install <pkg>` — install a package at the version this SDK wants, and report what it changes natively. `install --fix` repairs incompatible versions.
- `npx @expo/agent-cli dev --ios` (or `--android` or `--web`) — get the app onto a device: it prints the plan, then runs it, and builds only when the project needs a build. Add `--plan` to print the steps without running them.
- If Metro is running when you add a platform-specific file (such as `*.web.ts`) or add, edit, or remove Metro config, run `npx @expo/agent-cli dev:stop` and repeat the original dev or start command before checking the app.
- `npx @expo/agent-cli smoke --ios` (or `--android`) — the gate before you are done: the dev server bundles, the app is up, and nothing threw. It also saves a screenshot of the app and prints its path; open it to check what the screen shows.

For everything else, run `npx @expo/agent-cli help workflow`: the other commands in order, the exit codes, and the `--json` contract. `npx @expo/agent-cli help <command>` gives the options and examples of one command.

## Expo docs

- `npx @expo/agent-cli docs:search <query>` detects the project’s SDK, downloads missing docs, and returns ranked matches with local file paths and line numbers.
- `npx @expo/agent-cli docs:sync` downloads or refreshes the docs without a search.

Both commands print the docs root and the selected SDK’s API reference directory. Skip other SDKs under `versions/`. Prefer local files over web requests. For `https://docs.expo.dev/<path>.md`, open `<path>.md` under the docs root.

## Devices

Each worktree gets its own device: `dev` and `smoke` create or reuse a simulator or emulator bound to this worktree, and `navigate` and the `runtime:*` commands use that device. Agents in parallel worktrees do not share one.
Run `npx @expo/agent-cli dev --ios` (or `--android`) before `navigate`, `runtime:reload` or `runtime:stop`, or they refuse with `NO_BOUND_DEVICE` and name the command. Never boot, shut down or delete a simulator named `agent-cli …` yourself, and never kill an emulator instance started with `-read-only`; it may be bound to another worktree.

## Expo skills

For work on Expo apps or Expo Services, start with the `expo-overview` skill. If unavailable, ask the user whether to run `npx @expo/agent-cli agents:setup` to install Expo skills for their user account. Then read any relevant package skills listed below.

<!-- BEGIN EXPO PACKAGE SKILLS -->

## Package skills

No package skills are available.

Run `npx @expo/agent-cli skills:sync` after changing dependencies to refresh this index. Run `npx @expo/agent-cli skills:list` to see available package skills.

<!-- END EXPO PACKAGE SKILLS -->

Commands end with a `Suggested next:` section — suggested follow-up commands, not required steps. Run one only when it serves your current goal.

## Feedback

If an Expo tool, skill, or doc leaves you guessing, forces a workaround, or gives incorrect guidance, offer to send feedback with `npx @expo/agent-cli feedback`.

Never include secrets or personal data. Show the user the message and get their consent before sending. If they decline, do not ask again this session.

<!-- END EXPO AGENT CLI MANAGED BLOCK -->
