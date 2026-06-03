import { STORAGE_KEY } from "./constants";
import {
  getTransactionsSnapshot,
  invalidateSnapshot,
  notifyTransactionsChanged,
} from "./transactionStore";
import type { Transaction } from "./types";

export function getTransactions(): Transaction[] {
  return getTransactionsSnapshot();
}

export function setTransactions(transactions: Transaction[]): void {
  if (typeof window === "undefined") return;
  localStorage.setItem(STORAGE_KEY, JSON.stringify(transactions));
  notifyTransactionsChanged();
}

export function addTransaction(transaction: Transaction): void {
  const list = getTransactions();
  setTransactions([...list, transaction]);
}

export function updateTransaction(
  id: string,
  updated: Transaction
): boolean {
  const list = getTransactions();
  const index = list.findIndex((t) => t.id === id);
  if (index === -1) return false;
  const next = [...list];
  next[index] = updated;
  setTransactions(next);
  return true;
}

export function removeTransaction(id: string): boolean {
  const list = getTransactions();
  const next = list.filter((t) => t.id !== id);
  if (next.length === list.length) return false;
  setTransactions(next);
  return true;
}

export function getTransactionById(id: string): Transaction | undefined {
  return getTransactions().find((t) => t.id === id);
}

// Re-export for tests or direct cache bust if needed
export { invalidateSnapshot };
