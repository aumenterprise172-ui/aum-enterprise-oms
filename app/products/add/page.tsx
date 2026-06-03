"use client";

import ProductForm from "@/components/products/ProductForm";
import { useProducts } from "@/hooks/useProducts";
import type { ProductInput } from "@/lib/types";

export default function AddProductPage() {
  const { add } = useProducts();

  const handleSubmit = (data: ProductInput) => {
    add(data);
  };

  return <ProductForm mode="add" onSubmit={handleSubmit} />;
}
