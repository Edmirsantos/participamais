const dateFormatter = new Intl.DateTimeFormat("pt-ST", {
  day: "2-digit",
  month: "short",
  year: "numeric",
  timeZone: "Africa/Sao_Tome"
});

const dateTimeFormatter = new Intl.DateTimeFormat("pt-ST", {
  day: "2-digit",
  month: "short",
  hour: "2-digit",
  minute: "2-digit",
  timeZone: "Africa/Sao_Tome"
});

const numberFormatter = new Intl.NumberFormat("pt-ST");

export function formatDate(value: string | Date): string {
  return dateFormatter.format(new Date(value));
}

export function formatDateTime(value: string | Date): string {
  return dateTimeFormatter.format(new Date(value));
}

export function formatNumber(value: number): string {
  return numberFormatter.format(value);
}

export function getInitials(name: string): string {
  return name
    .trim()
    .split(/\s+/)
    .slice(0, 2)
    .map((part) => part[0]?.toUpperCase() ?? "")
    .join("");
}

export function clampPercentage(value: number): number {
  return Math.min(100, Math.max(0, Math.round(value)));
}
