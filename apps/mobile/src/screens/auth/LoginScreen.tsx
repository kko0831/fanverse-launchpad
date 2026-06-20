import type { NativeStackScreenProps } from "@react-navigation/native-stack";
import React from "react";
import { Pressable, StyleSheet, Text, View } from "react-native";
import type { AuthStackParamList } from "../../navigation/types";

type Props = NativeStackScreenProps<AuthStackParamList, "Login">;

export default function LoginScreen({ navigation }: Props) {
  return (
    <View style={styles.container}>
      <Text style={styles.title}>Fanverse</Text>
      <Text style={styles.sub}>이메일 또는 소셜 계정으로 로그인</Text>
      <Pressable style={styles.btn} onPress={() => {}}>
        <Text style={styles.btnText}>이메일로 로그인</Text>
      </Pressable>
      <Pressable onPress={() => navigation.navigate("Signup")}>
        <Text style={styles.link}>아직 계정이 없으신가요? 회원가입</Text>
      </Pressable>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
    padding: 24,
  },
  title: { fontSize: 32, fontWeight: "700", marginBottom: 8 },
  sub: { color: "#555", marginBottom: 32 },
  btn: {
    backgroundColor: "#111",
    borderRadius: 8,
    paddingVertical: 14,
    paddingHorizontal: 40,
    marginBottom: 16,
  },
  btnText: { color: "#fff", fontWeight: "600" },
  link: { color: "#555", textDecorationLine: "underline" },
});
