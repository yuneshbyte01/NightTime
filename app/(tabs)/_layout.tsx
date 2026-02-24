import MaterialIcons from '@expo/vector-icons/MaterialIcons';
import { Tabs } from 'expo-router';
import React from 'react';

import { HapticTab } from '@/components/haptic-tab';
import { useColorScheme } from '@/hooks/use-color-scheme';

import { TAB_BAR_CONFIG } from '@/src/navigation/config';
import { Colors } from '@/constants/theme';

const iconSize = 22;

export default function TabLayout() {
  const colorScheme = useColorScheme();
  const colors = Colors[colorScheme];

  return (
    <Tabs
      screenOptions={{
        tabBarActiveTintColor: TAB_BAR_CONFIG.activeTintColor,
        tabBarInactiveTintColor: colors.textSecondary,
        tabBarStyle: {
          height: TAB_BAR_CONFIG.height,
          backgroundColor: colors.cardBackground,
        },
        tabBarLabelStyle: { fontSize: TAB_BAR_CONFIG.labelFontSize },
        headerShown: false,
        tabBarButton: HapticTab,
        lazy: true,
      }}>
      <Tabs.Screen
        name="index"
        options={{
          title: 'Home',
          tabBarIcon: ({ color }) => <MaterialIcons name="home" size={iconSize} color={color ?? colors.textSecondary} />,
          tabBarAccessibilityLabel: 'Home tab',
        }}
      />
      <Tabs.Screen
        name="samples"
        options={{
          title: 'Samples',
          tabBarIcon: ({ color }) => (
            <MaterialIcons name="queue-music" size={iconSize} color={color ?? colors.textSecondary} />
          ),
          tabBarAccessibilityLabel: 'Samples tab',
        }}
      />
      <Tabs.Screen
        name="explore"
        options={{
          title: 'Explore',
          tabBarIcon: ({ color }) => <MaterialIcons name="send" size={iconSize} color={color ?? colors.textSecondary} />,
          tabBarAccessibilityLabel: 'Explore tab',
        }}
      />
      <Tabs.Screen
        name="library"
        options={{
          title: 'Library',
          tabBarIcon: ({ color }) => (
            <MaterialIcons name="library-music" size={iconSize} color={color ?? colors.textSecondary} />
          ),
          tabBarAccessibilityLabel: 'Library tab',
        }}
      />
    </Tabs>
  );
}
