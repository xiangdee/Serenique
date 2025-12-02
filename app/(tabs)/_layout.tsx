import { Tabs } from 'expo-router';
import React from 'react';
import { StyleSheet, View } from 'react-native';

import { HapticTab } from '@/components/haptic-tab';
import { IconSymbol } from '@/components/ui/icon-symbol';
import { Colors } from '@/constants/theme';
import { useColorScheme } from '@/hooks/use-color-scheme';
import MaterialCommunityIcons from '@expo/vector-icons/MaterialCommunityIcons';

export default function TabLayout() {
  const { colorScheme } = useColorScheme();
  const inactiveColor = '#8E8E93'; // Standard iOS gray
  const bgColor = colorScheme === 'dark' ? '#1c1c1e' : '#ffffff';

  return (
    <Tabs
      screenOptions={{
        tabBarActiveTintColor: Colors[colorScheme ?? 'light'].tint,        headerShown: false,
        tabBarButton: HapticTab,
        tabBarShowLabel: false, // Hide text labels for a cleaner look
        tabBarHideOnKeyboard: true, // Hide tab bar when typing
        
        // 🎨 THE FLOATING DOCK STYLE
        tabBarStyle: {
          position: 'absolute',
          bottom: 25,
          left: 20,
          right: 20,
          height: 64,
          borderRadius: 32, // Capsule shape
          backgroundColor: bgColor,
          borderTopWidth: 0, // Remove top line
          
          // Shadows for depth
          shadowColor: "#000",
          shadowOffset: { width: 0, height: 10 },
          shadowOpacity: 0.15,
          shadowRadius: 10,
          elevation: 5, // Android shadow
          
          paddingBottom: 0, // Fix alignment on iOS
          alignItems: 'center',
          justifyContent: 'center',
        },
      }}>
      
      <Tabs.Screen
        name="index"
        options={{
          title: 'Home',
          tabBarIcon: ({ color, focused }) => (
            <TabIconContainer focused={focused} color={color}>
              <IconSymbol size={24} name="house.fill" color={focused ? '#fff' : inactiveColor} />
            </TabIconContainer>
          ),
        }}
      />
       {/* favorites */}
      <Tabs.Screen
        name="favorites"
        options={{
          title: 'Favorites',
          tabBarIcon: ({ color, focused }) => (
            <TabIconContainer focused={focused} color={color}>
              <MaterialCommunityIcons size={24} name={focused ? "heart" : "heart-outline"} color={focused ? '#fff' : inactiveColor} />
            </TabIconContainer>
          ),
        }}
      />
      <Tabs.Screen
        name="calendar"
        options={{
          title: 'Calendar',
          tabBarIcon: ({ color, focused }) => (
            <TabIconContainer focused={focused} color={color}>
               {/* Swapping icon style based on focus */}
              <MaterialCommunityIcons 
                size={24} 
                name={focused ? "calendar" : "calendar-blank-outline"} 
                color={focused ? '#fff' : inactiveColor} 
              />
            </TabIconContainer>
          ),
        }}
      />
     
    </Tabs>
  );
}

// 🎨 CUSTOM COMPONENT FOR THE "ACTIVE" BUBBLE
function TabIconContainer({ focused, children, color }: { focused: boolean; children: React.ReactNode; color: string }) {
  return (
    <View style={[
      styles.iconContainer, 
      focused && styles.activeContainer,
      focused && { backgroundColor: color } // Uses your theme tint color
    ]}>
      {children}
    </View>
  );
}

const styles = StyleSheet.create({
  iconContainer: {
    width: 45,
    height: 45,
    borderRadius: 22.5,
    alignItems: 'center',
    justifyContent: 'center',
  },
  activeContainer: {
    // When active, the icon gets a colored background bubble
    // The color is injected via inline styles above
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.2,
    shadowRadius: 5,
    elevation: 4,
  }
});