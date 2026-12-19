import "server-only";

import { cache } from "react";

import { getGearItems } from "@/services/gear";

/** The newest item that can be rented now, and how many there are in total. */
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
    // The hero still works without live gear, so don't break the page.
    return { newest: undefined, total: 0 };
  }
});
