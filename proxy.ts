import { NextResponse, type NextRequest } from "next/server";

import { getDashboardPath, getSafeRedirect } from "@/lib/auth/redirects";
import { resolveSession } from "@/lib/auth/resolve-session";
import {
  ACCESS_TOKEN,
  accessTokenOptions,
  REFRESH_TOKEN,
} from "@/lib/auth/session-cookies";
import type { Role } from "@/types/user";
import type { SessionUser } from "@/utils/jwt";

const AUTH_PAGES = ["/auth/login", "/auth/register"];

const MEMBER_AREAS = ["/dashboard", "/payment/success"];

const ROLE_AREAS: Record<string, Role> = {
  "/dashboard/customer": "CUSTOMER",
  "/dashboard/provider": "PROVIDER",
  "/dashboard/admin": "ADMIN",
};

export async function proxy(request: NextRequest) {
  const { user, newAccessToken, isStale } = await resolveSession(request);

  // The page being opened right now must already see the new cookies.
  if (newAccessToken) request.cookies.set(ACCESS_TOKEN, newAccessToken);
  if (isStale) request.cookies.delete([ACCESS_TOKEN, REFRESH_TOKEN]);

  const redirectPath = getRedirectPath(request, user);
  const response = redirectPath
    ? NextResponse.redirect(new URL(redirectPath, request.url))
    : NextResponse.next({ request: { headers: new Headers(request.headers) } });

  if (newAccessToken) {
    response.cookies.set(ACCESS_TOKEN, newAccessToken, accessTokenOptions);
  }
  if (isStale) {
    response.cookies.delete(ACCESS_TOKEN);
    response.cookies.delete(REFRESH_TOKEN);
  }
  return response;
}

function getRedirectPath(request: NextRequest, user: SessionUser | null) {
  if (request.method !== "GET") return null;

  const { pathname, search, searchParams } = request.nextUrl;

  if (AUTH_PAGES.includes(pathname)) {
    if (!user) return null;
    const requestedPath = getSafeRedirect(searchParams.get("redirectTo"));
    return requestedPath ?? getDashboardPath(user.role);
  }

  if (!MEMBER_AREAS.some((path) => isWithin(pathname, path))) return null;

  if (!user) {
    const redirectTo = encodeURIComponent(pathname + search);
    return `/auth/login?redirectTo=${redirectTo}`;
  }

  const area = Object.keys(ROLE_AREAS).find((path) => isWithin(pathname, path));
  const isWrongRole = area !== undefined && ROLE_AREAS[area] !== user.role;
  if (pathname === "/dashboard" || isWrongRole) {
    return getDashboardPath(user.role);
  }
  return null;
}

function isWithin(pathname: string, parent: string) {
  return pathname === parent || pathname.startsWith(`${parent}/`);
}

export const config = {
  matcher: [
    "/((?!api/|_next/|.*\\..*).*)",
    // Dashboards are always checked, even if the address contains a dot.
    "/dashboard/:path*",
  ],
};
