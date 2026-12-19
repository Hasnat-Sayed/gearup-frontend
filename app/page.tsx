// Temporary page that shows the theme.

import { StatusBadge } from "@/components/shared/status-badge";
import { ThemeToggle } from "@/components/shared/theme-toggle";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Skeleton } from "@/components/ui/skeleton";
import { ORDER_STATUS, type OrderStatus } from "@/lib/order-status";

import { ToastDemo } from "./toast-demo";

const statuses = Object.keys(ORDER_STATUS) as OrderStatus[];

const colors = [
  { name: "Primary", className: "bg-primary" },
  { name: "Brand", className: "bg-brand" },
  { name: "Sage", className: "bg-tint-sage" },
  { name: "Sky", className: "bg-tint-sky" },
  { name: "Sand", className: "bg-tint-sand" },
  { name: "Lilac", className: "bg-tint-lilac" },
  { name: "Blush", className: "bg-tint-blush" },
];

export default function Home() {
  return (
    <main className="mx-auto flex w-full max-w-3xl flex-1 flex-col justify-center px-5 py-16">
      <div className="mb-6 flex justify-end">
        <ThemeToggle />
      </div>
      <h1 className="heading text-5xl sm:text-7xl">
        Gear up for the weekend, not the warehouse.
      </h1>
      <p className="mt-5 max-w-lg text-lg text-muted-foreground">
        Kayaks, tents, bikes and gym kit from local providers, booked by the
        day.
      </p>

      <ul className="mt-10 grid grid-cols-2 gap-4 rounded-2xl border bg-card p-5 shadow-card sm:grid-cols-4">
        {colors.map((color) => (
          <li key={color.name} className="text-sm">
            <span
              className={`mb-2 block h-14 rounded-lg border ${color.className}`}
            />
            {color.name}
          </li>
        ))}
      </ul>

      <Card className="mt-6">
        <CardHeader>
          <CardTitle>Building blocks</CardTitle>
        </CardHeader>
        <CardContent className="flex flex-col gap-5">
          <div className="flex flex-wrap gap-3">
            <Button>Sign up</Button>
            <Button variant="brand">Rent now</Button>
            <Button variant="outline">Add to bag</Button>
            <Button variant="ghost">Log in</Button>
            <Button variant="destructive">Suspend</Button>
            <Button disabled>Disabled</Button>
          </div>
          <ToastDemo />
          <div className="flex flex-wrap gap-2">
            {statuses.map((status) => (
              <StatusBadge key={status} status={status} />
            ))}
          </div>
          <div className="grid gap-4 sm:grid-cols-2">
            <div className="grid content-start gap-2">
              <Label htmlFor="email">Email</Label>
              <Input id="email" type="email" placeholder="you@mail.com" />
            </div>
            <div className="grid content-start gap-2">
              <Label htmlFor="password">Password</Label>
              <Input
                id="password"
                type="password"
                aria-invalid
                aria-describedby="password-error"
              />
              <p id="password-error" className="text-sm text-destructive">
                Password must be at least 6 characters.
              </p>
            </div>
          </div>
          <Skeleton className="h-10" />
        </CardContent>
      </Card>
    </main>
  );
}
