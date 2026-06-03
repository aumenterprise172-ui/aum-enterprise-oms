"use client";

import Button from "@mui/material/Button";
import { useRouter } from "next/navigation";
import { useState } from "react";
import CustomTextField from "@/components/ui/CustomTextField";
import { isProductNameTaken } from "@/lib/productStorage";
import type { ProductInput } from "@/lib/types";

interface ProductFormProps {
  mode: "add" | "edit";
  productId?: string;
  initial?: ProductInput;
  onSubmit: (data: ProductInput) => void;
}

export default function ProductForm({
  mode,
  productId,
  initial,
  onSubmit,
}: ProductFormProps) {
  const router = useRouter();
  const [name, setName] = useState(initial?.name ?? "");
  const [error, setError] = useState("");
  const [submitting, setSubmitting] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const trimmed = name.trim();
    if (!trimmed) {
      setError("Product name is required");
      return;
    }
    if (isProductNameTaken(trimmed, productId)) {
      setError("This product name already exists");
      return;
    }
    setSubmitting(true);
    onSubmit({ name: trimmed });
    router.push("/products");
  };

  return (
    <form
      onSubmit={handleSubmit}
      className="mx-auto max-w-lg space-y-6 rounded-lg border border-zinc-200 bg-white p-4 shadow-sm sm:p-6"
    >
      <h1 className="text-2xl font-semibold text-zinc-900">
        {mode === "add" ? "Add product" : "Update product"}
      </h1>

      <CustomTextField
        label="Product name"
        value={name}
        onChange={(e) => {
          setName(e.target.value);
          setError("");
        }}
        error={!!error}
        helperText={error}
        placeholder="e.g. Premium Ice Tray 24 Grid"
        autoFocus
      />

      <div className="flex flex-col-reverse gap-3 sm:flex-row sm:justify-end">
        <Button
          type="button"
          variant="outlined"
          onClick={() => router.push("/products")}
          disabled={submitting}
        >
          Cancel
        </Button>
        <Button type="submit" variant="contained" disabled={submitting}>
          {mode === "add" ? "Add product" : "Save changes"}
        </Button>
      </div>
    </form>
  );
}
