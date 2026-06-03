"use client";

import CircularProgress from "@mui/material/CircularProgress";
import Link from "next/link";
import { useParams } from "next/navigation";
import { useMemo } from "react";
import ProductForm from "@/components/products/ProductForm";
import { useProducts } from "@/hooks/useProducts";

export default function EditProductPage() {
  const params = useParams();
  const id = typeof params.id === "string" ? params.id : "";
  const { products, hydrated, update } = useProducts();

  const product = useMemo(
    () => products.find((p) => p.id === id),
    [products, id]
  );

  if (!hydrated) {
    return (
      <div className="flex min-h-[40vh] items-center justify-center">
        <CircularProgress color="primary" />
      </div>
    );
  }

  if (!product) {
    return (
      <div className="rounded-lg border border-zinc-200 bg-white p-8 text-center">
        <h1 className="text-xl font-semibold">Product not found</h1>
        <Link
          href="/products"
          className="mt-4 inline-block font-medium text-[#1b5e20] hover:underline"
        >
          Back to products
        </Link>
      </div>
    );
  }

  return (
    <ProductForm
      mode="edit"
      productId={id}
      initial={product}
      onSubmit={(data) => update(id, data)}
    />
  );
}
