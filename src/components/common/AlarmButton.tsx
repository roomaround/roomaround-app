import { router } from 'expo-router';

import HeaderButton, { HEADER_BUTTON_WIDTH } from '@/components/common/HeaderButton';

export const ALARM_BOX_WIDTH = HEADER_BUTTON_WIDTH;

export default function AlarmButton() {
  return (
    <HeaderButton
      label="알림"
      icon={require('@/assets/images/alram/alarm-b.svg')}
      onPress={() => router.push('/notifications')}
    />
  );
}
