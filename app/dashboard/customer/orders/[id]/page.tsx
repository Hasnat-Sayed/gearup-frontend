import type { Metadata } from "next";

import { CustomerOrder } from "@/components/orders/customer-order";
import { SignalLost } from "@/components/shared/signal-lost";
import { loadOrder } from "@/lib/load-order";
import { formatOrderNumber } from "@/lib/order-status";

type Props = PageProps<"/dashboard/customer/orders/[id]">;

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { id } = await params;
  return { title: `Order ${formatOrderNumber(id)} | GearUp` };
}

export default async function OrderPage({ params }: Props) {
  const order = await loadOrder((await params).id);
  return order ? <CustomerOrder order={order} /> : <SignalLost />;
}
