import "server-only";

import { cookies } from "next/headers";

export const ACCESS_TOKEN = "accessToken";
export const REFRESH_TOKEN = "refreshToken";

const ONE_DAY = 60 * 60 * 24;

const baseOptions = {
  httpOnly: true,
  secure: process.env.NODE_ENV === "production",
  sameSite: "lax",
  path: "/",
} as const;

export const accessTokenOptions = { ...baseOptions, maxAge: ONE_DAY };
export const refreshTokenOptions = { ...baseOptions, maxAge: ONE_DAY * 7 };

export async function saveSession(tokens: {
  accessToken: string;
  refreshToken: string;
}) {
  const cookieStore = await cookies();
  cookieStore.set(ACCESS_TOKEN, tokens.accessToken, accessTokenOptions);
  cookieStore.set(REFRESH_TOKEN, tokens.refreshToken, refreshTokenOptions);
}

export async function clearSession() {
  const cookieStore = await cookies();
  cookieStore.delete(ACCESS_TOKEN);
  cookieStore.delete(REFRESH_TOKEN);
}
