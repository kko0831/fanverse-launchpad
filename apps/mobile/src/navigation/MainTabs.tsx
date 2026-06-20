import { createBottomTabNavigator } from "@react-navigation/bottom-tabs";
import React from "react";
import { Text } from "react-native";
import CommunityStack from "./CommunityStack";
import FeedStack from "./FeedStack";
import MembershipStack from "./MembershipStack";
import MessagesStack from "./MessagesStack";
import MyStack from "./MyStack";
import type { MainTabParamList } from "./types";

const Tab = createBottomTabNavigator<MainTabParamList>();

function icon(label: string) {
  return <Text style={{ fontSize: 18 }}>{label}</Text>;
}

export default function MainTabs() {
  return (
    <Tab.Navigator screenOptions={{ headerShown: false }}>
      <Tab.Screen
        name="FeedTab"
        component={FeedStack}
        options={{ title: "홈", tabBarIcon: () => icon("🏠") }}
      />
      <Tab.Screen
        name="CommunityTab"
        component={CommunityStack}
        options={{ title: "커뮤니티", tabBarIcon: () => icon("💬") }}
      />
      <Tab.Screen
        name="MessagesTab"
        component={MessagesStack}
        options={{ title: "메시지", tabBarIcon: () => icon("✉️") }}
      />
      <Tab.Screen
        name="MembershipTab"
        component={MembershipStack}
        options={{ title: "멤버십", tabBarIcon: () => icon("⭐") }}
      />
      <Tab.Screen
        name="MyTab"
        component={MyStack}
        options={{ title: "마이", tabBarIcon: () => icon("👤") }}
      />
    </Tab.Navigator>
  );
}
