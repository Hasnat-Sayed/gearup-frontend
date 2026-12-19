import { serverFetch } from "@/lib/api/server-fetch";
import type { LoginInput, LoginResult } from "@/types/user";

export async function login(input: LoginInput) {
  const { data } = await serverFetch<LoginResult>("/auth/login", {
    method: "POST",
    body: input,
  });
  return data;
}

// The backend reads the refresh token from a cookie, not from the body.
export async function refreshAccessToken(refreshToken: string) {
  const { data } = await serverFetch<{ accessToken: string }>(
    "/auth/refresh-token",
    { method: "POST", headers: { Cookie: `refreshToken=${refreshToken}` } },
  );
  return data.accessToken;
}

export async function logout() {
  await serverFetch<null>("/auth/logout", { method: "POST" });
}
