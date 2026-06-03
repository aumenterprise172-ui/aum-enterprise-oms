import { getProducts, setProducts } from "./productStorage";
import type { Product } from "./types";

function generateId(): string {
  return crypto.randomUUID();
}

export function extractProductNames(
  rows: Array<{ product?: string }>
): string[] {
  const names = new Set<string>();
  for (const row of rows) {
    const name = row.product?.trim();
    if (name) names.add(name);
  }
  return Array.from(names);
}

/** Adds missing product names from transactions into the product catalog. */
export function syncProductsFromTransactionRows(
  rows: Array<{ product?: string }>
): number {
  const names = extractProductNames(rows);
  if (names.length === 0) return 0;

  const existing = getProducts();
  const existingLower = new Set(
    existing.map((p) => p.name.trim().toLowerCase())
  );

  const toAdd: Product[] = [];
  for (const name of names) {
    const key = name.toLowerCase();
    if (!existingLower.has(key)) {
      existingLower.add(key);
      toAdd.push({ id: generateId(), name });
    }
  }

  if (toAdd.length === 0) return 0;
  setProducts([...existing, ...toAdd]);
  return toAdd.length;
}
