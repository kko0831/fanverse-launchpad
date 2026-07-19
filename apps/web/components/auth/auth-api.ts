export const AUTH_API_BASE_URL =
  process.env.NEXT_PUBLIC_API_BASE_URL ?? "http://localhost:4000/api";

export const ACCESS_TOKEN_STORAGE_KEY = "fanverse.access-token";

type ApiResult = {
  ok?: boolean;
  message?: string;
  [key: string]: unknown;
};

type AuthPayload = ApiResult & {
  accessToken?: string;
  user?: {
    id: string;
    email: string;
    nickname: string;
  };
};

function persistAccessToken(accessToken?: string) {
  if (typeof window === "undefined") {
    return;
  }

  if (accessToken) {
    window.localStorage.setItem(ACCESS_TOKEN_STORAGE_KEY, accessToken);
    return;
  }

  window.localStorage.removeItem(ACCESS_TOKEN_STORAGE_KEY);
}

export function getAccessToken() {
  if (typeof window === "undefined") {
    return null;
  }

  return window.localStorage.getItem(ACCESS_TOKEN_STORAGE_KEY);
}

async function parseJsonResponse(response: Response): Promise<ApiResult> {
  try {
    return (await response.json()) as ApiResult;
  } catch {
    return {};
  }
}

async function postAuth(path: string, body: Record<string, unknown>) {
  const response = await fetch(`${AUTH_API_BASE_URL}${path}`, {
    method: "POST",
    credentials: "include",
    headers: {
      "Content-Type": "application/json",
    },
    body: JSON.stringify(body),
  });

  const payload = await parseJsonResponse(response);

  if (!response.ok || payload.ok === false) {
    throw new Error(payload.message ?? "AUTH_REQUEST_FAILED");
  }

  return payload;
}

export function loginByEmail(email: string, password: string) {
  return postAuth("/auth/email/login", { email, password }).then((payload) => {
    persistAccessToken((payload as AuthPayload).accessToken);
    return payload as AuthPayload;
  });
}

export function loginBySocial(provider: "google" | "apple" | "kakao") {
  return postAuth("/auth/social/login", {
    provider,
    providerToken: `${provider}_token_${Date.now()}`,
  }).then((payload) => {
    persistAccessToken((payload as AuthPayload).accessToken);
    return payload as AuthPayload;
  });
}

export function signupByEmail(
  email: string,
  password: string,
  nickname: string,
) {
  return postAuth("/auth/signup", { email, password, nickname }).then(
    (payload) => {
      persistAccessToken((payload as AuthPayload).accessToken);
      return payload as AuthPayload;
    },
  );
}

export async function refreshAuthSession() {
  const response = await postAuth("/auth/refresh", {});
  persistAccessToken((response as AuthPayload).accessToken);
  return response as AuthPayload;
}

export async function logoutAuthSession() {
  await postAuth("/auth/logout", {});
  persistAccessToken(undefined);
}
