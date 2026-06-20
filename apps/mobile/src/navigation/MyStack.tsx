import { createNativeStackNavigator } from "@react-navigation/native-stack";
import React from "react";
import MyProfileScreen from "../screens/my/MyProfileScreen";
import NotificationSettingsScreen from "../screens/my/NotificationSettingsScreen";
import type { MyStackParamList } from "./types";

const Stack = createNativeStackNavigator<MyStackParamList>();

export default function MyStack() {
  return (
    <Stack.Navigator>
      <Stack.Screen
        name="MyProfile"
        component={MyProfileScreen}
        options={{ title: "마이" }}
      />
      <Stack.Screen
        name="NotificationSettings"
        component={NotificationSettingsScreen}
        options={{ title: "알림 설정" }}
      />
    </Stack.Navigator>
  );
}
