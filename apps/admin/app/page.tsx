"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { useEffect, useMemo, useState } from "react";

const routes = [
  ["/dashboard", "KPI Dashboard"],
  ["/content", "Content Operations"],
  ["/moderation", "Community Moderation"],
  ["/membership", "Membership Operations"],
] as const;

const API_BASE_URL =
  process.env.NEXT_PUBLIC_API_BASE_URL ?? "http://localhost:4000/api";

async function fetchBootstrapStatus() {
  const response = await fetch(`${API_BASE_URL}/auth/bootstrap-status`, {
    cache: "no-store",
  });

  if (!response.ok) {
    throw new Error("BOOTSTRAP_STATUS_FETCH_FAILED");
  }

  const payload = (await response.json()) as { hasAdmin?: boolean };
  return payload.hasAdmin === true;
}

export default function AdminHomePage() {
  const router = useRouter();
  const [isLoading, setIsLoading] = useState(true);
  const [hasAdmin, setHasAdmin] = useState<boolean | null>(null);
  const [error, setError] = useState<string | null>(null);

  const statusLabel = useMemo(() => {
    if (isLoading) {
      return "초기 관리자 계정 상태를 확인 중입니다...";
    }

    if (error) {
      return "상태 확인 실패. API 서버 연결 상태를 확인해 주세요.";
    }

    if (hasAdmin) {
      return "운영자 계정이 확인되었습니다. 로그인 화면으로 이동합니다.";
    }

    return "초기 관리자 계정이 아직 없습니다.";
  }, [error, hasAdmin, isLoading]);

  useEffect(() => {
    let isMounted = true;

    async function loadStatus() {
      try {
        const status = await fetchBootstrapStatus();
        if (!isMounted) {
          return;
        }

        setHasAdmin(status);
        setError(null);

        if (status) {
          router.replace("/login");
          return;
        }
      } catch {
        if (!isMounted) {
          return;
        }

        setError("API_UNREACHABLE");
      } finally {
        if (isMounted) {
          setIsLoading(false);
        }
      }
    }

    loadStatus();
    const intervalId = window.setInterval(loadStatus, 4000);

    return () => {
      isMounted = false;
      window.clearInterval(intervalId);
    };
  }, [router]);

  return (
    <main
      style={{
        fontFamily: "'Segoe UI', sans-serif",
        minHeight: "100vh",
        background:
          "radial-gradient(circle at 0% 0%, #1d4ed8 0%, transparent 38%), radial-gradient(circle at 100% 100%, #312e81 0%, transparent 38%), #0b1020",
        color: "#e6edff",
        padding: 24,
      }}
    >
      <section
        style={{
          maxWidth: 980,
          margin: "0 auto",
          border: "1px solid rgba(148, 163, 184, 0.22)",
          borderRadius: 24,
          background: "rgba(17, 24, 39, 0.86)",
          backdropFilter: "blur(8px)",
          padding: 28,
          boxShadow: "0 28px 48px rgba(0, 0, 0, 0.32)",
        }}
      >
        <p
          style={{
            margin: 0,
            letterSpacing: "0.18em",
            textTransform: "uppercase",
            fontSize: 12,
            color: "#93c5fd",
            fontWeight: 700,
          }}
        >
          Fanverse Ops Console
        </p>
        <h1 style={{ margin: "14px 0 10px", fontSize: 38, lineHeight: 1.18 }}>
          관리자 전용 운영 콘솔
        </h1>
        <p style={{ margin: 0, color: "#c7d2fe", lineHeight: 1.7 }}>
          {statusLabel}
        </p>

        <div
          style={{ display: "flex", gap: 12, flexWrap: "wrap", marginTop: 20 }}
        >
          {!hasAdmin ? (
            <a
              href="http://localhost:4000/api/auth/bootstrap-status"
              target="_blank"
              rel="noreferrer"
              style={{
                borderRadius: 12,
                padding: "11px 16px",
                fontWeight: 700,
                background: "#2563eb",
                color: "#fff",
                textDecoration: "none",
              }}
            >
              상태 확인 API 열기
            </a>
          ) : (
            <Link
              href="/login"
              style={{
                borderRadius: 12,
                padding: "11px 16px",
                fontWeight: 700,
                background: "#2563eb",
                color: "#fff",
                textDecoration: "none",
              }}
            >
              관리자 로그인
            </Link>
          )}
          <a
            href="http://localhost:3000/login"
            style={{
              borderRadius: 12,
              padding: "11px 16px",
              fontWeight: 700,
              border: "1px solid rgba(148, 163, 184, 0.45)",
              color: "#dbeafe",
              textDecoration: "none",
            }}
          >
            팬 로그인 보기
          </a>
        </div>
        {!hasAdmin ? (
          <div
            style={{
              marginTop: 16,
              borderRadius: 14,
              border: "1px solid rgba(148, 163, 184, 0.3)",
              background: "rgba(30, 41, 59, 0.78)",
              padding: "12px 14px",
              color: "#dbeafe",
              fontSize: 13,
              lineHeight: 1.6,
            }}
          >
            ADMIN 계정이 없으면 `pnpm --filter @fanverse/api run seed:admin`
            로 계정을 먼저 생성한 뒤 이 페이지를 새로고침하세요.
          </div>
        ) : null}
      </section>

      <section
        style={{
          maxWidth: 980,
          margin: "18px auto 0",
          display: "grid",
          gridTemplateColumns: "repeat(auto-fit, minmax(210px, 1fr))",
          gap: 14,
        }}
      >
        {routes.map(([href, label]) => (
          <Link
            key={href}
            href={href}
            style={{
              borderRadius: 16,
              border: "1px solid rgba(148, 163, 184, 0.25)",
              background: "rgba(30, 41, 59, 0.72)",
              color: "#e2e8f0",
              padding: "16px 18px",
              textDecoration: "none",
              fontWeight: 700,
            }}
          >
            {label}
          </Link>
        ))}
      </section>
    </main>
  );
}
