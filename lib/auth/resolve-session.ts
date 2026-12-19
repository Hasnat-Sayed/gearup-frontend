import "server-only";

import type { NextRequest } from "next/server";

import { ApiError } from "@/lib/api/api-error";
import { ACCESS_TOKEN, REFRESH_TOKEN } from "@/lib/auth/session-cookies";
import { refreshAccessToken } from "@/services/auth";
import { jwtUtils, type SessionUser } from "@/utils/jwt";

type ResolvedSession = {
  user: SessionUser | null;
  /** Set when the old access token had expired and was replaced. */
  newAccessToken?: string;
  /** True when the cookies are no good any more and should be removed. */
  isStale?: boolean;
};

/** Works out who is visiting, renewing an expired login if possible. */
export async function resolveSession(
  request: NextRequest,
): Promise<ResolvedSession> {
  const accessToken = request.cookies.get(ACCESS_TOKEN)?.value;
  const refreshToken = request.cookies.get(REFRESH_TOKEN)?.value;
  if (!accessToken && !refreshToken) return { user: null };

  const user = jwtUtils.verifyAccessToken(accessToken);
  if (user) return { user };

  if (!refreshToken || !jwtUtils.verifyRefreshToken(refreshToken)) {
    return { user: null, isStale: true };
  }

  try {
    const newAccessToken = await refreshAccessToken(refreshToken);
    return {
      user: jwtUtils.verifyAccessToken(newAccessToken),
      newAccessToken,
    };
  } catch (error) {
    // Keep the cookies if the backend is only unreachable for a moment.
    const isRefused =
      error instanceof ApiError && error.status >= 400 && error.status < 500;
    return { user: null, isStale: isRefused };
  }
}
