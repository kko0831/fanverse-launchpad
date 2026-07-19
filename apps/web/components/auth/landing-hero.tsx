import Link from "next/link";
import { authTheme } from "./theme";

interface LandingHeroProps {
  title: string;
  description: string;
}

export function LandingHero({ title, description }: LandingHeroProps) {
  return (
    <section
      style={{
        padding: "72px 28px 44px",
        borderRadius: authTheme.radius.xl + 6,
        background: `linear-gradient(130deg, ${authTheme.palette.heroA} 0%, ${authTheme.palette.heroB} 55%, ${authTheme.palette.ink} 100%)`,
        color: authTheme.palette.paper,
        boxShadow: authTheme.shadow.hero,
      }}
    >
      <p
        style={{
          margin: 0,
          fontSize: 12,
          letterSpacing: 1.4,
          textTransform: "uppercase",
          color: "#d1d9e8",
        }}
      >
        Fanverse Launchpad
      </p>
      <h1
        style={{
          margin: "16px 0 12px",
          fontSize: 48,
          lineHeight: 1.1,
          maxWidth: 720,
        }}
      >
        {title}
      </h1>
      <p
        style={{
          margin: 0,
          maxWidth: 720,
          fontSize: 18,
          lineHeight: 1.7,
          color: "#e6ecf8",
        }}
      >
        {description}
      </p>
      <div
        style={{ display: "flex", gap: 12, flexWrap: "wrap", marginTop: 28 }}
      >
        <Link
          href="/login"
          style={{
            background: authTheme.palette.paper,
            color: authTheme.palette.ink,
            padding: "12px 18px",
            borderRadius: authTheme.radius.pill,
            fontWeight: 700,
          }}
        >
          로그인
        </Link>
        <Link
          href="/signup"
          style={{
            border: "1px solid rgba(255,255,255,0.28)",
            color: authTheme.palette.paper,
            padding: "12px 18px",
            borderRadius: authTheme.radius.pill,
            fontWeight: 700,
          }}
        >
          회원가입
        </Link>
      </div>
    </section>
  );
}
