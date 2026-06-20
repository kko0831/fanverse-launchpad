import type { NativeStackScreenProps } from "@react-navigation/native-stack";
import React from "react";
import { Pressable, StyleSheet, Text, View } from "react-native";
import type { MyStackParamList } from "../../navigation/types";

type Props = NativeStackScreenProps<MyStackParamList, "MyProfile">;

export default function MyProfileScreen({ navigation }: Props) {
  return (
    <View style={styles.container}>
      <View style={styles.avatar}>
        <Text style={{ fontSize: 32 }}>👤</Text>
      </View>
      <Text style={styles.name}>팬 닉네임</Text>
      <Text style={styles.email}>fan@example.com</Text>
      <Pressable
        style={styles.row}
        onPress={() => navigation.navigate("NotificationSettings")}
      >
        <Text style={styles.rowText}>알림 설정</Text>
        <Text style={styles.chevron}>›</Text>
      </Pressable>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, padding: 24, alignItems: "center" },
  avatar: {
    width: 72,
    height: 72,
    borderRadius: 36,
    backgroundColor: "#eee",
    justifyContent: "center",
    alignItems: "center",
    marginBottom: 12,
  },
  name: { fontSize: 20, fontWeight: "700", marginBottom: 4 },
  email: { color: "#888", marginBottom: 32 },
  row: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    width: "100%",
    paddingVertical: 14,
    borderBottomWidth: 1,
    borderColor: "#eee",
  },
  rowText: { fontSize: 16 },
  chevron: { fontSize: 20, color: "#aaa" },
});
