import type { NativeStackScreenProps } from "@react-navigation/native-stack";
import React from "react";
import { Pressable, ScrollView, StyleSheet, Text, View } from "react-native";
import type { CommunityStackParamList } from "../../navigation/types";

type Props = NativeStackScreenProps<CommunityStackParamList, "CommunityList">;

const STUB_POSTS = [
  { id: "post_001", title: "오늘 콘서트 후기 공유해요", likeCount: 142 },
  { id: "post_002", title: "신곡 들었는데 진짜 최고...", likeCount: 87 },
  { id: "post_003", title: "팬미팅 응모 팁 알려드려요", likeCount: 63 },
];

export default function CommunityListScreen({ navigation }: Props) {
  return (
    <ScrollView contentContainerStyle={styles.container}>
      <Pressable
        style={styles.writeBtn}
        onPress={() => navigation.navigate("WritePost")}
      >
        <Text style={styles.writeBtnText}>+ 글 작성</Text>
      </Pressable>
      {STUB_POSTS.map((post) => (
        <Pressable
          key={post.id}
          style={styles.card}
          onPress={() => navigation.navigate("PostDetail", { postId: post.id })}
        >
          <Text style={styles.title}>{post.title}</Text>
          <Text style={styles.meta}>❤️ {post.likeCount}</Text>
        </Pressable>
      ))}
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: { padding: 16, gap: 10 },
  writeBtn: {
    backgroundColor: "#111",
    borderRadius: 8,
    padding: 12,
    alignItems: "center",
    marginBottom: 8,
  },
  writeBtnText: { color: "#fff", fontWeight: "600" },
  card: { backgroundColor: "#f5f5f5", borderRadius: 10, padding: 16 },
  title: { fontSize: 15, fontWeight: "600" },
  meta: { color: "#888", marginTop: 4, fontSize: 12 },
});
