const relativeFormatter = new Intl.RelativeTimeFormat("en", { numeric: "auto" });

const DIVISIONS: { amount: number; unit: Intl.RelativeTimeFormatUnit }[] = [
  { amount: 60, unit: "seconds" },
  { amount: 60, unit: "minutes" },
  { amount: 24, unit: "hours" },
  { amount: 7, unit: "days" },
  { amount: 4.34524, unit: "weeks" },
  { amount: 12, unit: "months" },
  { amount: Number.POSITIVE_INFINITY, unit: "years" },
];

export function formatRelativeTime(value: string | Date): string {
  const date = value instanceof Date ? value : new Date(value);
  if (Number.isNaN(date.getTime())) {
    return "";
  }

  let duration = (date.getTime() - Date.now()) / 1000;

  for (const division of DIVISIONS) {
    if (Math.abs(duration) < division.amount) {
      return relativeFormatter.format(Math.round(duration), division.unit);
    }
    duration /= division.amount;
  }

  return date.toLocaleDateString();
}

export function formatMonthYear(value: string): string {
  if (!value) {
    return "";
  }

  const date = new Date(`${value}-01T00:00:00`);
  if (Number.isNaN(date.getTime())) {
    return value;
  }

  return date.toLocaleDateString("en-US", { month: "short", year: "numeric" });
}

export function formatDateRange(
  startDate: string,
  endDate: string,
  current = false,
): string {
  const start = formatMonthYear(startDate);
  const end = current ? "Present" : formatMonthYear(endDate);

  if (!start && !end) {
    return "";
  }

  if (!end) {
    return start;
  }

  if (!start) {
    return end;
  }

  return `${start} – ${end}`;
}

export function formatSavedAt(date: Date | null): string {
  if (!date) {
    return "Not saved yet";
  }

  const diff = Date.now() - date.getTime();
  if (diff < 15_000) {
    return "Saved just now";
  }

  return `Saved ${formatRelativeTime(date)}`;
}
