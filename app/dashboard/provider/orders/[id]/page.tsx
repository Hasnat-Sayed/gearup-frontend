import type { Metadata } from "next";

import { ProviderOrder } from "@/components/provider/provider-order";
import { SignalLost } from "@/components/shared/signal-lost";
import { loadOrder } from "@/lib/load-order";
import { formatOrderNumber } from "@/lib/order-status";

type Props = PageProps<"/dashboard/provider/orders/[id]">;

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { id } = await params;
  return { title: `Order ${formatOrderNumber(id)} | GearUp` };
}

export default async function ProviderOrderPage({ params }: Props) {
  const order = await loadOrder((await params).id);
  return order ? <ProviderOrder order={order} /> : <SignalLost />;
}
