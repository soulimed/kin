import React from 'react';
import { View, StyleSheet, Platform, Text } from 'react-native';
import { Tabs } from 'expo-router';
import { colors } from '@kin/design-system';
import { useLocale } from '../../lib/locale-context';

const KIN_NAVY = colors.kin.navy;

export default function TabsLayout() {
  const { t } = useLocale();

  return (
    <Tabs
      screenOptions={{
        headerShown: false,
        tabBarActiveTintColor: KIN_NAVY,
        tabBarInactiveTintColor: colors.neutral[400],
        tabBarStyle: {
          borderTopColor: colors.neutral[200],
          borderTopWidth: StyleSheet.hairlineWidth,
          backgroundColor: '#FFFFFF',
          height: Platform.OS === 'web' ? 64 : 80,
          paddingBottom: Platform.OS === 'web' ? 8 : 24,
          paddingTop: 8,
        },
        tabBarLabelStyle: {
          fontSize: 10,
          fontWeight: '600',
        },
      }}
    >
      <Tabs.Screen
        name="home"
        options={{
          title: t('home'),
          tabBarIcon: ({ focused }) => (
            <TabIcon emoji="🏠" focused={focused} />
          ),
        }}
      />
      <Tabs.Screen
        name="live"
        options={{
          title: t('live') || 'Live',
          tabBarIcon: ({ focused }) => (
            <TabIcon emoji="📺" focused={focused} />
          ),
        }}
      />
      <Tabs.Screen
        name="create"
        options={{
          title: '',
          tabBarIcon: () => (
            <View style={styles.createButton}>
              <View style={styles.createGradient}>
                <Text style={styles.createText}>+</Text>
              </View>
            </View>
          ),
          tabBarLabel: () => null,
        }}
      />
      <Tabs.Screen
        name="market"
        options={{
          title: t('market') || 'Market',
          tabBarIcon: ({ focused }) => (
            <TabIcon emoji="🛍️" focused={focused} />
          ),
        }}
      />
      <Tabs.Screen
        name="profile"
        options={{
          title: t('profile'),
          tabBarIcon: ({ focused }) => (
            <TabIcon emoji="👤" focused={focused} />
          ),
        }}
      />
      {/* Hidden tabs — accessible via router.push */}
      <Tabs.Screen name="notifications" options={{ href: null }} />
      <Tabs.Screen name="settings" options={{ href: null }} />
      <Tabs.Screen name="search" options={{ href: null }} />
    </Tabs>
  );
}

function TabIcon({ emoji, focused }: { emoji: string; focused: boolean }) {
  return (
    <Text style={{ fontSize: 20, opacity: focused ? 1 : 0.6 }}>
      {emoji}
    </Text>
  );
}

const styles = StyleSheet.create({
  createButton: {
    position: 'absolute',
    top: -20,
    width: 52,
    height: 52,
    borderRadius: 16,
    borderWidth: 4,
    borderColor: '#FFFFFF',
    overflow: 'hidden',
  },
  createGradient: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: colors.kin.purple,
    borderRadius: 12,
  },
  createText: {
    fontSize: 28,
    fontWeight: '300',
    color: '#FFFFFF',
    lineHeight: 32,
  },
});
