"use client";

import { Trash2 } from "lucide-react";
import Link from "next/link";
import { toast } from "sonner";

import { ChangeDatesButton } from "@/components/bag/change-dates-button";
import { GearImage } from "@/components/gear/gear-image";
import { RentalDatesProvider } from "@/components/rental/rental-dates-provider";
import { UnitsStepper } from "@/components/rental/units-stepper";
import { Button } from "@/components/ui/button";
import { formatPrice } from "@/lib/format";
import { cn } from "@/lib/utils";
import { type BagItem, useBag } from "@/stores/bag";

export function getStockProblem({ units, unitsFree }: BagItem) {
  if (unitsFree === 0) return "Not free right now. Remove it to continue.";
  if (units > unitsFree) return `Only ${unitsFree} free now. Lower the units.`;
  return null;
}

export function BagItemRow({
  item,
  days,
  index,
}: {
  item: BagItem;
  days: number;
  index: number;
}) {
  const { gearId, name, image, pricePerDay, units, unitsFree } = item;
  const putItem = useBag((bag) => bag.putItem);
  const removeItems = useBag((bag) => bag.removeItems);

  const problem = getStockProblem(item);
  const href = `/gear/${gearId}`;

  function handleRemove() {
    removeItems([gearId]);
    toast(`Removed ${name}`, {
      action: { label: "Undo", onClick: () => putItem(item) },
    });
  }

  return (
    <li
      style={{ "--rise-delay": `${index * 60}ms` } as React.CSSProperties}
      className={cn(
        "group relative grid rise grid-cols-[6rem_minmax(0,1fr)] items-center gap-x-4 gap-y-3 rounded-2xl border bg-card p-3.5 transition-[box-shadow,border-color] duration-400 ease-in-out hover:shadow-card sm:grid-cols-[7rem_minmax(0,1fr)_auto_5.5rem]",
        problem && "border-destructive/50",
      )}
    >
      <Link
        href={href}
        tabIndex={-1}
        aria-hidden="true"
        className="relative block aspect-4/3 overflow-hidden rounded-xl"
      >
        <GearImage
          src={image}
          alt=""
          sizes="7rem"
          className="transition-[scale] duration-500 ease-in-out group-hover:scale-105 motion-reduce:transition-none"
        />
      </Link>

      <div className="min-w-0 pr-10 sm:pr-0">
        <Link
          href={href}
          className="line-clamp-2 font-semibold wrap-anywhere underline-offset-4 hover:underline"
        >
          {name}
        </Link>
        <p
          className={cn(
            "mt-1 text-sm",
            problem ? "text-destructive" : "text-muted-foreground",
          )}
        >
          {problem ?? `${formatPrice(pricePerDay)} a day, ${unitsFree} free`}
        </p>
        <div className="mt-2.5">
          <RentalDatesProvider
            dates={item.dates}
            onChange={(dates) => putItem({ ...item, dates })}
          >
            <ChangeDatesButton gearName={name} hasDates={days > 0} />
          </RentalDatesProvider>
        </div>
      </div>

      <UnitsStepper
        units={units}
        unitsFree={unitsFree}
        onChange={(newUnits) => putItem({ ...item, units: newUnits })}
      />

      <div className="text-right sm:pt-7">
        <p className="font-semibold">
          {formatPrice(pricePerDay * units * Math.max(days, 1))}
          {days === 0 && (
            <span className="text-sm font-normal text-muted-foreground">
              {" "}
              / day
            </span>
          )}
        </p>
      </div>

      <Button
        variant="ghost"
        size="icon-sm"
        aria-label={`Remove ${name} from your bag`}
        onClick={handleRemove}
        className="absolute top-1.5 right-1.5 text-muted-foreground hover:bg-destructive/10 hover:text-destructive"
      >
        <Trash2 />
      </Button>
    </li>
  );
}
