import { createNativeStackNavigator } from "@react-navigation/native-stack";
import React from "react";
import FeedScreen from "../screens/feed/FeedScreen";
import type { FeedStackParamList } from "./types";

const Stack = createNativeStackNavigator<FeedStackParamList>();

export default function FeedStack() {
  return (
    <Stack.Navigator>
      <Stack.Screen
        name="Feed"
        component={FeedScreen}
        options={{ title: "홈 피드" }}
      />
    </Stack.Navigator>
  );
}
