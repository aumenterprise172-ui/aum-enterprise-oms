import { ALL_FILTER } from "./constants";
import type { FilterState, Transaction } from "./types";

export function filterTransactions(
  transactions: Transaction[],
  filters: FilterState
): Transaction[] {
  return transactions.filter((t) => {
    if (filters.search.trim()) {
      const name = (t.supplierOrOrderName ?? "").toLowerCase();
      const query = filters.search.trim().toLowerCase();
      if (!name.includes(query)) return false;
    }

    if (filters.product !== ALL_FILTER) {
      if ((t.product ?? "") !== filters.product) return false;
    }

    if (filters.type !== ALL_FILTER) {
      if (t.type !== filters.type) return false;
    }

    if (filters.dateFrom) {
      if (t.date < filters.dateFrom) return false;
    }

    return true;
  });
}

export function getDistinctProducts(transactions: Transaction[]): string[] {
  const products = new Set<string>();
  for (const t of transactions) {
    if (t.product?.trim()) products.add(t.product.trim());
  }
  return Array.from(products).sort((a, b) => a.localeCompare(b));
}
