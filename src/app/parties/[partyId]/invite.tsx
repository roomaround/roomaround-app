import { router } from 'expo-router';

import MemberInviteSheet from '@/components/party/MemberInviteSheet';

// RN Modal 안에서는 Android가 키보드 높이를 알려주지 않아, 투명 모달 화면으로 띄웁니다.
export default function PartyInviteScreen() {
  return <MemberInviteSheet onClose={() => router.back()} />;
}
