import dayjs from "dayjs";
import customParseFormat from "dayjs/plugin/customParseFormat";
import * as XLSX from "xlsx";
import { EXCEL_COLUMNS } from "./fieldLabels";
import { TRANSACTION_TYPES } from "./constants";
import type { Transaction, TransactionInput, TransactionType } from "./types";

dayjs.extend(customParseFormat);

const HEADER_TO_FIELD: Record<string, keyof TransactionInput> = {
  date: "date",
  type: "type",
  product: "product",
  "order number": "orderNumber",
  qty: "qty",
  "purchase price": "purchasePrice",
  "selling price": "sellingPrice",
  expense: "expense",
  "supplier / order name": "supplierOrOrderName",
  "supplier/order name": "supplierOrOrderName",
  credit: "credit",
  debit: "debit",
};

function normalizeHeader(header: string): string {
  return header.trim().toLowerCase().replace(/\s+/g, " ");
}

function parseExcelDate(value: unknown): string {
  if (value === undefined || value === null || value === "") return "";

  if (typeof value === "number") {
    const parsed = XLSX.SSF.parse_date_code(value);
    if (parsed) {
      return dayjs(`${parsed.y}-${parsed.m}-${parsed.d}`).format("YYYY-MM-DD");
    }
  }

  const text = String(value).trim();
  const formats = ["DD/MM/YYYY", "D/M/YYYY", "DD-MM-YYYY", "YYYY-MM-DD"];
  for (const fmt of formats) {
    const d = dayjs(text, fmt, true);
    if (d.isValid()) return d.format("YYYY-MM-DD");
  }
  const loose = dayjs(text);
  return loose.isValid() ? loose.format("YYYY-MM-DD") : "";
}

function parseNumber(value: unknown): number | undefined {
  if (value === undefined || value === null || value === "") return undefined;
  const cleaned = String(value).replace(/,/g, "").trim();
  if (!cleaned || cleaned === "—" || cleaned === "-") return undefined;
  const n = Number(cleaned);
  return Number.isFinite(n) ? n : undefined;
}

function parseSellingPrice(
  value: unknown
): number | string | undefined {
  if (value === undefined || value === null || value === "") return undefined;
  const text = String(value).trim();
  if (!text || text === "—" || text === "-") return undefined;
  const n = Number(text.replace(/,/g, ""));
  if (Number.isFinite(n) && !/[()]/.test(text)) return n;
  return text;
}

function parseType(value: unknown): TransactionType | null {
  const text = String(value ?? "").trim();
  if (!text) return null;
  const match = TRANSACTION_TYPES.find(
    (t) => t.toLowerCase() === text.toLowerCase()
  );
  return match ?? null;
}

function rowToTransaction(
  row: Record<string, unknown>,
  columnMap: Map<number, keyof TransactionInput>
): TransactionInput | null {
  const input: Partial<TransactionInput> = {};
  let parsedType: TransactionType | null = null;

  columnMap.forEach((field, colIndex) => {
    const raw = row[colIndex];
    switch (field) {
      case "date":
        input.date = parseExcelDate(raw);
        break;
      case "type": {
        parsedType = parseType(raw);
        if (parsedType) input.type = parsedType;
        break;
      }
      case "product":
        input.product = String(raw ?? "").trim() || undefined;
        break;
      case "orderNumber":
        input.orderNumber = String(raw ?? "").trim() || undefined;
        break;
      case "qty":
        input.qty = parseNumber(raw);
        break;
      case "purchasePrice":
        input.purchasePrice = parseNumber(raw);
        break;
      case "sellingPrice":
        input.sellingPrice = parseSellingPrice(raw);
        break;
      case "expense":
        input.expense = parseNumber(raw);
        break;
      case "supplierOrOrderName":
        input.supplierOrOrderName = String(raw ?? "").trim() || undefined;
        break;
      case "credit":
        input.credit = parseNumber(raw);
        break;
      case "debit":
        input.debit = parseNumber(raw);
        break;
    }
  });

  if (!input.date || !parsedType || !input.type) return null;
  return input as TransactionInput;
}

export function parseExcelBuffer(buffer: ArrayBuffer): TransactionInput[] {
  const workbook = XLSX.read(buffer, { type: "array", cellDates: false });
  const sheetName = workbook.SheetNames[0];
  if (!sheetName) return [];

  const sheet = workbook.Sheets[sheetName];
  const rows = XLSX.utils.sheet_to_json<(string | number | null)[]>(sheet, {
    header: 1,
    defval: "",
    raw: true,
  });

  if (rows.length < 2) return [];

  const headerRow = rows[0].map((cell) => normalizeHeader(String(cell ?? "")));
  const columnMap = new Map<number, keyof TransactionInput>();

  headerRow.forEach((header, index) => {
    const field = HEADER_TO_FIELD[header];
    if (field) columnMap.set(index, field);
  });

  if (columnMap.size === 0) return [];

  const results: TransactionInput[] = [];

  for (let i = 1; i < rows.length; i++) {
    const row = rows[i];
    if (!row || row.every((c) => String(c ?? "").trim() === "")) continue;

    const record: Record<string, unknown> = {};
    row.forEach((cell, idx) => {
      record[idx] = cell;
    });

    const tx = rowToTransaction(record, columnMap);
    if (tx) results.push(tx);
  }

  return results;
}

export function exportTransactionsToExcel(
  transactions: Transaction[],
  filename = "meesho-transactions.xlsx"
): void {
  const data = transactions.map((t) => ({
    Date: t.date ? dayjs(t.date).format("DD/MM/YYYY") : "",
    Type: t.type,
    Product: t.product ?? "",
    "Order Number": t.orderNumber ?? "",
    Qty: t.qty ?? "",
    "Purchase Price": t.purchasePrice ?? "",
    "Selling Price": t.sellingPrice ?? "",
    Expense: t.expense ?? "",
    "Supplier / Order Name": t.supplierOrOrderName ?? "",
    Credit: t.credit ?? "",
    Debit: t.debit ?? "",
  }));

  const worksheet = XLSX.utils.json_to_sheet(data, {
    header: [...EXCEL_COLUMNS],
  });

  const colWidths = [
    { wch: 12 },
    { wch: 22 },
    { wch: 45 },
    { wch: 22 },
    { wch: 6 },
    { wch: 14 },
    { wch: 14 },
    { wch: 10 },
    { wch: 22 },
    { wch: 10 },
    { wch: 10 },
  ];
  worksheet["!cols"] = colWidths;

  const workbook = XLSX.utils.book_new();
  XLSX.utils.book_append_sheet(workbook, worksheet, "Transactions");
  XLSX.writeFile(workbook, filename);
}
