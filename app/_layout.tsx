import { ThemeProvider as NavigationThemeProvider } from '@react-navigation/native';
import { Stack } from 'expo-router';
import { StatusBar } from 'expo-status-bar';
import 'react-native-reanimated';

import { AppProvider } from '@/provider/AppProvider';
import { ThemeContextProvider, useThemeContext } from '@/provider/ThemeContext';
import { DarkAppTheme, LightAppTheme } from '@/styles/theme';

function NavigationThemeGate() {
  const { colorScheme } = useThemeContext();
  const themeObject = colorScheme === "dark" ? DarkAppTheme : LightAppTheme;

  return (
    <NavigationThemeProvider value={themeObject}>
      <AppProvider>
      <Stack>
        <Stack.Screen name="(tabs)" options={{ headerShown: false }} />
        <Stack.Screen name="modal" options={{ presentation: 'modal' }} />
      </Stack>
      <StatusBar style="auto" />
      </AppProvider>
    </NavigationThemeProvider>
  );
}

export default function RootLayout() {
  return (
    <ThemeContextProvider>
      <NavigationThemeGate />
    </ThemeContextProvider>
  );
}
