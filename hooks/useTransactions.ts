"use client";

import { useCallback, useSyncExternalStore } from "react";
import {
  addTransaction as addToStorage,
  getTransactions,
  removeTransaction as removeFromStorage,
  setTransactions,
  updateTransaction as updateInStorage,
} from "@/lib/storage";
import {
  getServerTransactionsSnapshot,
  getTransactionsSnapshot,
  subscribeTransactions,
} from "@/lib/transactionStore";
import { syncProductsFromTransactionRows } from "@/lib/syncProducts";
import type { ImportResult, Transaction, TransactionInput } from "@/lib/types";

function generateId(): string {
  return crypto.randomUUID();
}

export function useTransactions() {
  const transactions = useSyncExternalStore(
    subscribeTransactions,
    getTransactionsSnapshot,
    getServerTransactionsSnapshot
  );

  const hydrated = useSyncExternalStore(
    subscribeTransactions,
    getClientHydratedSnapshot,
    getServerHydratedSnapshot
  );

  const add = useCallback((input: TransactionInput) => {
    const transaction: Transaction = { ...input, id: generateId() };
    addToStorage(transaction);
    syncProductsFromTransactionRows([input]);
    return transaction;
  }, []);

  const update = useCallback((id: string, input: TransactionInput) => {
    const transaction: Transaction = { ...input, id };
    const ok = updateInStorage(id, transaction);
    if (ok) syncProductsFromTransactionRows([input]);
    return ok;
  }, []);

  const remove = useCallback((id: string) => {
    return removeFromStorage(id);
  }, []);

  const importRows = useCallback(
    (rows: TransactionInput[], mode: "merge" | "replace"): ImportResult => {
      const imported: Transaction[] = rows.map((row) => ({
        ...row,
        id: generateId(),
      }));
      if (mode === "replace") {
        setTransactions(imported);
      } else {
        setTransactions([...getTransactions(), ...imported]);
      }
      const productsAdded = syncProductsFromTransactionRows(rows);
      return { transactionCount: imported.length, productsAdded };
    },
    []
  );

  return {
    transactions,
    hydrated,
    add,
    update,
    remove,
    importRows,
  };
}

function getServerHydratedSnapshot(): boolean {
  return false;
}

function getClientHydratedSnapshot(): boolean {
  return true;
}
