// A rental day is stored as "2026-12-26". Without a time in it, the day stays
// the same in every time zone.
export type RentalDates = {
  start: string | null;
  end: string | null;
};

export const NO_DATES: RentalDates = { start: null, end: null };

const DAY_IN_MS = 86_400_000;

const rentalDayFormat = new Intl.DateTimeFormat("en-GB", {
  weekday: "short",
  day: "numeric",
  month: "short",
  timeZone: "UTC",
});

export function toRentalDay(date: Date) {
  const month = String(date.getMonth() + 1).padStart(2, "0");
  const day = String(date.getDate()).padStart(2, "0");
  return `${date.getFullYear()}-${month}-${day}`;
}

export function toCalendarDate(rentalDay: string) {
  const [year, month, day] = rentalDay.split("-").map(Number);
  return new Date(year, month - 1, day);
}

export function countRentalDays({ start, end }: RentalDates) {
  if (!start || !end) return 0;
  return (Date.parse(end) - Date.parse(start)) / DAY_IN_MS;
}

export function formatRentalDay(rentalDay: string) {
  return rentalDayFormat.format(new Date(rentalDay));
}

export function formatDateRange({ start, end }: RentalDates) {
  if (!start || !end) return "No dates yet";
  return `${formatRentalDay(start)} to ${formatRentalDay(end)}`;
}

export function formatDays(days: number) {
  return `${days} ${days === 1 ? "day" : "days"}`;
}
