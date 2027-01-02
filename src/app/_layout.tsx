import { useFonts } from 'expo-font';
import { DarkTheme, DefaultTheme, Stack, ThemeProvider } from 'expo-router';
import * as SplashScreen from 'expo-splash-screen';
import { useEffect } from 'react';
import { useColorScheme } from 'react-native';

import { restoreSession } from '@/api/session';
import SplashOverlay from '@/components/common/SplashOverlay';
import { useSessionStatus } from '@/hooks/useSessionStatus';

SplashScreen.preventAutoHideAsync();

export default function RootLayout() {
  const colorScheme = useColorScheme();
  const sessionStatus = useSessionStatus();
  const [fontsLoaded, fontError] = useFonts({
    'Pretendard-Light': require('@/assets/fonts/Pretendard-Light.otf'),
    'Pretendard-Regular': require('@/assets/fonts/Pretendard-Regular.otf'),
    'Pretendard-Medium': require('@/assets/fonts/Pretendard-Medium.otf'),
    'Pretendard-SemiBold': require('@/assets/fonts/Pretendard-SemiBold.otf'),
    'Pretendard-Bold': require('@/assets/fonts/Pretendard-Bold.otf'),
    'Pretendard-ExtraBold': require('@/assets/fonts/Pretendard-ExtraBold.otf'),
    'GangwonEduPower-ExtraBold': require('@/assets/fonts/GangwonEduPower-ExtraBold.ttf'),
  });

  useEffect(() => {
    restoreSession();
  }, []);

  // 폰트와 로그인 상태를 불러올 때까지 스플래시를 유지합니다. 폰트는 실패하면 시스템 폰트로 보여줍니다.
  if ((!fontsLoaded && !fontError) || sessionStatus === 'loading') return null;

  return (
    <ThemeProvider value={colorScheme === 'dark' ? DarkTheme : DefaultTheme}>
      <SplashOverlay />
      <Stack screenOptions={{ headerShown: false }}>
        <Stack.Screen
          name="parties/[partyId]/invite"
          options={{ presentation: 'transparentModal', animation: 'fade' }}
        />
      </Stack>
    </ThemeProvider>
  );
}
