import { Tabs } from 'expo-router';
import React from 'react';

import { HapticTab } from '@/components/haptic-tab';
import NavLessonsIcon from '@/components/nav-lessons-icon';
import NavProgressIcon from '@/components/nav-progress-icon';
import { useColorScheme } from '@/hooks/use-color-scheme';

export default function TabLayout() {
  const colorScheme = useColorScheme();

  return (
    <Tabs
      screenOptions={{
        tabBarActiveTintColor: '#2B2B2B',
        tabBarInactiveTintColor: '#8B7D6B',
        tabBarStyle: {
          backgroundColor: '#E8DFD4',
          borderTopColor: '#D4C4B0',
          borderTopWidth: 1,
          height: 70,
          paddingTop: 5,
          paddingBottom: 10,
        },
        headerShown: false,
        tabBarButton: HapticTab,
        tabBarLabelStyle: {
          fontSize: 11,
          fontWeight: '600',
        },
      }}>
      <Tabs.Screen
        name="index"
        options={{
          title: '',
          tabBarIcon: ({ color }) => <NavLessonsIcon size={224} color={color as string} />,
        }}
      />
      <Tabs.Screen
        name="explore"
        options={{
          title: 'Progress',
          tabBarIcon: ({ color }) => <NavProgressIcon size={224} color={color as string} />,
        }}
      />
    </Tabs>
  );
}
