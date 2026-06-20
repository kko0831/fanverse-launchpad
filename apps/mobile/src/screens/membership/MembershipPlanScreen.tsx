import type { NativeStackScreenProps } from "@react-navigation/native-stack";
import React from "react";
import { Pressable, StyleSheet, Text, View } from "react-native";
import type { MembershipStackParamList } from "../../navigation/types";

type Props = NativeStackScreenProps<MembershipStackParamList, "MembershipPlan">;

export default function MembershipPlanScreen({ navigation }: Props) {
  return (
    <View style={styles.container}>
      <Text style={styles.title}>멤버십 플랜</Text>
      <View style={styles.planCard}>
        <Text style={styles.planName}>Standard</Text>
        <Text style={styles.planPrice}>월 9,900원</Text>
        <Text style={styles.planDesc}>
          아티스트 독점 메시지 + 커뮤니티 배지 + 콘텐츠 우선 공개
        </Text>
      </View>
      <Pressable
        style={styles.btn}
        onPress={() => navigation.navigate("MembershipStatus")}
      >
        <Text style={styles.btnText}>구독하기</Text>
      </Pressable>
      <Pressable
        style={styles.statusBtn}
        onPress={() => navigation.navigate("MembershipStatus")}
      >
        <Text style={styles.statusBtnText}>내 구독 상태 확인</Text>
      </Pressable>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, padding: 24 },
  title: { fontSize: 22, fontWeight: "700", marginBottom: 24 },
  planCard: {
    backgroundColor: "#fff8e1",
    borderRadius: 12,
    padding: 20,
    marginBottom: 24,
  },
  planName: { fontSize: 18, fontWeight: "700", marginBottom: 4 },
  planPrice: {
    fontSize: 16,
    color: "#f5a623",
    fontWeight: "600",
    marginBottom: 8,
  },
  planDesc: { fontSize: 13, color: "#555", lineHeight: 20 },
  btn: {
    backgroundColor: "#111",
    borderRadius: 8,
    padding: 14,
    alignItems: "center",
    marginBottom: 12,
  },
  btnText: { color: "#fff", fontWeight: "600" },
  statusBtn: { padding: 14, alignItems: "center" },
  statusBtnText: { color: "#555", textDecorationLine: "underline" },
});
