import { DarkTheme, DefaultTheme } from '@react-navigation/native';




export const LightAppTheme = {
  ...DefaultTheme,
  colors: {
    ...DefaultTheme.colors,

    // your custom light colors
    card: "#F9FAFB",
    textPrimary: "#1F2937",
    textSecondary: "#6B7280",
    border: "#E5E7EB",
    primary: "#8B5CF6",

    // ✅ required for Expo Router
    tint: "#8B5CF6",
    tabIconDefault: "#6B7280",
    tabIconSelected: "#8B5CF6",
  },
};

export const DarkAppTheme = {
  ...DarkTheme,
  colors: {
    ...DarkTheme.colors,

    // your custom dark colors
    card: "#1A1A1A",
    textPrimary: "#F3F4F6",
    textSecondary: "#9CA3AF",
    border: "#27272A",
    primary: "#A78BFA",

    // ✅ required for Expo Router tabs
    tint: "#A78BFA",
    tabIconDefault: "#9CA3AF",
    tabIconSelected: "#A78BFA",
  },
};
