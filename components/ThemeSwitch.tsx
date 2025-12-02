import { Ionicons } from "@expo/vector-icons";
import React, { useEffect, useRef } from "react";
import { Animated, Pressable, StyleSheet, View } from "react-native";

export default function ThemeSwitch({
  isDark,
  toggleTheme,
}: {
  isDark: boolean;
  toggleTheme: () => void;
}) {
  const anim = useRef(new Animated.Value(isDark ? 1 : 0)).current;

  // Run animation on theme change
  useEffect(() => {
    Animated.spring(anim, {
      toValue: isDark ? 1 : 0,
      speed: 12,
      bounciness: 6,
      useNativeDriver: false,
    }).start();
  }, [isDark]);

  const knobPosition = anim.interpolate({
    inputRange: [0, 1],
    outputRange: [2, 32],
  });

  const bgColor = anim.interpolate({
    inputRange: [0, 1],
    outputRange: ["#e5e7eb", "#3f3f46"],
  });

  return (
    <Pressable onPress={toggleTheme}>
      <Animated.View style={[styles.container, { backgroundColor: bgColor }]}>

        {/* Knob */}
        <Animated.View style={[styles.knob, { left: knobPosition }]} />

        {/* Icons */}
        <View style={styles.iconLeft}>
          <Ionicons
            name="sunny"
            size={18}
            color={isDark ? "#bdbdbd" : "#facc15"}
          />
        </View>

        <View style={styles.iconRight}>
          <Ionicons
            name="moon"
            size={18}
            color={isDark ? "#c4b5fd" : "#a1a1aa"}
          />
        </View>

      </Animated.View>
    </Pressable>
  );
}

const styles = StyleSheet.create({
  container: {
    width: 64,
    height: 32,
    borderRadius: 20,
    justifyContent: "center",
    paddingHorizontal: 4,
  },

  knob: {
    width: 26,
    height: 26,
    borderRadius: 13,
    backgroundColor: "white",
    position: "absolute",
    top: 3,

    // Smooth shadow (iOS + Android)
    shadowColor: "#000",
    shadowOpacity: 0.15,
    shadowRadius: 4,
    shadowOffset: { width: 0, height: 2 },
    elevation: 5,
  },

  iconLeft: {
    position: "absolute",
    left: 10,
  },

  iconRight: {
    position: "absolute",
    right: 10,
  },
});
