import { useThemeContext } from "@/provider/ThemeContext";

export type ThemePreference = "light" | "dark" | "system";

// 🟣 This is what your app will call: useColorScheme()
export function useColorScheme() {
  const { themePref, colorScheme, setThemePref } = useThemeContext();

  return {
    theme: themePref,     // "light" | "dark" | "system"  (user preference)
    colorScheme: colorScheme,  // actual applied theme
    setTheme:setThemePref,             // call this to change theme
  };
}
