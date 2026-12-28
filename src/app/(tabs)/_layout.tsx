import { Redirect } from 'expo-router';
import { Tabs } from 'expo-router/js-tabs';
import { useEffect, useState } from 'react';

import BottomNav from '@/components/common/BottomNav';

let hasRedirected = false;

export default function TabLayout() {
  // TODO: 화면 확인용으로 앱을 켜면 한 번은 온보딩으로 보냅니다. 앱 시작 분기를 만들면 지웁니다.
  const [shouldRedirect] = useState(() => !hasRedirected);

  useEffect(() => {
    hasRedirected = true;
  }, []);

  if (shouldRedirect) return <Redirect href="/onboarding" />;

  // 선언한 화면만 보입니다. 순서는 BottomNav의 TABS가 정합니다.
  return (
    <Tabs screenOptions={{ headerShown: false }} tabBar={(props) => <BottomNav {...props} />}>
      <Tabs.Screen name="index" />
      <Tabs.Screen name="explore" />
      <Tabs.Screen name="my-party" />
      <Tabs.Screen name="community" />
      <Tabs.Screen name="my" />
    </Tabs>
  );
}
