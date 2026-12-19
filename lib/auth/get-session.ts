import "server-only";

import { cache } from "react";
import { cookies } from "next/headers";

import { ACCESS_TOKEN } from "@/lib/auth/session-cookies";
import { jwtUtils } from "@/utils/jwt";

/** The logged-in user, or null. Reads the cookie once per page load. */
export const getSession = cache(async () => {
  const accessToken = (await cookies()).get(ACCESS_TOKEN)?.value;
  return jwtUtils.verifyAccessToken(accessToken);
});
