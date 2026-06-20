import { createNativeStackNavigator } from "@react-navigation/native-stack";
import React, { useState } from "react";
import AuthStack from "./AuthStack";
import MainTabs from "./MainTabs";
import type { RootStackParamList } from "./types";

const Root = createNativeStackNavigator<RootStackParamList>();

export default function AppNavigator() {
  // TODO: 실제 인증 상태는 auth 모듈/context로 관리 예정
  const [isAuthenticated] = useState(false);

  return (
    <Root.Navigator screenOptions={{ headerShown: false }}>
      {isAuthenticated ? (
        <Root.Screen name="Main" component={MainTabs} />
      ) : (
        <Root.Screen name="Auth" component={AuthStack} />
      )}
    </Root.Navigator>
  );
}
