import { Ionicons } from '@expo/vector-icons';
import { Tabs } from 'expo-router';
import React from 'react';

export default function TabLayout() {
  return (
    <Tabs screenOptions={{ headerShown: false, tabBarActiveTintColor: '#D81B60' }}>
      <Tabs.Screen name="index" options={{ title: 'Home', tabBarIcon: ({color}) => <Ionicons name="home" size={24} color={color}/> }} />
      <Tabs.Screen name="detector" options={{ title: 'Detector', tabBarIcon: ({color}) => <Ionicons name="eye" size={24} color={color}/> }} />
      <Tabs.Screen name="contacts" options={{ title: 'Contacts', tabBarIcon: ({color}) => <Ionicons name="people" size={24} color={color}/> }} />
    </Tabs>
  );
}