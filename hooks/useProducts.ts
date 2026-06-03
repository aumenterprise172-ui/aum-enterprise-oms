"use client";

import { useCallback, useMemo, useSyncExternalStore } from "react";
import {
  addProduct as addToStorage,
  isProductNameTaken,
  removeProduct as removeFromStorage,
  updateProduct as updateInStorage,
} from "@/lib/productStorage";
import {
  getProductsSnapshot,
  getServerProductsSnapshot,
  subscribeProducts,
} from "@/lib/productStore";
import type { Product, ProductInput } from "@/lib/types";

function generateId(): string {
  return crypto.randomUUID();
}

export function useProducts() {
  const products = useSyncExternalStore(
    subscribeProducts,
    getProductsSnapshot,
    getServerProductsSnapshot
  );

  const hydrated = useSyncExternalStore(
    subscribeProducts,
    getClientHydratedSnapshot,
    getServerHydratedSnapshot
  );

  const add = useCallback((input: ProductInput) => {
    const product: Product = { ...input, id: generateId() };
    addToStorage(product);
    return product;
  }, []);

  const update = useCallback((id: string, input: ProductInput) => {
    const product: Product = { ...input, id };
    return updateInStorage(id, product);
  }, []);

  const remove = useCallback((id: string) => {
    return removeFromStorage(id);
  }, []);

  const productNames = useMemo(
    () =>
      products
        .map((p) => p.name.trim())
        .filter(Boolean)
        .sort((a, b) => a.localeCompare(b)),
    [products]
  );

  return {
    products,
    hydrated,
    add,
    update,
    remove,
    productNames,
    isProductNameTaken,
  };
}

function getServerHydratedSnapshot(): boolean {
  return false;
}

function getClientHydratedSnapshot(): boolean {
  return true;
}
