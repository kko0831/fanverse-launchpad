import type { NativeStackScreenProps } from "@react-navigation/native-stack";
import React from "react";
import { ScrollView, StyleSheet, Text, View } from "react-native";
import type { CommunityStackParamList } from "../../navigation/types";

type Props = NativeStackScreenProps<CommunityStackParamList, "PostDetail">;

export default function PostDetailScreen({ route }: Props) {
  const { postId } = route.params;
  return (
    <ScrollView contentContainerStyle={styles.container}>
      <Text style={styles.id}>Post ID: {postId}</Text>
      <Text style={styles.body}>
        게시글 본문이 여기에 표시됩니다. 댓글, 좋아요, 신고 기능이 이 화면에
        구현될 예정입니다.
      </Text>
      <View style={styles.commentBox}>
        <Text style={styles.commentLabel}>댓글 3개</Text>
        {["좋아요!", "저도 그렇게 생각해요.", "공감합니다 🙌"].map((c, i) => (
          <Text key={i} style={styles.comment}>
            ∙ {c}
          </Text>
        ))}
      </View>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: { padding: 16 },
  id: { fontSize: 11, color: "#aaa", marginBottom: 8 },
  body: { fontSize: 16, lineHeight: 24, marginBottom: 24 },
  commentBox: { backgroundColor: "#f5f5f5", borderRadius: 10, padding: 12 },
  commentLabel: { fontWeight: "600", marginBottom: 8 },
  comment: { fontSize: 14, color: "#444", marginBottom: 4 },
});
