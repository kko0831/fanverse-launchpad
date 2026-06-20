import type { NativeStackScreenProps } from "@react-navigation/native-stack";
import React from "react";
import { ScrollView, StyleSheet, Text } from "react-native";
import type { MessagesStackParamList } from "../../navigation/types";

type Props = NativeStackScreenProps<MessagesStackParamList, "MessageDetail">;

export default function MessageDetailScreen({ route }: Props) {
  const { messageId } = route.params;
  return (
    <ScrollView contentContainerStyle={styles.container}>
      <Text style={styles.id}>Message ID: {messageId}</Text>
      <Text style={styles.body}>
        아티스트의 메시지 본문이 여기에 표시됩니다. 구독자 전용 메시지이며 읽음
        처리가 자동으로 기록됩니다.
      </Text>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: { padding: 24 },
  id: { fontSize: 11, color: "#aaa", marginBottom: 12 },
  body: { fontSize: 16, lineHeight: 26, color: "#222" },
});
