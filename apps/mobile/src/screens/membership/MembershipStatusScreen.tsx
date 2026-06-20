import type { NativeStackScreenProps } from "@react-navigation/native-stack";
import React from "react";
import { StyleSheet, Text, View } from "react-native";
import type { MembershipStackParamList } from "../../navigation/types";

type Props = NativeStackScreenProps<
  MembershipStackParamList,
  "MembershipStatus"
>;

export default function MembershipStatusScreen(_props: Props) {
  return (
    <View style={styles.container}>
      <Text style={styles.label}>현재 구독 상태</Text>
      <View style={styles.badge}>
        <Text style={styles.badgeText}>ACTIVE</Text>
      </View>
      <Text style={styles.info}>플랜: Standard · 월 9,900원</Text>
      <Text style={styles.info}>구독 시작: 2026-06-01</Text>
      <Text style={styles.info}>다음 결제일: 2026-07-01</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, padding: 24 },
  label: { fontSize: 14, color: "#888", marginBottom: 12 },
  badge: {
    backgroundColor: "#e0f7e9",
    alignSelf: "flex-start",
    borderRadius: 6,
    paddingHorizontal: 12,
    paddingVertical: 6,
    marginBottom: 20,
  },
  badgeText: { color: "#2e7d32", fontWeight: "700" },
  info: { fontSize: 15, color: "#333", marginBottom: 8 },
});
