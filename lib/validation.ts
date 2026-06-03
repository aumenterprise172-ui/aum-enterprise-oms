import type { TransactionInput, TransactionType } from "./types";

export type FormErrors = Partial<Record<string, string>>;

function isEmpty(value: string | undefined): boolean {
  return !value?.trim();
}

function parseNumber(value: string): number | undefined {
  const trimmed = value.trim();
  if (!trimmed) return undefined;
  const n = Number(trimmed);
  return Number.isFinite(n) ? n : undefined;
}

export function validateTransaction(input: TransactionInput): FormErrors {
  const errors: FormErrors = {};

  if (!input.date) errors.date = "Date is required";
  if (!input.type) errors.type = "Type is required";

  const type = input.type as TransactionType;

  if (type === "Order") {
    if (isEmpty(input.product)) errors.product = "Product is required";
    if (isEmpty(input.orderNumber))
      errors.orderNumber = "Order number is required";
    if (input.qty === undefined || input.qty <= 0)
      errors.qty = "Valid quantity is required";
    if (
      input.sellingPrice === undefined ||
      input.sellingPrice === "" ||
      (typeof input.sellingPrice === "number" && input.sellingPrice < 0)
    ) {
      errors.sellingPrice = "Selling price is required";
    }
    if (isEmpty(input.supplierOrOrderName))
      errors.supplierOrOrderName = "Customer name is required";
    if (input.credit === undefined) errors.credit = "Credit is required";
  }

  if (type === "Item Purchase") {
    if (isEmpty(input.product)) errors.product = "Product is required";
    if (input.qty === undefined || input.qty <= 0)
      errors.qty = "Valid quantity is required";
    if (input.purchasePrice === undefined)
      errors.purchasePrice = "Purchase price is required";
    if (isEmpty(input.supplierOrOrderName))
      errors.supplierOrOrderName = "Supplier name is required";
    if (input.debit === undefined) errors.debit = "Debit is required";
  }

  if (type === "Boost / Advertisement") {
    if (input.expense === undefined) errors.expense = "Expense is required";
    if (input.debit === undefined) errors.debit = "Debit is required";
  }

  return errors;
}

export function buildTransactionFromForm(
  form: FormState
): TransactionInput {
  const sellingRaw = form.sellingPrice.trim();
  let sellingPrice: number | string | undefined;
  if (sellingRaw) {
    const num = Number(sellingRaw);
    sellingPrice = Number.isFinite(num) ? num : sellingRaw;
  }

  return {
    date: form.date,
    type: form.type,
    product: form.product.trim() || undefined,
    orderNumber: form.orderNumber.trim() || undefined,
    qty: parseNumber(form.qty),
    purchasePrice: parseNumber(form.purchasePrice),
    sellingPrice,
    expense: parseNumber(form.expense),
    supplierOrOrderName: form.supplierOrOrderName.trim() || undefined,
    credit: parseNumber(form.credit),
    debit: parseNumber(form.debit),
  };
}

export interface FormState {
  date: string;
  type: TransactionType;
  product: string;
  orderNumber: string;
  qty: string;
  purchasePrice: string;
  sellingPrice: string;
  expense: string;
  supplierOrOrderName: string;
  credit: string;
  debit: string;
}

export const emptyFormState = (): FormState => ({
  date: "",
  type: "Order",
  product: "",
  orderNumber: "",
  qty: "",
  purchasePrice: "",
  sellingPrice: "",
  expense: "",
  supplierOrOrderName: "",
  credit: "",
  debit: "",
});

export function transactionToFormState(t: TransactionInput): FormState {
  return {
    date: t.date,
    type: t.type,
    product: t.product ?? "",
    orderNumber: t.orderNumber ?? "",
    qty: t.qty !== undefined ? String(t.qty) : "",
    purchasePrice:
      t.purchasePrice !== undefined ? String(t.purchasePrice) : "",
    sellingPrice:
      t.sellingPrice !== undefined ? String(t.sellingPrice) : "",
    expense: t.expense !== undefined ? String(t.expense) : "",
    supplierOrOrderName: t.supplierOrOrderName ?? "",
    credit: t.credit !== undefined ? String(t.credit) : "",
    debit: t.debit !== undefined ? String(t.debit) : "",
  };
}
