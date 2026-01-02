import { Tabs } from 'expo-router';
import { Ionicons } from '@expo/vector-icons';

const iconSize = 20;

export default function TabsLayout() {
  return (
    <Tabs
      screenOptions={{
        headerShown: false,
        tabBarActiveTintColor: '#C8D6E3',
        tabBarInactiveTintColor: '#7D93A6',
        tabBarStyle: {
          backgroundColor: '#0F1621',
          borderTopColor: '#1D2631',
          height: 72,
          paddingTop: 8
        },
        tabBarLabelStyle: {
          fontSize: 11,
          letterSpacing: 1.5,
          textTransform: 'uppercase',
          fontFamily: 'Manrope_600SemiBold'
        }
      }}
    >
      <Tabs.Screen
        name="index"
        options={{
          title: 'Home',
          tabBarIcon: ({ color }) => (
            <Ionicons name="home-outline" size={iconSize} color={color} />
          )
        }}
      />
      <Tabs.Screen
        name="workouts"
        options={{
          title: 'Workouts',
          tabBarIcon: ({ color }) => (
            <Ionicons name="barbell-outline" size={iconSize} color={color} />
          )
        }}
      />
      <Tabs.Screen
        name="recovery"
        options={{
          title: 'Recovery',
          tabBarIcon: ({ color }) => (
            <Ionicons name="heart-outline" size={iconSize} color={color} />
          )
        }}
      />
      <Tabs.Screen
        name="ai"
        options={{
          title: 'AI Concierge',
          tabBarIcon: ({ color }) => (
            <Ionicons name="chatbubble-ellipses-outline" size={iconSize} color={color} />
          )
        }}
      />
      <Tabs.Screen
        name="profile"
        options={{
          title: 'Profile',
          tabBarIcon: ({ color }) => (
            <Ionicons name="person-outline" size={iconSize} color={color} />
          )
        }}
      />
    </Tabs>
  );
}
