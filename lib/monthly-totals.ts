import type { AdminOrder } from "@/types/order";

export type MonthTotals = { month: string; rentals: number; paid: number };

const MONTHS_SHOWN = 6;

/** Rentals placed and money paid in each of the last 6 months, oldest first. */
export function getMonthlyTotals(orders: AdminOrder[]): MonthTotals[] {
  const now = new Date();
  const totals = Array.from({ length: MONTHS_SHOWN }, (_, index) => {
    const monthsAgo = MONTHS_SHOWN - 1 - index;
    const start = Date.UTC(now.getUTCFullYear(), now.getUTCMonth() - monthsAgo);
    return { month: new Date(start).toISOString(), rentals: 0, paid: 0 };
  });
  const findMonth = (date: string) =>
    totals.find(({ month }) => month.slice(0, 7) === date.slice(0, 7));

  for (const { createdAt, payment } of orders) {
    const placedIn = findMonth(createdAt);
    if (placedIn) placedIn.rentals += 1;

    if (payment?.status === "COMPLETED" && payment.paidAt) {
      const paidIn = findMonth(payment.paidAt);
      if (paidIn) paidIn.paid += Number(payment.amount);
    }
  }

  return totals;
}
