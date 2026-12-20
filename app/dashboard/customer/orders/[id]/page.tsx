import type { Metadata } from "next";
import { notFound } from "next/navigation";

import { CustomerOrder } from "@/components/orders/customer-order";
import { SignalLost } from "@/components/shared/signal-lost";
import { ApiError } from "@/lib/api/api-error";
import { formatOrderNumber } from "@/lib/order-status";
import { getOrder } from "@/services/orders";

type Props = PageProps<"/dashboard/customer/orders/[id]">;

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { id } = await params;
  return { title: `Order ${formatOrderNumber(id)} | GearUp` };
}

async function loadOrder(id: string) {
  try {
    return await getOrder(id);
  } catch (error) {
    if (!(error instanceof ApiError)) throw error;
    // 403 means the order belongs to someone else.
    if (error.status === 404 || error.status === 403) notFound();
    return null;
  }
}

export default async function OrderPage({ params }: Props) {
  const order = await loadOrder((await params).id);
  return order ? <CustomerOrder order={order} /> : <SignalLost />;
}
