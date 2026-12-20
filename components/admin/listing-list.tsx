import Link from "next/link";

import { GearImage } from "@/components/gear/gear-image";
import { StockBar } from "@/components/gear/stock-bar";
import { DeleteGearButton } from "@/components/provider/delete-gear-button";
import { formatPrice } from "@/lib/format";
import type { AdminGearItem } from "@/types/gear";

export function ListingList({ gear }: { gear: AdminGearItem[] }) {
  return (
    <div className="@container overflow-hidden rounded-2xl border bg-card shadow-card">
      <div
        aria-hidden="true"
        className="hidden gap-4 border-b bg-secondary/60 px-5 py-3 text-sm font-medium text-muted-foreground @3xl:flex"
      >
        <span className="flex-1">Gear</span>
        <span className="w-44">Provider</span>
        <span className="w-24">Price</span>
        <span className="w-32">Stock</span>
        <span className="w-11" />
      </div>
      <ul className="divide-y">
        {gear.map((item, index) => (
          <li
            key={item.id}
            style={{ "--rise-delay": `${index * 45}ms` } as React.CSSProperties}
            className="group rise flex gap-4 p-4 transition-colors duration-300 [--rise-time:450ms] hover:bg-accent/50 sm:px-5 @3xl:items-center"
          >
            <ListingRow item={item} />
          </li>
        ))}
      </ul>
    </div>
  );
}

function ListingRow({ item }: { item: AdminGearItem }) {
  const { id, name, images, category, provider, pricePerDay } = item;

  return (
    <>
      <span className="relative size-14 shrink-0 overflow-hidden rounded-xl bg-secondary">
        <GearImage
          src={images[0]}
          alt=""
          sizes="3.5rem"
          className="transition-[scale] duration-500 ease-in-out group-hover:scale-108 motion-reduce:transition-none"
        />
      </span>

      <div className="flex min-w-0 flex-1 flex-col gap-x-4 gap-y-2 @3xl:flex-row @3xl:items-center">
        <div className="min-w-0 flex-1">
          <Link
            href={`/gear/${id}`}
            className="line-clamp-2 font-semibold wrap-anywhere underline-offset-4 hover:underline @3xl:line-clamp-1"
          >
            {name}
          </Link>
          <p className="mt-0.5 text-sm text-muted-foreground">
            {category.name.trim()}
          </p>
        </div>
        <div className="min-w-0 text-sm @3xl:w-44">
          <p className="line-clamp-1 font-medium wrap-anywhere">
            {provider.name}
          </p>
          <p
            title={provider.email}
            className="truncate text-muted-foreground @3xl:mt-0.5"
          >
            {provider.email}
          </p>
        </div>
        <p className="text-sm @3xl:w-24">
          <span className="text-base font-semibold">
            {formatPrice(pricePerDay)}
          </span>{" "}
          / day
        </p>
        <StockBar
          available={item.quantityAvailable}
          total={item.quantityTotal}
          className="w-full max-w-32 @3xl:w-32"
        />
      </div>

      <DeleteGearButton gearId={id} gearName={name} />
    </>
  );
}
