import Link from "next/link";
import { AuthFeatureGrid } from "../components/auth/auth-feature-grid";
import { AuthShell } from "../components/auth/auth-shell";
import { AuthStepList } from "../components/auth/auth-step-list";
import { LandingHero } from "../components/auth/landing-hero";
import { authTheme } from "../components/auth/theme";

const flow = [
  "로그인 전 랜딩에서 서비스 가치를 확인한다.",
  "이메일 또는 소셜 계정으로 로그인한다.",
  "약관 동의와 프로필 입력을 완료한다.",
  "관심 아티스트를 선택하고 해당 페이지로 이동한다.",
  "공식 콘텐츠, 게시글, 댓글, 공지를 확인한다.",
] as const;

const features = [
  {
    title: "공통 인증",
    description:
      "이메일 로그인과 소셜 로그인을 모두 지원하고, 최초 가입 후 온보딩으로 이어집니다.",
  },
  {
    title: "아티스트 허브",
    description:
      "선택한 아티스트 페이지에서 공식 콘텐츠, 게시글, 댓글, 공지를 한 번에 봅니다.",
  },
  {
    title: "향후 확장",
    description:
      "아티스트 DM과 공식 굿즈/앨범 쇼핑몰을 같은 서비스 안에서 확장할 수 있습니다.",
  },
] as const;

const routes = [
  ["/login", "Login"],
  ["/signup", "Sign Up"],
  ["/fan/feed", "Home Feed"],
  ["/fan/community", "Community List"],
  ["/fan/community/new", "Write Post"],
  ["/fan/messages", "Artist Message Inbox"],
  ["/fan/membership", "Membership Plan"],
  ["/fan/membership/status", "Subscription Status"],
  ["/fan/me", "My Profile"],
  ["/fan/me/notifications", "Notification Settings"],
] as const;

export default function WebHomePage() {
  return (
    <main
      style={{
        fontFamily: "system-ui, -apple-system, Segoe UI, sans-serif",
        padding: 24,
        maxWidth: 1200,
        margin: "0 auto",
        display: "grid",
        gap: 24,
        background: authTheme.palette.accentSoft,
      }}
    >
      <LandingHero
        title="공통 인증부터 아티스트 허브, 공지, 커뮤니티까지 이어지는 통합 팬 서비스"
        description="이 서비스는 로그인 전 초기화면을 시작점으로, 아티스트 선택과 진입, 공식 콘텐츠, 게시글, 참여 이벤트 공지를 자연스럽게 연결합니다."
      />

      <AuthFeatureGrid items={features} />

      <div
        style={{
          display: "grid",
          gridTemplateColumns: "repeat(auto-fit, minmax(280px, 1fr))",
          gap: 24,
        }}
      >
        <AuthShell
          kicker="MVP 흐름"
          title="로그인 전부터 아티스트 페이지까지"
          description="초기 화면에서 가입과 선택이 자연스럽게 이어지도록 만든 구조입니다."
        >
          <AuthStepList steps={[...flow]} />
        </AuthShell>

        <AuthShell
          kicker="개발용 진입점"
          title="현재 존재하는 라우트"
          description="화면별로 연결된 페이지를 빠르게 열어볼 수 있는 개발용 링크입니다."
        >
          <ul style={{ margin: 0, paddingLeft: 18, display: "grid", gap: 10 }}>
            {routes.map(([href, label]) => (
              <li key={href}>
                <Link
                  href={href}
                  style={{ color: authTheme.palette.ink, fontWeight: 700 }}
                >
                  {label}
                </Link>
              </li>
            ))}
          </ul>
        </AuthShell>
      </div>
    </main>
  );
}
