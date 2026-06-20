import { createNativeStackNavigator } from "@react-navigation/native-stack";
import React from "react";
import CommunityListScreen from "../screens/community/CommunityListScreen";
import PostDetailScreen from "../screens/community/PostDetailScreen";
import WritePostScreen from "../screens/community/WritePostScreen";
import type { CommunityStackParamList } from "./types";

const Stack = createNativeStackNavigator<CommunityStackParamList>();

export default function CommunityStack() {
  return (
    <Stack.Navigator>
      <Stack.Screen
        name="CommunityList"
        component={CommunityListScreen}
        options={{ title: "커뮤니티" }}
      />
      <Stack.Screen
        name="PostDetail"
        component={PostDetailScreen}
        options={{ title: "게시글" }}
      />
      <Stack.Screen
        name="WritePost"
        component={WritePostScreen}
        options={{ title: "글 작성" }}
      />
    </Stack.Navigator>
  );
}
