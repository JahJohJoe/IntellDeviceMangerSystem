import { Stack } from 'expo-router';
import { PaperProvider } from 'react-native-paper';
import { useEffect, useState } from 'react';
import { registerForPushNotificationsAsync } from '../utils/notifications';
import { AppTheme } from '../constants/theme';
import '../locales/i18n'; 

export default function RootLayout() {
  const [isI18nInitialized, setIsI18nInitialized] = useState(false);

  useEffect(() => {
    registerForPushNotificationsAsync();
    // Simple delay to ensure i18n loads, in a real app use a proper loading state from i18n
    setTimeout(() => setIsI18nInitialized(true), 100);
  }, []);

  if (!isI18nInitialized) {
    return null; 
  }

  return (
    <PaperProvider theme={AppTheme}>
      <Stack>
        <Stack.Screen name="(tabs)" options={{ headerShown: false }} />
      </Stack>
    </PaperProvider>
  );
}
