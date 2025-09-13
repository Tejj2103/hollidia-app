import { Redirect, SplashScreen, Tabs } from 'expo-router';
import { TabBarIcon } from '../../components/tab-bar-icon';
import { PRIMARY, SECONDARY } from '~/core/themes/colors';
import useAuth from '~/core/auth';
import { useCallback, useEffect } from 'react';

export default function TabLayout() {
  const { status, user } = useAuth();
  const hideSplash = useCallback(async () => {
    await SplashScreen.hideAsync();
  }, []);
  useEffect(() => {
    if (status !== 'idle') {
      setTimeout(() => {
        hideSplash();
      }, 1000);
    }
  }, [hideSplash, status]);
  if (status === 'idle' || status === 'signOut' || user === null) {
    return <Redirect href={'/welcome'} />;
  }
  return (
    <Tabs
      screenOptions={{
        tabBarStyle: { backgroundColor: 'transparent', elevation: 0, borderTopWidth: 0 },
        tabBarActiveTintColor: PRIMARY,
        tabBarActiveBackgroundColor: SECONDARY,
        tabBarItemStyle: {
          borderRadius: 100,
          overflow: 'hidden',
        },
      }}>
      <Tabs.Screen
        name="index"
        options={{
          title: 'Tab One',
          tabBarShowLabel: false,
          headerShown: false,
          tabBarIcon: ({ color }) => <TabBarIcon name="albums" color={color} />,
        }}
      />
      <Tabs.Screen
        name="bookings"
        options={{
          title: 'Bookings',
          tabBarShowLabel: false,
          headerShown: false,
          tabBarIcon: ({ color }) => <TabBarIcon name="calendar-clear" color={color} />,
        }}
      />
      <Tabs.Screen
        name="profile"
        options={{
          title: 'Profile',
          tabBarShowLabel: false,
          headerShown: false,
          tabBarIcon: ({ color }) => <TabBarIcon name="person" color={color} />,
        }}
      />
      <Tabs.Screen
        name="favorite"
        options={{
          title: 'Favorite',
          tabBarShowLabel: false,
          headerShown: false,
          tabBarIcon: ({ color }) => <TabBarIcon name="heart" color={color} />,
        }}
      />
    </Tabs>
  );
}
