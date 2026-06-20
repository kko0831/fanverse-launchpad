import type { NativeStackScreenProps } from "@react-navigation/native-stack";
import React from "react";
import { Pressable, ScrollView, StyleSheet, Text, View } from "react-native";
import type { MessagesStackParamList } from "../../navigation/types";

type Props = NativeStackScreenProps<MessagesStackParamList, "MessageInbox">;

const STUB_MESSAGES = [
  {
    id: "msg_001",
    preview: "오늘도 열심히 응원해줘서 고마워요 💌",
    isRead: false,
    sentAt: "2026-06-14",
  },
  {
    id: "msg_002",
    preview: "콘서트에서 만나요! 기대하고 있어요.",
    isRead: true,
    sentAt: "2026-06-12",
  },
  {
    id: "msg_003",
    preview: "새 앨범 작업 중이에요. 곧 소식 전할게요.",
    isRead: true,
    sentAt: "2026-06-10",
  },
];

export default function MessageInboxScreen({ navigation }: Props) {
  return (
    <ScrollView contentContainerStyle={styles.container}>
      {STUB_MESSAGES.map((msg) => (
        <Pressable
          key={msg.id}
          style={[styles.card, !msg.isRead && styles.cardUnread]}
          onPress={() =>
            navigation.navigate("MessageDetail", { messageId: msg.id })
          }
        >
          {!msg.isRead && <View style={styles.dot} />}
          <Text style={styles.preview}>{msg.preview}</Text>
          <Text style={styles.date}>{msg.sentAt}</Text>
        </Pressable>
      ))}
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: { padding: 16, gap: 10 },
  card: {
    backgroundColor: "#f5f5f5",
    borderRadius: 10,
    padding: 16,
    position: "relative",
  },
  cardUnread: {
    backgroundColor: "#fff8e1",
    borderLeftWidth: 3,
    borderLeftColor: "#f5a623",
  },
  dot: {
    position: "absolute",
    top: 12,
    right: 12,
    width: 8,
    height: 8,
    borderRadius: 4,
    backgroundColor: "#f5a623",
  },
  preview: { fontSize: 14, marginBottom: 6 },
  date: { fontSize: 11, color: "#999" },
});
