import { PRODUCTS_STORAGE_KEY } from "./constants";
import type { Product } from "./types";

type Listener = () => void;

const listeners = new Set<Listener>();

export const EMPTY_PRODUCTS: Product[] = [];

let cachedSnapshot: Product[] = EMPTY_PRODUCTS;
let cachedRaw: string | null | undefined;

export function getServerProductsSnapshot(): Product[] {
  return EMPTY_PRODUCTS;
}

function parseProducts(raw: string): Product[] {
  try {
    const parsed = JSON.parse(raw) as Product[];
    return Array.isArray(parsed) ? parsed : [];
  } catch {
    return [];
  }
}

function readSnapshotFromStorage(): Product[] {
  if (typeof window === "undefined") return EMPTY_PRODUCTS;
  const raw = localStorage.getItem(PRODUCTS_STORAGE_KEY);
  if (raw === cachedRaw) return cachedSnapshot;
  cachedRaw = raw;
  cachedSnapshot = parseProducts(raw ?? "[]");
  return cachedSnapshot;
}

export function subscribeProducts(listener: Listener): () => void {
  listeners.add(listener);
  const onStorage = (event: StorageEvent) => {
    if (event.key === null || event.key === PRODUCTS_STORAGE_KEY) {
      invalidateProductSnapshot();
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

export function invalidateProductSnapshot(): void {
  cachedRaw = undefined;
}

export function notifyProductsChanged(): void {
  invalidateProductSnapshot();
  listeners.forEach((listener) => listener());
}

export function getProductsSnapshot(): Product[] {
  return readSnapshotFromStorage();
}
