"use client";

import AddIcon from "@mui/icons-material/Add";
import Button from "@mui/material/Button";
import CircularProgress from "@mui/material/CircularProgress";
import Link from "next/link";
import { useState } from "react";
import ConfirmDialog from "@/components/ui/ConfirmDialog";
import ProductTable from "@/components/products/ProductTable";
import { useProducts } from "@/hooks/useProducts";

export default function ProductsPage() {
  const { products, hydrated, remove } = useProducts();
  const [deleteId, setDeleteId] = useState<string | null>(null);

  const handleConfirmDelete = () => {
    if (deleteId) {
      remove(deleteId);
      setDeleteId(null);
    }
  };

  if (!hydrated) {
    return (
      <div className="flex min-h-[40vh] items-center justify-center">
        <CircularProgress color="primary" />
      </div>
    );
  }

  return (
    <div className="space-y-6">
      <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <h1 className="text-2xl font-semibold text-zinc-900">Product list</h1>
          <p className="mt-1 text-sm text-zinc-600">
            {products.length} product{products.length === 1 ? "" : "s"} in
            catalog
          </p>
        </div>
        <Button
          component={Link}
          href="/products/add"
          variant="contained"
          startIcon={<AddIcon />}
          sx={{ alignSelf: "flex-start" }}
        >
          Add product
        </Button>
      </div>

      <ProductTable rows={products} onDelete={(id) => setDeleteId(id)} />

      <ConfirmDialog
        open={deleteId !== null}
        title="Delete product?"
        message="This removes the product from your catalog. Existing transactions keep their product text."
        onClose={() => setDeleteId(null)}
        onConfirm={handleConfirmDelete}
      />
    </div>
  );
}
