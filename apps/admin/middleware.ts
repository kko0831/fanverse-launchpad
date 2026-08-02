import { NextRequest, NextResponse } from "next/server";

const PROTECTED_PATHS = [
  "/dashboard",
  "/content",
  "/moderation",
  "/membership",
];

const API_BASE_URL =
  process.env.NEXT_PUBLIC_API_BASE_URL ?? "http://localhost:4000/api";

async function fetchBootstrapStatus() {
  try {
    const response = await fetch(`${API_BASE_URL}/auth/bootstrap-status`, {
      cache: "no-store",
    });

    if (!response.ok) {
      return null;
    }

    const data = (await response.json()) as { hasAdmin?: boolean };
    return data.hasAdmin === true;
  } catch {
    return null;
  }
}

export async function middleware(request: NextRequest) {
  const { pathname } = request.nextUrl;
  const role = request.cookies.get("fanverse_role")?.value;
  const refreshToken = request.cookies.get("fanverse_refresh_token")?.value;
  const hasAdmin = await fetchBootstrapStatus();

  const isProtectedPath = PROTECTED_PATHS.some(
    (path) => pathname === path || pathname.startsWith(`${path}/`),
  );

  if (pathname === "/") {
    if (hasAdmin === true) {
      return NextResponse.redirect(new URL("/login", request.url));
    }

    return NextResponse.next();
  }

  if (pathname === "/login") {
    if (hasAdmin === false) {
      return NextResponse.redirect(new URL("/", request.url));
    }

    return NextResponse.next();
  }

  if (!isProtectedPath) {
    return NextResponse.next();
  }

  if (hasAdmin === false) {
    return NextResponse.redirect(new URL("/", request.url));
  }

  if (!refreshToken) {
    return NextResponse.redirect(new URL("/login", request.url));
  }

  if (role !== "ADMIN") {
    return NextResponse.redirect(new URL("/login", request.url));
  }

  return NextResponse.next();
}

export const config = {
  matcher: [
    "/",
    "/login",
    "/dashboard/:path*",
    "/content/:path*",
    "/moderation/:path*",
    "/membership/:path*",
  ],
};
