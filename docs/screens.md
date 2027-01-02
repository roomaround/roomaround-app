# 화면과 라우트

현재 `src/app/`은 Expo 템플릿 상태다. 아래는 앞으로 만들 목표 구조이며, 화면을 만들 때 이 경로를 따른다.

| 화면 ID | 화면 | 라우트 파일 (`src/app/` 기준) |
|---|---|---|
| SPL_001 | 스플래시 | `_layout.tsx`에서 처리 |
| ONB_001 | 온보딩 | `(auth)/onboarding.tsx` |
| AUTH_001 | 로그인 | `(auth)/login.tsx` |
| AUTH_002 | 회원가입 | `(auth)/signup.tsx` |
| - | 약관 상세 | `(auth)/terms/[termId].tsx` |
| TYPE_001 | 취향 설정 | `(auth)/preferences.tsx` |
| HOME_001 | 홈 (탭) | `(tabs)/index.tsx` |
| THEME_001 | 테마 탐색 (탭) | `(tabs)/explore.tsx` |
| PARTY_001 | 내 파티 (탭) | `(tabs)/my-party.tsx` |
| POST_001 | 커뮤니티 (탭) | `(tabs)/community.tsx` |
| MY_001 | 마이 (탭) | `(tabs)/my.tsx` |
| ALR_001 | 알림 목록 | `notifications.tsx` |
| THEME_001 | 테마 상세 / 후기 목록 / 보관함 | `(tabs)/themes/[themeId].tsx`, `themes/[themeId]/reviews.tsx`, `bookmarks.tsx` |
| PARTY_002 | 새 파티 생성 | `parties/new.tsx` |
| PARTY_003 | 파티 상세 | `parties/[partyId]/index.tsx` |
| PARTY_001 | 파티 정보 수정 | `parties/[partyId]/edit.tsx` |
| PARTY_004 | 추천 테마 확인 | `(tabs)/parties/[partyId]/recommendations.tsx` |
| PARTY_005 | 테마 투표와 결과 | `(tabs)/parties/[partyId]/vote.tsx` |
| PARTY_005 | 다음 탈출 결정 | `(tabs)/parties/[partyId]/decision.tsx` |
| - | 파티원 초대 팝업 | `parties/[partyId]/invite.tsx` (투명 모달) |
| PARTY_006 | 예약 정보 등록·수정 | `parties/[partyId]/booking.tsx` |
| PARTY_006 | 예약 정보 수정 | `parties/[partyId]/booking-edit.tsx` |
| PARTY_007 | 후기 등록 | `parties/[partyId]/review.tsx` |
| PARTY_008 | 탈출 프레임 | `parties/[partyId]/frame.tsx` |
| POST_002 / POST_003 | 게시글 작성 / 상세 | `posts/new.tsx`, `posts/[postId].tsx` |
| REPORT_001 | 신고 | `report.tsx` |
| MY_002 | 플레이 기록 추가 / 상세 | `records/new.tsx`, `records/[recordId].tsx` |
| SETTING_001~003 | 설정, 공지, 정책, 탈퇴 | `settings/index.tsx`, `settings/notices.tsx`, `settings/policies.tsx`, `settings/withdraw.tsx` |

화면을 추가하거나 경로를 바꾸면 이 표도 함께 고친다.
