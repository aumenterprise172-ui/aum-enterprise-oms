import type { Product, Transaction } from "./types";

/** Catalog names plus any product strings already used on transactions. */
export function getProductFilterOptions(
  catalog: Product[],
  transactions: Transaction[]
): string[] {
  const names = new Set<string>();
  for (const p of catalog) {
    if (p.name.trim()) names.add(p.name.trim());
  }
  for (const t of transactions) {
    if (t.product?.trim()) names.add(t.product.trim());
  }
  return Array.from(names).sort((a, b) => a.localeCompare(b));
}
