"use server";

import { refresh } from "next/cache";

import { parseInput } from "@/lib/actions/parse-input";
import { runAction } from "@/lib/actions/run-action";
import { idSchema } from "@/lib/validations/id";
import { activeStatusSchema } from "@/lib/validations/user";
import { updateUserStatus } from "@/services/admin";
import type { ActiveStatus } from "@/types/user";

export async function updateUserStatusAction(
  userId: string,
  newStatus: ActiveStatus,
) {
  return runAction(async () => {
    const id = parseInput(idSchema, userId);
    await updateUserStatus(id, parseInput(activeStatusSchema, newStatus));
    refresh();
  });
}
