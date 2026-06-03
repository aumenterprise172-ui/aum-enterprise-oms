/** Excel column headers (order matches spreadsheet). */
export const EXCEL_COLUMNS = [
  "Date",
  "Type",
  "Product",
  "Order Number",
  "Qty",
  "Purchase Price",
  "Selling Price",
  "Expense",
  "Supplier / Order Name",
  "Credit",
  "Debit",
] as const;

export type ExcelColumn = (typeof EXCEL_COLUMNS)[number];
