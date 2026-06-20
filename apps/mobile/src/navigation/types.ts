import type { BottomTabScreenProps } from "@react-navigation/bottom-tabs";
import type {
  CompositeScreenProps,
  NavigatorScreenParams,
} from "@react-navigation/native";
import type { NativeStackScreenProps } from "@react-navigation/native-stack";

// ─── Auth Stack ───────────────────────────────────────────────
export type AuthStackParamList = {
  Login: undefined;
  Signup: undefined;
};

// ─── Feed Stack ───────────────────────────────────────────────
export type FeedStackParamList = {
  Feed: undefined;
};

// ─── Community Stack ──────────────────────────────────────────
export type CommunityStackParamList = {
  CommunityList: undefined;
  PostDetail: { postId: string };
  WritePost: undefined;
};

// ─── Messages Stack ───────────────────────────────────────────
export type MessagesStackParamList = {
  MessageInbox: undefined;
  MessageDetail: { messageId: string };
};

// ─── Membership Stack ─────────────────────────────────────────
export type MembershipStackParamList = {
  MembershipPlan: undefined;
  MembershipStatus: undefined;
};

// ─── My Stack ─────────────────────────────────────────────────
export type MyStackParamList = {
  MyProfile: undefined;
  NotificationSettings: undefined;
};

// ─── Main Tabs ────────────────────────────────────────────────
export type MainTabParamList = {
  FeedTab: NavigatorScreenParams<FeedStackParamList>;
  CommunityTab: NavigatorScreenParams<CommunityStackParamList>;
  MessagesTab: NavigatorScreenParams<MessagesStackParamList>;
  MembershipTab: NavigatorScreenParams<MembershipStackParamList>;
  MyTab: NavigatorScreenParams<MyStackParamList>;
};

// ─── Root Stack ───────────────────────────────────────────────
export type RootStackParamList = {
  Auth: NavigatorScreenParams<AuthStackParamList>;
  Main: NavigatorScreenParams<MainTabParamList>;
};

// ─── Convenience screen props helpers ────────────────────────
export type RootStackScreenProps<T extends keyof RootStackParamList> =
  NativeStackScreenProps<RootStackParamList, T>;

export type MainTabScreenProps<T extends keyof MainTabParamList> =
  CompositeScreenProps<
    BottomTabScreenProps<MainTabParamList, T>,
    NativeStackScreenProps<RootStackParamList>
  >;
