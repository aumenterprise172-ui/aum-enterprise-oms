export type TransactionType =
  | "Order"
  | "Item Purchase"
  | "Boost / Advertisement";

export interface Transaction {
  id: string;
  date: string;
  type: TransactionType;
  product?: string;
  orderNumber?: string;
  qty?: number;
  purchasePrice?: number;
  sellingPrice?: number | string;
  expense?: number;
  supplierOrOrderName?: string;
  credit?: number;
  debit?: number;
}

export type TransactionInput = Omit<Transaction, "id">;

export interface FilterState {
  search: string;
  product: string;
  type: string;
  dateFrom: string | null;
}

export interface Product {
  id: string;
  name: string;
}

export type ProductInput = Omit<Product, "id">;

export interface ImportResult {
  transactionCount: number;
  productsAdded: number;
}
