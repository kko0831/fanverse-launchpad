import { StatusBar } from "expo-status-bar";
import { useMemo, useState } from "react";
import { Pressable, SafeAreaView, ScrollView, Text, View } from "react-native";

type MobileScreenKey =
  | "login"
  | "signup"
  | "feed"
  | "community-list"
  | "community-detail"
  | "community-write"
  | "message-inbox"
  | "message-detail"
  | "membership"
  | "membership-status"
  | "my-profile"
  | "notification-settings";

const screenLabels: Array<{
  key: MobileScreenKey;
  label: string;
  description: string;
}> = [
  { key: "login", label: "Login", description: "이메일/소셜 OAuth" },
  { key: "signup", label: "Sign Up", description: "기본 프로필 생성" },
  {
    key: "feed",
    label: "Home Feed",
    description: "아티스트 포스트 + 커뮤니티 하이라이트",
  },
  {
    key: "community-list",
    label: "Community List",
    description: "게시글 목록",
  },
  {
    key: "community-detail",
    label: "Post Detail",
    description: "댓글/좋아요/신고",
  },
  {
    key: "community-write",
    label: "Write Post",
    description: "커뮤니티 글 작성",
  },
  {
    key: "message-inbox",
    label: "Artist Message Inbox",
    description: "구독자 메시지 수신함",
  },
  {
    key: "message-detail",
    label: "Message Detail",
    description: "메시지 열람/읽음",
  },
  {
    key: "membership",
    label: "Membership Plan",
    description: "플랜 선택/결제 진입",
  },
  {
    key: "membership-status",
    label: "Subscription Status",
    description: "구독 상태 확인",
  },
  { key: "my-profile", label: "My Profile", description: "프로필 관리" },
  {
    key: "notification-settings",
    label: "Notification Settings",
    description: "알림 설정",
  },
];

export default function App() {
  const [screen, setScreen] = useState<MobileScreenKey>("feed");

  const current = useMemo(() => {
    return screenLabels.find((item) => item.key === screen);
  }, [screen]);

  return (
    <SafeAreaView style={{ flex: 1, backgroundColor: "#ffffff" }}>
      <View style={{ paddingHorizontal: 16, paddingTop: 20, paddingBottom: 8 }}>
        <Text style={{ fontSize: 24, fontWeight: "700" }}>
          Fanverse Mobile IA
        </Text>
        <Text style={{ color: "#555", marginTop: 6 }}>
          문서 기준 MVP 화면 구조 프로토타입
        </Text>
      </View>

      <ScrollView
        horizontal
        contentContainerStyle={{ paddingHorizontal: 12, paddingBottom: 8 }}
      >
        {screenLabels.map((item) => {
          const active = item.key === screen;
          return (
            <Pressable
              key={item.key}
              onPress={() => setScreen(item.key)}
              style={{
                marginHorizontal: 4,
                borderRadius: 999,
                paddingVertical: 8,
                paddingHorizontal: 12,
                backgroundColor: active ? "#111" : "#eee",
              }}
            >
              <Text style={{ color: active ? "#fff" : "#111", fontSize: 12 }}>
                {item.label}
              </Text>
            </Pressable>
          );
        })}
      </ScrollView>

      <View
        style={{
          flex: 1,
          margin: 16,
          borderWidth: 1,
          borderColor: "#ddd",
          borderRadius: 12,
          padding: 16,
        }}
      >
        <Text style={{ fontSize: 18, fontWeight: "700" }}>
          {current?.label}
        </Text>
        <Text style={{ marginTop: 8, color: "#555" }}>
          {current?.description}
        </Text>
        <Text style={{ marginTop: 16 }}>
          이후 단계에서 React Navigation 기반 실제 스택/탭 구조로 전환 예정.
        </Text>
      </View>
      <StatusBar style="auto" />
    </SafeAreaView>
  );
}
