"use server";

import { updateTag } from "next/cache";

import { parseInput } from "@/lib/actions/parse-input";
import { runAction } from "@/lib/actions/run-action";
import { ApiError } from "@/lib/api/api-error";
import { CACHE_TAGS } from "@/lib/api/cache-tags";
import { idSchema } from "@/lib/validations/id";
import {
  gearIdsSchema,
  nextStatusSchema,
  orderSchema,
} from "@/lib/validations/order";
import { getGearItem } from "@/services/gear";
import { cancelOrder, createOrder, updateOrderStatus } from "@/services/orders";
import type { NextOrderStatus, OrderInput } from "@/types/order";

export async function placeOrderAction(input: OrderInput) {
  return runAction(async () => {
    const order = parseInput(orderSchema, input);

    try {
      const { id, startDate, endDate, totalAmount } = await createOrder(order);
      return { id, startDate, endDate, totalAmount };
    } finally {
      // A refused order means the stock shown was old, so refresh it then too.
      updateTag(CACHE_TAGS.gear);
    }
  });
}

export async function cancelOrderAction(orderId: string) {
  return runAction(async () => {
    const id = parseInput(idSchema, orderId);

    try {
      await cancelOrder(id);
    } finally {
      // Also shows the new status when the provider confirmed in the meantime.
      updateTag(CACHE_TAGS.gear);
    }
  });
}

export async function updateOrderStatusAction(
  orderId: string,
  nextStatus: NextOrderStatus,
) {
  return runAction(async () => {
    const id = parseInput(idSchema, orderId);
    const status = parseInput(nextStatusSchema, nextStatus);

    try {
      await updateOrderStatus(id, status);
    } finally {
      // Returned gear is free again. After an error, this shows the real status.
      updateTag(CACHE_TAGS.gear);
    }
  });
}

/** The current price and stock of gear that was saved in a bag earlier. */
export async function getBagGearAction(gearIds: string[]) {
  return runAction(async () => {
    const ids = parseInput(gearIdsSchema, gearIds);
    const results = await Promise.allSettled(ids.map(getGearItem));

    return ids.flatMap((gearId, index) => {
      const result = results[index];

      if (result.status === "fulfilled") {
        const { name, images, pricePerDay, quantityAvailable, provider } =
          result.value;
        return {
          gearId,
          name,
          image: images[0],
          pricePerDay: Number(pricePerDay),
          unitsFree: quantityAvailable,
          provider: { id: provider.id, name: provider.name },
        };
      }

      const { reason } = result;
      const isDeleted = reason instanceof ApiError && reason.status === 404;
      return isDeleted ? { gearId, unitsFree: 0 } : [];
    });
  });
}
