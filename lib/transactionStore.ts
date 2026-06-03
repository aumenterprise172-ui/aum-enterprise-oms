import { STORAGE_KEY } from "./constants";
import type { Transaction } from "./types";

type Listener = () => void;

const listeners = new Set<Listener>();

/** Stable reference for SSR and empty client reads (React useSyncExternalStore). */
export const EMPTY_TRANSACTIONS: Transaction[] = [];

let cachedSnapshot: Transaction[] = EMPTY_TRANSACTIONS;
let cachedRaw: string | null | undefined;

export function getServerTransactionsSnapshot(): Transaction[] {
  return EMPTY_TRANSACTIONS;
}

function parseTransactions(raw: string): Transaction[] {
  try {
    const parsed = JSON.parse(raw) as Transaction[];
    return Array.isArray(parsed) ? parsed : [];
  } catch {
    return [];
  }
}

function readSnapshotFromStorage(): Transaction[] {
  if (typeof window === "undefined") return EMPTY_TRANSACTIONS;
  const raw = localStorage.getItem(STORAGE_KEY);
  if (raw === cachedRaw) return cachedSnapshot;
  cachedRaw = raw;
  cachedSnapshot = parseTransactions(raw ?? "[]");
  return cachedSnapshot;
}

export function subscribeTransactions(listener: Listener): () => void {
  listeners.add(listener);
  const onStorage = (event: StorageEvent) => {
    if (event.key === null || event.key === STORAGE_KEY) {
      invalidateSnapshot();
      listener();
    }
  };
  if (typeof window !== "undefined") {
    window.addEventListener("storage", onStorage);
  }
  return () => {
    listeners.delete(listener);
    if (typeof window !== "undefined") {
      window.removeEventListener("storage", onStorage);
    }
  };
}

export function invalidateSnapshot(): void {
  cachedRaw = undefined;
}

export function notifyTransactionsChanged(): void {
  invalidateSnapshot();
  listeners.forEach((listener) => listener());
}

export function getTransactionsSnapshot(): Transaction[] {
  return readSnapshotFromStorage();
}
