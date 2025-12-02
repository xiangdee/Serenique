import AsyncStorage from "@react-native-async-storage/async-storage";
import React, { createContext, useContext, useEffect, useState } from "react";
import { Appearance } from "react-native";

export type ThemePreference = "light" | "dark" | "system";

type ThemeContextType = {
  themePref: ThemePreference;
  colorScheme: "light" | "dark";
  setThemePref: (pref: ThemePreference) => void;
};

const ThemeContext = createContext<ThemeContextType | null>(null);

export function ThemeContextProvider({ children }: { children: React.ReactNode }) {
  const [themePref, setThemePrefState] = useState<ThemePreference>("system");
  const [colorScheme, setColorScheme] = useState<"light" | "dark">(
    Appearance.getColorScheme() || "light"
  );

  // Load saved theme
  useEffect(() => {
    AsyncStorage.getItem("theme").then((saved) => {
      if (saved === "light" || saved === "dark" || saved === "system") {
        setThemePrefState(saved);
      }
    });
  }, []);

  // Update resolved theme
  useEffect(() => {
    if (themePref === "system") {
      setColorScheme(Appearance.getColorScheme() || "light");
    } else {
      setColorScheme(themePref);
    }
  }, [themePref]);

  // When system theme changes
  useEffect(() => {
    const sub = Appearance.addChangeListener(({ colorScheme }) => {
      if (themePref === "system" && colorScheme) {
        setColorScheme(colorScheme);
      }
    });
    return () => sub.remove();
  }, [themePref]);

  const setThemePref = async (pref: ThemePreference) => {
    setThemePrefState(pref);
    await AsyncStorage.setItem("theme", pref);
  };

  return (
    <ThemeContext.Provider value={{ themePref, colorScheme, setThemePref }}>
      {children}
    </ThemeContext.Provider>
  );
}

export const useThemeContext = () => useContext(ThemeContext)!;
