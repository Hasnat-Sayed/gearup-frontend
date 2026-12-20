"use server";

import { updateTag } from "next/cache";

import { parseInput } from "@/lib/actions/parse-input";
import { runAction } from "@/lib/actions/run-action";
import { CACHE_TAGS } from "@/lib/api/cache-tags";
import { idSchema } from "@/lib/validations/id";
import { deleteGearItem } from "@/services/gear";

export async function deleteGearAction(gearId: string) {
  return runAction(async () => {
    const id = parseInput(idSchema, gearId);

    try {
      await deleteGearItem(id);
    } finally {
      // Also updates the list when the gear was already gone.
      updateTag(CACHE_TAGS.gear);
    }
  });
}
