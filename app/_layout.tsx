import { ThemeProvider } from '@react-navigation/native';
import { Stack } from 'expo-router';
import { StatusBar } from 'expo-status-bar';
import { GestureHandlerRootView } from 'react-native-gesture-handler';
import 'react-native-reanimated';

// Custom theme for Gandalingo
const GandalingoTheme = {
  dark: false,
  colors: {
    primary: '#2B2B2B',
    background: '#E8DFD4',
    card: '#F5EFE7',
    text: '#2B2B2B',
    border: '#D4C4B0',
    notification: '#4A7C59',
  },
  fonts: {
    regular: {
      fontFamily: 'System',
      fontWeight: '400' as const,
    },
    medium: {
      fontFamily: 'System',
      fontWeight: '500' as const,
    },
    bold: {
      fontFamily: 'System',
      fontWeight: '700' as const,
    },
    heavy: {
      fontFamily: 'System',
      fontWeight: '900' as const,
    },
  },
};

export const unstable_settings = {
  initialRouteName: 'index',
};

export default function RootLayout() {
  return (
    <GestureHandlerRootView style={{ flex: 1 }}>
      <ThemeProvider value={GandalingoTheme}>
        <Stack
          screenOptions={{
            headerStyle: { backgroundColor: '#E8DFD4' },
            headerTintColor: '#2B2B2B',
            headerShadowVisible: false,
          }}
        >
        <Stack.Screen name="index" options={{ headerShown: false }} />
        <Stack.Screen name="onboarding" options={{ headerShown: false }} />
        <Stack.Screen name="name-input" options={{ headerShown: false }} />
        <Stack.Screen name="(tabs)" options={{ headerShown: false }} />
        <Stack.Screen name="modal" options={{ presentation: 'modal', title: 'About' }} />
        <Stack.Screen name="lesson/[id]" options={{ headerShown: true }} />
        <Stack.Screen name="quiz/[id]" options={{ headerShown: true }} />
        <Stack.Screen name="search" options={{ headerShown: false, presentation: 'modal' }} />
        <Stack.Screen name="categories" options={{ headerShown: false }} />
        </Stack>
        <StatusBar style="dark" />
      </ThemeProvider>
    </GestureHandlerRootView>
  );
}
