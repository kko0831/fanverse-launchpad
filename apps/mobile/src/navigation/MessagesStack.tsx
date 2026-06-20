import { createNativeStackNavigator } from "@react-navigation/native-stack";
import React from "react";
import MessageDetailScreen from "../screens/messages/MessageDetailScreen";
import MessageInboxScreen from "../screens/messages/MessageInboxScreen";
import type { MessagesStackParamList } from "./types";

const Stack = createNativeStackNavigator<MessagesStackParamList>();

export default function MessagesStack() {
  return (
    <Stack.Navigator>
      <Stack.Screen
        name="MessageInbox"
        component={MessageInboxScreen}
        options={{ title: "아티스트 메시지" }}
      />
      <Stack.Screen
        name="MessageDetail"
        component={MessageDetailScreen}
        options={{ title: "메시지" }}
      />
    </Stack.Navigator>
  );
}
