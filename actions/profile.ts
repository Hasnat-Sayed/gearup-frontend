"use server";

import { refresh } from "next/cache";

import { parseInput } from "@/lib/actions/parse-input";
import { runAction } from "@/lib/actions/run-action";
import { getRefreshToken, saveAccessToken } from "@/lib/auth/session-cookies";
import { profileSchema, type ProfileValues } from "@/lib/validations/user";
import { refreshAccessToken } from "@/services/auth";
import { updateMyProfile } from "@/services/users";

export async function updateProfileAction(input: ProfileValues) {
  return runAction(async () => {
    await updateMyProfile(parseInput(profileSchema, input));
    await renewAccessToken().catch(() => undefined);
    refresh();
  });
}

/** The header shows the name inside the token, so a new name needs a new token. */
async function renewAccessToken() {
  const refreshToken = await getRefreshToken();
  if (refreshToken) {
    await saveAccessToken(await refreshAccessToken(refreshToken));
  }
}
