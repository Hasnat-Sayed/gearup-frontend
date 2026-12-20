export function getInitials(name: string) {
  const words = name.trim().split(/\s+/);
  const first = words[0]?.[0] ?? "";
  const last = words.length > 1 ? words[words.length - 1][0] : "";
  return (first + last).toUpperCase();
}

export function getFirstName(name: string) {
  return name.trim().split(/\s+/)[0];
}

const priceFormat = new Intl.NumberFormat("en-US", {
  style: "currency",
  currency: "USD",
  trailingZeroDisplay: "stripIfInteger",
});

export function formatPrice(amount: number | string) {
  return priceFormat.format(Number(amount));
}

export function formatUnits(units: number) {
  return `${units} ${units === 1 ? "unit" : "units"}`;
}

export function formatOrders(orders: number) {
  return `${orders} ${orders === 1 ? "order" : "orders"}`;
}

const dateFormat = new Intl.DateTimeFormat("en-GB", {
  day: "numeric",
  month: "short",
  year: "numeric",
  timeZone: "UTC",
});

const dayFormat = new Intl.DateTimeFormat("en-GB", {
  day: "numeric",
  month: "short",
  timeZone: "UTC",
});

export function formatPeriod(start: string, end: string) {
  return `${dayFormat.format(new Date(start))} to ${formatDate(end)}`;
}

export function formatDate(date: string) {
  return dateFormat.format(new Date(date));
}
