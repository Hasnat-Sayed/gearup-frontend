import jwt from "jsonwebtoken";

import type { Role } from "@/types/user";

export type SessionUser = {
  id: string;
  name: string;
  email: string;
  role: Role;
};

// Must be the same secrets as the backend, which signs the tokens.
function getSecret(name: "JWT_ACCESS_SECRET" | "JWT_REFRESH_SECRET") {
  const secret = process.env[name];
  if (!secret) throw new Error(`${name} is missing. Add it to .env.local.`);
  return secret;
}

/** Returns the user inside the token, or null if it's fake or expired. */
function verifyToken(token: string | undefined, secret: string) {
  if (!token) return null;

  try {
    const payload = jwt.verify(token, secret, { algorithms: ["HS256"] });
    const { id, name, email, role } = payload as SessionUser;
    return { id, name, email, role };
  } catch {
    return null;
  }
}

export const jwtUtils = {
  verifyAccessToken: (token?: string) =>
    verifyToken(token, getSecret("JWT_ACCESS_SECRET")),
  verifyRefreshToken: (token?: string) =>
    verifyToken(token, getSecret("JWT_REFRESH_SECRET")),
};
