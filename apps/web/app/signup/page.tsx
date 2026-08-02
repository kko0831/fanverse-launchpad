"use client";

import Link from "next/link";
import { useMutation } from "@tanstack/react-query";
import { FormEvent, useMemo, useState } from "react";
import { useRouter } from "next/navigation";
import { AuthShell } from "../../components/auth/auth-shell";
import { signupByEmail } from "../../components/auth/auth-api";

export default function SignupPage() {
  const router = useRouter();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [nickname, setNickname] = useState("");
  const [error, setError] = useState<string | null>(null);

  const signupMutation = useMutation({
    mutationFn: (input: {
      email: string;
      password: string;
      nickname: string;
    }) => signupByEmail(input.email, input.password, input.nickname),
    onSuccess: () => {
      router.push("/fan/membership");
    },
    onError: (mutationError: unknown) => {
      setError(
        mutationError instanceof Error
          ? mutationError.message
          : "회원가입에 실패했습니다.",
      );
    },
  });

  const validationError = useMemo(() => {
    if (!email || !password || !nickname) {
      return "이메일, 비밀번호, 닉네임을 모두 입력해주세요.";
    }

    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(email)) {
      return "이메일 형식이 올바르지 않습니다.";
    }

    if (password.length < 8) {
      return "비밀번호는 8자 이상이어야 합니다.";
    }

    if (nickname.trim().length < 2) {
      return "닉네임은 2자 이상이어야 합니다.";
    }

    return null;
  }, [email, nickname, password]);

  const handleSubmit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    if (validationError) {
      setError(validationError);
      return;
    }

    setError(null);
    await signupMutation.mutateAsync({
      email,
      password,
      nickname: nickname.trim(),
    });
  };

  return (
    <main className="min-h-screen px-6 py-10">
      <div className="mx-auto grid max-w-5xl gap-8 lg:grid-cols-[0.96fr_1.04fr]">
        <AuthShell
          kicker="회원가입"
          title="프로필을 만들고 관심 아티스트를 선택하세요"
          description="가입이 끝나면 바로 아티스트 허브로 이동하도록 설계된 온보딩 화면입니다."
        >
          <form className="grid gap-4" onSubmit={handleSubmit}>
            <label className="grid gap-2 text-sm font-semibold text-ink">
              이메일
              <input
                className="px-4 py-3 text-base transition border outline-none rounded-2xl border-line bg-white/90 focus:border-accent focus:ring-2 focus:ring-accent/20"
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
                className="px-4 py-3 text-base transition border outline-none rounded-2xl border-line bg-white/90 focus:border-accent focus:ring-2 focus:ring-accent/20"
                type="password"
                autoComplete="new-password"
                placeholder="비밀번호 입력"
                value={password}
                onChange={(event) => setPassword(event.target.value)}
              />
            </label>
            <label className="grid gap-2 text-sm font-semibold text-ink">
              닉네임
              <input
                className="px-4 py-3 text-base transition border outline-none rounded-2xl border-line bg-white/90 focus:border-accent focus:ring-2 focus:ring-accent/20"
                type="text"
                placeholder="닉네임 입력"
                value={nickname}
                onChange={(event) => setNickname(event.target.value)}
              />
            </label>
            <button
              type="submit"
              className="rounded-2xl bg-accent px-5 py-3.5 text-base font-semibold text-white transition hover:bg-[color:var(--accent-strong)] disabled:cursor-not-allowed disabled:opacity-60"
              disabled={signupMutation.isPending}
            >
              {signupMutation.isPending
                ? "가입 처리 중..."
                : "가입하고 시작하기"}
            </button>
          </form>
          {error ? (
            <p className="px-4 py-3 mt-4 mb-0 text-sm font-medium border rounded-2xl border-danger/10 bg-danger/5 text-danger">
              {error}
            </p>
          ) : null}
          <p className="mb-0 mt-5 text-sm text-[#6d594d]">
            이미 계정이 있나요? <Link href="/login">로그인으로 돌아가기</Link>
          </p>
        </AuthShell>

        <section className="flex flex-col justify-between rounded-shell border border-line bg-[linear-gradient(160deg,rgba(250,239,228,0.94),rgba(255,255,255,0.76))] p-8 shadow-card">
          <div>
            <p className="m-0 text-sm font-semibold uppercase tracking-[0.24em] text-muted">
              New Member Flow
            </p>
            <h1 className="mt-5 mb-4 text-4xl font-semibold leading-tight text-ink sm:text-5xl">
              가입 직후 바로 허브로 들어가는 온보딩
            </h1>
            <p className="max-w-xl text-base leading-8 text-[#59483d]">
              계정 생성과 세션 발급을 한 번에 처리하고, 성공 시에는 access
              token을 클라이언트에 저장한 뒤 멤버십 선택 화면으로 이동합니다.
            </p>
          </div>
          <div className="grid gap-4 mt-10">
            <div className="p-5 border rounded-3xl border-line bg-white/75">
              <p className="m-0 text-xs font-bold uppercase tracking-[0.2em] text-muted">
                Step 1
              </p>
              <p className="mb-0 mt-2 text-sm leading-6 text-[#5b4a3f]">
                `users`, `auth_accounts`, `user_profiles`가 함께 생성됩니다.
              </p>
            </div>
            <div className="p-5 border rounded-3xl border-line bg-white/75">
              <p className="m-0 text-xs font-bold uppercase tracking-[0.2em] text-muted">
                Step 2
              </p>
              <p className="mb-0 mt-2 text-sm leading-6 text-[#5b4a3f]">
                refresh token은 쿠키로 회전되고, access token은 브라우저
                storage에 보관됩니다.
              </p>
            </div>
            <div className="p-5 border rounded-3xl border-line bg-white/75">
              <p className="m-0 text-xs font-bold uppercase tracking-[0.2em] text-muted">
                Step 3
              </p>
              <p className="mb-0 mt-2 text-sm leading-6 text-[#5b4a3f]">
                이후 관심 아티스트 선택과 멤버십 구독 흐름으로 연결됩니다.
              </p>
            </div>
          </div>
        </section>
      </div>
    </main>
  );
}
