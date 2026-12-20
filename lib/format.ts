/** "Shifat Rahman" becomes "SR". */
export function getInitials(name: string) {
  const words = name.trim().split(/\s+/);
  const first = words[0]?.[0] ?? "";
  const last = words.length > 1 ? words[words.length - 1][0] : "";
  return (first + last).toUpperCase();
}

const priceFormat = new Intl.NumberFormat("en-US", {
  style: "currency",
  currency: "USD",
  trailingZeroDisplay: "stripIfInteger",
});

/** 15 becomes "$15" and "15.5" becomes "$15.50". */
export function formatPrice(amount: number | string) {
  return priceFormat.format(Number(amount));
}

const dateFormat = new Intl.DateTimeFormat("en-GB", {
  day: "numeric",
  month: "short",
  year: "numeric",
  timeZone: "UTC",
});

/** "2026-10-14T10:48:48.800Z" becomes "14 Oct 2026". */
export function formatDate(date: string) {
  return dateFormat.format(new Date(date));
}
