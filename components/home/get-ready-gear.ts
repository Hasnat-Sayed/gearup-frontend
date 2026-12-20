import "server-only";

import { cache } from "react";

import { getGearItems } from "@/services/gear";

export const getReadyGear = cache(async () => {
  try {
    const { items, meta } = await getGearItems({
      availableOnly: true,
      sortBy: "createdAt",
      sortOrder: "desc",
      limit: 1,
    });
    return { newest: items[0], total: meta.total };
  } catch {
    return { newest: undefined, total: 0 };
  }
});
