import dayjs from "dayjs";

export function formatDisplayDate(isoDate: string): string {
  if (!isoDate) return "—";
  const d = dayjs(isoDate);
  return d.isValid() ? d.format("DD/MM/YYYY") : isoDate;
}

export function formatCell(value: string | number | undefined | null): string {
  if (value === undefined || value === null || value === "") return "—";
  return String(value);
}

export function formatMoney(value: number | undefined | null): string {
  if (value === undefined || value === null) return "—";
  return Number(value).toFixed(2);
}

export function formatCurrency(value: number): string {
  return `₹${value.toLocaleString("en-IN", {
    minimumFractionDigits: 2,
    maximumFractionDigits: 2,
  })}`;
}
