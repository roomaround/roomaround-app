import { Redirect } from 'expo-router';
import { Tabs } from 'expo-router/js-tabs';
import { useEffect, useState } from 'react';

import { getSessionStatus } from '@/api/session';
import BottomNav from '@/components/common/BottomNav';

let hasRedirected = false;

export default function TabLayout() {
  // TODO: 로그인하지 않았으면 앱을 켤 때 한 번은 온보딩으로 보냅니다. 앱 시작 분기를 만들면 지웁니다.
  const [shouldRedirect] = useState(() => !hasRedirected && getSessionStatus() !== 'signedIn');

  useEffect(() => {
    hasRedirected = true;
  }, []);

  if (shouldRedirect) return <Redirect href="/onboarding" />;

  // 탭 버튼은 BottomNav의 TABS에 있는 화면만 생깁니다. themes, parties 화면은 탭 바를 유지하려고 여기에 둡니다.
  // 뒤로 가면 홈이 아니라 직전 화면으로 돌아가게 backBehavior를 history로 둡니다.
  return (
    <Tabs
      backBehavior="history"
      screenOptions={{ headerShown: false }} tabBar={(props) => <BottomNav {...props} />}>
      <Tabs.Screen name="index" />
      <Tabs.Screen name="explore" />
      <Tabs.Screen name="my-party" />
      <Tabs.Screen name="community" />
      <Tabs.Screen name="my" />
      <Tabs.Screen name="themes/[themeId]" />
      <Tabs.Screen name="themes/[themeId]/reviews" />
      <Tabs.Screen name="parties/[partyId]/vote" />
      <Tabs.Screen name="parties/[partyId]/recommendations" />
      <Tabs.Screen name="parties/[partyId]/decision" />
    </Tabs>
  );
}
