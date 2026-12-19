import { serverFetch } from "@/lib/api/server-fetch";
import type { RegisterInput, UpdateProfileInput, User } from "@/types/user";

export async function registerUser(input: RegisterInput) {
  const { data } = await serverFetch<User>("/users/register", {
    method: "POST",
    body: input,
  });
  return data;
}

export async function getMyProfile() {
  const { data } = await serverFetch<User>("/users/me", { auth: true });
  return data;
}

export async function updateMyProfile(input: UpdateProfileInput) {
  const { data } = await serverFetch<User>("/users/me", {
    method: "PATCH",
    body: input,
    auth: true,
  });
  return data;
}
