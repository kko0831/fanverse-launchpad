"use client";

import Link from "next/link";
import { useRouter, useSearchParams } from "next/navigation";
import { FormEvent, useEffect, useMemo, useState } from "react";

const API_BASE_URL =
  process.env.NEXT_PUBLIC_API_BASE_URL ?? "http://localhost:4000/api";

type LoginPayload = {
  ok?: boolean;
  message?: string;
  user?: {
    role?: string;
  };
};

export default function AdminLoginPage() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [isBootstrapLoading, setIsBootstrapLoading] = useState(true);
  const [bootstrapError, setBootstrapError] = useState<string | null>(null);

  const nextPath = useMemo(() => {
    const next = searchParams.get("next");
    if (!next || !next.startsWith("/")) {
      return "/dashboard";
    }

    return next;
  }, [searchParams]);

  useEffect(() => {
    let isMounted = true;

    async function checkBootstrapStatus() {
      try {
        const response = await fetch(`${API_BASE_URL}/auth/bootstrap-status`, {
          cache: "no-store",
          credentials: "include",
        });

        if (!response.ok) {
          throw new Error("BOOTSTRAP_STATUS_FETCH_FAILED");
        }

        const payload = (await response.json()) as { hasAdmin?: boolean };
        if (!isMounted) {
          return;
        }

        setBootstrapError(null);
        if (payload.hasAdmin === false) {
          router.replace("/");
          return;
        }
      } catch {
        if (!isMounted) {
          return;
        }

        setBootstrapError(
          "초기 상태를 확인할 수 없습니다. API/CORS 상태를 확인해 주세요.",
        );
      } finally {
        if (isMounted) {
          setIsBootstrapLoading(false);
        }
      }
    }

    checkBootstrapStatus();

    return () => {
      isMounted = false;
    };
  }, [router]);

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();

    if (!email || !password) {
      setError("이메일과 비밀번호를 입력해 주세요.");
      return;
    }

    setIsSubmitting(true);
    setError(null);

    try {
      const response = await fetch(`${API_BASE_URL}/auth/email/login`, {
        method: "POST",
        credentials: "include",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({ email, password }),
      });

      const payload = (await response.json()) as LoginPayload;

      if (!response.ok || payload.ok === false) {
        setError(payload.message ?? "로그인에 실패했습니다.");
        return;
      }

      if (payload.user?.role !== "ADMIN") {
        await fetch(`${API_BASE_URL}/auth/logout`, {
          method: "POST",
          credentials: "include",
          headers: {
            "Content-Type": "application/json",
          },
          body: JSON.stringify({}),
        });
        setError("운영 콘솔 접근 권한이 없는 계정입니다.");
        return;
      }

      router.replace(nextPath);
    } catch {
      setError(
        "API 서버와 연결할 수 없습니다. CORS/서버 상태를 확인해 주세요.",
      );
    } finally {
      setIsSubmitting(false);
    }
  }

  return (
    <main
      style={{
        fontFamily: "'Segoe UI', sans-serif",
        minHeight: "100vh",
        background:
          "radial-gradient(circle at 10% 0%, #1d4ed8 0%, transparent 40%), #0b1020",
        color: "#e6edff",
        display: "grid",
        placeItems: "center",
        padding: 20,
      }}
    >
      <section
        style={{
          width: "100%",
          maxWidth: 460,
          borderRadius: 20,
          border: "1px solid rgba(148, 163, 184, 0.25)",
          background: "rgba(17, 24, 39, 0.9)",
          padding: 24,
          boxShadow: "0 24px 40px rgba(0, 0, 0, 0.35)",
          display: "grid",
          gap: 14,
        }}
      >
        <p
          style={{
            margin: 0,
            letterSpacing: "0.16em",
            textTransform: "uppercase",
            fontSize: 12,
            color: "#93c5fd",
            fontWeight: 700,
          }}
        >
          Admin Access
        </p>
        <h1 style={{ margin: 0, fontSize: 28, lineHeight: 1.24 }}>
          관리자 로그인
        </h1>
        <p style={{ margin: 0, color: "#cbd5e1", lineHeight: 1.7 }}>
          관리자 계정은 초대 또는 시드로 등록한 뒤 사용합니다. 아직 계정이
          없다면 API seed 또는 DB에서 role=`ADMIN` 계정을 먼저 생성해 주세요.
        </p>

        {isBootstrapLoading ? (
          <div
            style={{
              borderRadius: 12,
              border: "1px solid rgba(148, 163, 184, 0.3)",
              background: "rgba(30, 41, 59, 0.7)",
              padding: "12px 14px",
              color: "#dbeafe",
              fontSize: 13,
              lineHeight: 1.6,
            }}
          >
            초기 관리자 계정 상태를 확인하는 중입니다...
          </div>
        ) : null}

        {bootstrapError ? (
          <div
            style={{
              borderRadius: 12,
              border: "1px solid rgba(248, 113, 113, 0.4)",
              background: "rgba(127, 29, 29, 0.35)",
              padding: "10px 12px",
              color: "#fecaca",
              fontSize: 13,
              lineHeight: 1.6,
            }}
          >
            {bootstrapError}
          </div>
        ) : null}

        <form onSubmit={handleSubmit} style={{ display: "grid", gap: 12 }}>
          <label style={{ display: "grid", gap: 6, fontWeight: 600 }}>
            이메일
            <input
              type="email"
              autoComplete="email"
              value={email}
              onChange={(event) => setEmail(event.target.value)}
              style={inputStyle}
              placeholder="admin@example.com"
              disabled={isBootstrapLoading}
            />
          </label>
          <label style={{ display: "grid", gap: 6, fontWeight: 600 }}>
            비밀번호
            <input
              type="password"
              autoComplete="current-password"
              value={password}
              onChange={(event) => setPassword(event.target.value)}
              style={inputStyle}
              placeholder="비밀번호 입력"
              disabled={isBootstrapLoading}
            />
          </label>

          <button
            type="submit"
            style={buttonStyle}
            disabled={isSubmitting || isBootstrapLoading}
          >
            {isSubmitting ? "로그인 중..." : "관리자 로그인"}
          </button>
        </form>

        {error ? (
          <div
            style={{
              borderRadius: 12,
              border: "1px solid rgba(248, 113, 113, 0.4)",
              background: "rgba(127, 29, 29, 0.35)",
              padding: "10px 12px",
              color: "#fecaca",
              fontSize: 13,
              lineHeight: 1.6,
            }}
          >
            {error}
          </div>
        ) : null}

        <div style={{ display: "flex", gap: 10, flexWrap: "wrap" }}>
          <Link
            href="/"
            style={{
              borderRadius: 10,
              background: "#2563eb",
              color: "#fff",
              padding: "10px 14px",
              textDecoration: "none",
              fontWeight: 700,
            }}
          >
            초기 콘솔 홈으로
          </Link>
          <a
            href="http://localhost:4000/api/auth/bootstrap-status"
            target="_blank"
            rel="noreferrer"
            style={{
              borderRadius: 10,
              border: "1px solid rgba(148, 163, 184, 0.45)",
              color: "#dbeafe",
              padding: "10px 14px",
              textDecoration: "none",
              fontWeight: 700,
            }}
          >
            bootstrap-status 확인
          </a>
          <a
            href="http://localhost:3000/login"
            style={{
              borderRadius: 10,
              border: "1px solid rgba(148, 163, 184, 0.45)",
              color: "#dbeafe",
              padding: "10px 14px",
              textDecoration: "none",
              fontWeight: 700,
            }}
          >
            팬 로그인 확인
          </a>
        </div>
      </section>
    </main>
  );
}

const inputStyle = {
  borderRadius: 10,
  border: "1px solid rgba(148, 163, 184, 0.5)",
  background: "rgba(15, 23, 42, 0.78)",
  color: "#e2e8f0",
  padding: "10px 12px",
  outline: "none",
} as const;

const buttonStyle = {
  borderRadius: 10,
  border: 0,
  background: "#2563eb",
  color: "#fff",
  padding: "11px 14px",
  fontWeight: 700,
  cursor: "pointer",
} as const;
