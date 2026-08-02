"use client";

import Link from "next/link";
import { useMutation } from "@tanstack/react-query";
import { FormEvent, useMemo, useState } from "react";
import { useRouter } from "next/navigation";
import { AuthShell } from "../../components/auth/auth-shell";
import { loginByEmail, loginBySocial } from "../../components/auth/auth-api";

export default function LoginPage() {
  const router = useRouter();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState<string | null>(null);

  const loginMutation = useMutation({
    mutationFn: (input: { email: string; password: string }) =>
      loginByEmail(input.email, input.password),
    onSuccess: () => {
      router.push("/fan/membership");
    },
    onError: (mutationError: unknown) => {
      setError(
        mutationError instanceof Error
          ? mutationError.message
          : "로그인에 실패했습니다.",
      );
    },
  });

  const socialMutation = useMutation({
    mutationFn: (provider: "google" | "apple" | "kakao") =>
      loginBySocial(provider),
    onSuccess: () => {
      router.push("/fan/membership");
    },
    onError: (mutationError: unknown) => {
      setError(
        mutationError instanceof Error
          ? mutationError.message
          : "소셜 로그인에 실패했습니다.",
      );
    },
  });

  const validationError = useMemo(() => {
    if (!email || !password) {
      return "이메일과 비밀번호를 입력해주세요.";
    }

    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(email)) {
      return "이메일 형식이 올바르지 않습니다.";
    }

    if (password.length < 8) {
      return "비밀번호는 8자 이상이어야 합니다.";
    }

    return null;
  }, [email, password]);

  const handleSubmit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    if (validationError) {
      setError(validationError);
      return;
    }

    setError(null);
    await loginMutation.mutateAsync({ email, password });
  };

  const handleSocialLogin = async (provider: "google" | "apple" | "kakao") => {
    setError(null);
    await socialMutation.mutateAsync(provider);
  };

  const isSubmitting = loginMutation.isPending || socialMutation.isPending;

  return (
    <main className="min-h-screen px-6 py-10">
      <div className="mx-auto grid max-w-5xl gap-8 lg:grid-cols-[1.05fr_0.95fr]">
        <section className="flex flex-col justify-between rounded-shell border border-line bg-[linear-gradient(145deg,rgba(255,247,239,0.94),rgba(244,227,214,0.86))] p-8 shadow-card">
          <div>
            <p className="m-0 text-sm font-semibold uppercase tracking-[0.24em] text-muted">
              Fanverse Sign In
            </p>
            <h1 className="mb-4 mt-5 text-4xl font-semibold leading-tight text-ink sm:text-5xl">
              멤버십 팬 경험으로 바로 이어지는 로그인
            </h1>
            <p className="max-w-xl text-base leading-8 text-[#59483d]">
              이메일 로그인과 소셜 로그인을 하나의 진입점으로 묶고, 성공
              직후에는 관심 아티스트 선택과 멤버십 흐름으로 자연스럽게
              연결합니다.
            </p>
          </div>
          <div className="mt-10 grid gap-4 text-sm text-[#5b4a3f] sm:grid-cols-3">
            <div className="rounded-3xl border border-line bg-white/70 p-4">
              <p className="m-0 text-xs uppercase tracking-[0.22em] text-muted">
                Secure
              </p>
              <p className="mb-0 mt-2 leading-6">
                비밀번호는 bcrypt 해시로 저장됩니다.
              </p>
            </div>
            <div className="rounded-3xl border border-line bg-white/70 p-4">
              <p className="m-0 text-xs uppercase tracking-[0.22em] text-muted">
                Session
              </p>
              <p className="mb-0 mt-2 leading-6">
                refresh token은 httpOnly 쿠키로 유지됩니다.
              </p>
            </div>
            <div className="rounded-3xl border border-line bg-white/70 p-4">
              <p className="m-0 text-xs uppercase tracking-[0.22em] text-muted">
                Client
              </p>
              <p className="mb-0 mt-2 leading-6">
                화면 상태와 submit 흐름은 React Query로 관리합니다.
              </p>
            </div>
          </div>
        </section>

        <AuthShell
          kicker="공통 인증"
          title="이메일 또는 소셜 계정으로 로그인"
          description="로그인 후에는 프로필과 관심 아티스트 선택을 거쳐 아티스트 허브로 진입합니다."
        >
          <form className="grid gap-4" onSubmit={handleSubmit}>
            <label className="grid gap-2 text-sm font-semibold text-ink">
              이메일
              <input
                className="rounded-2xl border border-line bg-white/90 px-4 py-3 text-base outline-none transition focus:border-accent focus:ring-2 focus:ring-accent/20"
                type="email"
                autoComplete="email"
                placeholder="name@example.com"
                value={email}
                onChange={(event) => setEmail(event.target.value)}
              />
            </label>
            <label className="grid gap-2 text-sm font-semibold text-ink">
              비밀번호
              <input
                className="rounded-2xl border border-line bg-white/90 px-4 py-3 text-base outline-none transition focus:border-accent focus:ring-2 focus:ring-accent/20"
                type="password"
                autoComplete="current-password"
                placeholder="비밀번호 입력"
                value={password}
                onChange={(event) => setPassword(event.target.value)}
              />
            </label>
            <button
              type="submit"
              className="rounded-2xl bg-accent px-5 py-3.5 text-base font-semibold text-white transition hover:bg-[color:var(--accent-strong)] disabled:cursor-not-allowed disabled:opacity-60"
              disabled={isSubmitting}
            >
              {loginMutation.isPending ? "로그인 중..." : "이메일로 로그인"}
            </button>
          </form>
          <div className="mt-4 grid gap-3">
            <button
              className="rounded-2xl border border-line bg-white/80 px-5 py-3.5 text-base font-semibold text-ink transition hover:bg-white disabled:cursor-not-allowed disabled:opacity-60"
              onClick={() => handleSocialLogin("google")}
              disabled={isSubmitting}
            >
              {socialMutation.isPending && socialMutation.variables === "google"
                ? "Google 로그인 중..."
                : "Google로 계속하기"}
            </button>
            <button
              className="rounded-2xl border border-line bg-white/80 px-5 py-3.5 text-base font-semibold text-ink transition hover:bg-white disabled:cursor-not-allowed disabled:opacity-60"
              onClick={() => handleSocialLogin("apple")}
              disabled={isSubmitting}
            >
              {socialMutation.isPending && socialMutation.variables === "apple"
                ? "Apple 로그인 중..."
                : "Apple로 계속하기"}
            </button>
            <button
              className="rounded-2xl border border-line bg-white/80 px-5 py-3.5 text-base font-semibold text-ink transition hover:bg-white disabled:cursor-not-allowed disabled:opacity-60"
              onClick={() => handleSocialLogin("kakao")}
              disabled={isSubmitting}
            >
              {socialMutation.isPending && socialMutation.variables === "kakao"
                ? "Kakao 로그인 중..."
                : "Kakao로 계속하기"}
            </button>
          </div>
          {error ? (
            <p className="mb-0 mt-4 rounded-2xl border border-danger/10 bg-danger/5 px-4 py-3 text-sm font-medium text-danger">
              {error}
            </p>
          ) : null}
          <p className="mb-0 mt-5 text-sm text-[#6d594d]">
            처음 방문하셨다면 <Link href="/signup">회원가입</Link>으로
            시작하세요.
          </p>
        </AuthShell>
      </div>
    </main>
  );
}
