import type { NativeStackScreenProps } from "@react-navigation/native-stack";
import React, { useState } from "react";
import { StyleSheet, Switch, Text, View } from "react-native";
import type { MyStackParamList } from "../../navigation/types";

type Props = NativeStackScreenProps<MyStackParamList, "NotificationSettings">;

export default function NotificationSettingsScreen(_props: Props) {
  const [artistMessage, setArtistMessage] = useState(true);
  const [communityReply, setCommunityReply] = useState(true);
  const [liveAlert, setLiveAlert] = useState(false);

  const rows = [
    {
      label: "아티스트 메시지",
      value: artistMessage,
      onChange: setArtistMessage,
    },
    {
      label: "커뮤니티 댓글 알림",
      value: communityReply,
      onChange: setCommunityReply,
    },
    { label: "라이브 시작 알림", value: liveAlert, onChange: setLiveAlert },
  ];

  return (
    <View style={styles.container}>
      {rows.map((row) => (
        <View key={row.label} style={styles.row}>
          <Text style={styles.label}>{row.label}</Text>
          <Switch value={row.value} onValueChange={row.onChange} />
        </View>
      ))}
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, padding: 24 },
  row: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    paddingVertical: 16,
    borderBottomWidth: 1,
    borderColor: "#eee",
  },
  label: { fontSize: 16 },
});
