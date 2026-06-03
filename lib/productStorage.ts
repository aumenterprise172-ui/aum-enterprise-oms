import { PRODUCTS_STORAGE_KEY } from "./constants";
import {
  getProductsSnapshot,
  notifyProductsChanged,
} from "./productStore";
import type { Product } from "./types";

export function getProducts(): Product[] {
  return getProductsSnapshot();
}

export function setProducts(products: Product[]): void {
  if (typeof window === "undefined") return;
  localStorage.setItem(PRODUCTS_STORAGE_KEY, JSON.stringify(products));
  notifyProductsChanged();
}

export function addProduct(product: Product): void {
  setProducts([...getProducts(), product]);
}

export function updateProduct(id: string, updated: Product): boolean {
  const list = getProducts();
  const index = list.findIndex((p) => p.id === id);
  if (index === -1) return false;
  const next = [...list];
  next[index] = updated;
  setProducts(next);
  return true;
}

export function removeProduct(id: string): boolean {
  const list = getProducts();
  const next = list.filter((p) => p.id !== id);
  if (next.length === list.length) return false;
  setProducts(next);
  return true;
}

export function getProductById(id: string): Product | undefined {
  return getProducts().find((p) => p.id === id);
}

export function isProductNameTaken(name: string, excludeId?: string): boolean {
  const normalized = name.trim().toLowerCase();
  return getProducts().some(
    (p) =>
      p.name.trim().toLowerCase() === normalized &&
      (excludeId === undefined || p.id !== excludeId)
  );
}
