import type { NativeStackScreenProps } from "@react-navigation/native-stack";
import React from "react";
import { ScrollView, StyleSheet, Text, View } from "react-native";
import type { FeedStackParamList } from "../../navigation/types";

type Props = NativeStackScreenProps<FeedStackParamList, "Feed">;

const STUB_ITEMS = [
  {
    id: "1",
    type: "artist",
    label: "아티스트 포스트",
    body: "새 앨범 준비 중입니다. 곧 만나요! 🎶",
  },
  {
    id: "2",
    type: "community",
    label: "커뮤니티 인기글",
    body: "오늘 콘서트 다들 어떠셨나요?",
  },
  {
    id: "3",
    type: "artist",
    label: "아티스트 포스트",
    body: "비하인드 사진을 공개합니다.",
  },
];

export default function FeedScreen(_props: Props) {
  return (
    <ScrollView contentContainerStyle={styles.container}>
      {STUB_ITEMS.map((item) => (
        <View key={item.id} style={styles.card}>
          <Text style={styles.tag}>{item.label}</Text>
          <Text style={styles.body}>{item.body}</Text>
        </View>
      ))}
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: { padding: 16, gap: 12 },
  card: { backgroundColor: "#f5f5f5", borderRadius: 10, padding: 16 },
  tag: { fontSize: 11, color: "#888", marginBottom: 4 },
  body: { fontSize: 15 },
});
