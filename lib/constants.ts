import type { TransactionType } from "./types";

export const STORAGE_KEY = "meesho_transactions";
export const PRODUCTS_STORAGE_KEY = "meesho_products";

export const TRANSACTION_TYPES: TransactionType[] = [
  "Order",
  "Item Purchase",
  "Boost / Advertisement",
];

export const ALL_FILTER = "All";
