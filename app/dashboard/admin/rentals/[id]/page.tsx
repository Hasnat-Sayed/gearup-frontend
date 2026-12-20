import type { Metadata } from "next";

import { AdminOrder } from "@/components/admin/admin-order";
import { SignalLost } from "@/components/shared/signal-lost";
import { loadOrder } from "@/lib/load-order";
import { formatOrderNumber } from "@/lib/order-status";

type Props = PageProps<"/dashboard/admin/rentals/[id]">;

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { id } = await params;
  return { title: `Rental ${formatOrderNumber(id)} | GearUp` };
}

export default async function RentalPage({ params }: Props) {
  const order = await loadOrder((await params).id);
  return order ? <AdminOrder order={order} /> : <SignalLost />;
}
