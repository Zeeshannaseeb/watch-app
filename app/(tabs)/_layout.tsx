import { Tabs } from "expo-router";
import React from "react";

import { HapticTab } from "@/components/haptic-tab";
import { IconSymbol } from "@/components/ui/icon-symbol";
import { Colors } from "@/constants/theme";
import { useColorScheme } from "@/hooks/use-color-scheme";

export default function TabLayout() {
  const colorScheme = useColorScheme();

  return (
    <Tabs
      screenOptions={{
        headerShown: false,
        tabBarButton: HapticTab,
        tabBarActiveTintColor: Colors[colorScheme ?? "light"].tint,

        tabBarStyle: {
          height: 50,
          borderTopWidth: 0,
          elevation: 10,
          backgroundColor: "#E9ECF2",
          borderRadius: 12,
          marginHorizontal: 10,
          marginBottom: 10,
        },

        // center items vertically
        tabBarItemStyle: {
          justifyContent: "center",
          alignItems: "center",
        },

        tabBarLabelStyle: {
          fontSize: 12,
          marginBottom: 0,
        },
      }}
    >
      <Tabs.Screen
        name="index"
        options={{
          title: "信息",
          tabBarIcon: ({ color }) => (
            <IconSymbol size={22} name="info.circle.fill" color={color} />
          ),
        }}
      />

      <Tabs.Screen
        name="create"
        options={{
          title: "创建",
          tabBarIcon: ({ color }) => (
            <IconSymbol size={22} name="plus.circle.fill" color={color} />
          ),
        }}
      />

      <Tabs.Screen
        name="plan"
        options={{
          title: "方案",
          tabBarIcon: ({ color }) => (
            <IconSymbol size={22} name="square.grid.2x2.fill" color={color} />
          ),
        }}
      />

      <Tabs.Screen
        name="profile"
        options={{
          title: "我的",
          tabBarIcon: ({ color }) => (
            <IconSymbol size={22} name="person.crop.circle.fill" color={color} />
          ),
        }}
      />
    </Tabs>
  );
}