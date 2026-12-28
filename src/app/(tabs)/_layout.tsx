import { Redirect } from 'expo-router';

export default function TabLayout() {
  // TODO: 화면 확인용으로 항상 온보딩으로 보냅니다. 앱 시작 분기를 만들면 <AppTabs />로 되돌립니다.
  return <Redirect href="/onboarding" />;
}
