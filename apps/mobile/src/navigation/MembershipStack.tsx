import { createNativeStackNavigator } from "@react-navigation/native-stack";
import React from "react";
import MembershipPlanScreen from "../screens/membership/MembershipPlanScreen";
import MembershipStatusScreen from "../screens/membership/MembershipStatusScreen";
import type { MembershipStackParamList } from "./types";

const Stack = createNativeStackNavigator<MembershipStackParamList>();

export default function MembershipStack() {
  return (
    <Stack.Navigator>
      <Stack.Screen
        name="MembershipPlan"
        component={MembershipPlanScreen}
        options={{ title: "멤버십" }}
      />
      <Stack.Screen
        name="MembershipStatus"
        component={MembershipStatusScreen}
        options={{ title: "구독 상태" }}
      />
    </Stack.Navigator>
  );
}
