"use server";

import { updateTag } from "next/cache";

import { parseInput } from "@/lib/actions/parse-input";
import { runAction } from "@/lib/actions/run-action";
import { CACHE_TAGS } from "@/lib/api/cache-tags";
import { gearSchema, type GearValues } from "@/lib/validations/gear";
import { idSchema } from "@/lib/validations/id";
import {
  createGearItem,
  deleteGearItem,
  updateGearItem,
} from "@/services/gear";

export async function createGearAction(input: GearValues) {
  return runAction(async () => {
    const { brand, ...gear } = parseInput(gearSchema, input);
    await createGearItem({ ...gear, brand: brand || undefined });
    updateTag(CACHE_TAGS.gear);
  });
}

export async function updateGearAction(gearId: string, input: GearValues) {
  return runAction(async () => {
    const id = parseInput(idSchema, gearId);
    // An empty brand is sent too, so a provider can clear it.
    await updateGearItem(id, parseInput(gearSchema, input));
    updateTag(CACHE_TAGS.gear);
  });
}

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
