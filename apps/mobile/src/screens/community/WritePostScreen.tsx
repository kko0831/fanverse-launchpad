import type { NativeStackScreenProps } from "@react-navigation/native-stack";
import React, { useState } from "react";
import { Pressable, StyleSheet, Text, TextInput, View } from "react-native";
import type { CommunityStackParamList } from "../../navigation/types";

type Props = NativeStackScreenProps<CommunityStackParamList, "WritePost">;

export default function WritePostScreen({ navigation }: Props) {
  const [body, setBody] = useState("");

  return (
    <View style={styles.container}>
      <TextInput
        style={styles.input}
        placeholder="오늘 어떤 이야기를 나눌까요?"
        multiline
        value={body}
        onChangeText={setBody}
      />
      <Pressable
        style={[styles.btn, !body.trim() && styles.btnDisabled]}
        disabled={!body.trim()}
        onPress={() => navigation.goBack()}
      >
        <Text style={styles.btnText}>게시하기</Text>
      </Pressable>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, padding: 16 },
  input: {
    flex: 1,
    fontSize: 16,
    textAlignVertical: "top",
    backgroundColor: "#f5f5f5",
    borderRadius: 10,
    padding: 14,
    marginBottom: 12,
  },
  btn: {
    backgroundColor: "#111",
    borderRadius: 8,
    padding: 14,
    alignItems: "center",
  },
  btnDisabled: { backgroundColor: "#ccc" },
  btnText: { color: "#fff", fontWeight: "600" },
});
