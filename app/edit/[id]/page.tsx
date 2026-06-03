"use client";

import CircularProgress from "@mui/material/CircularProgress";
import Link from "next/link";
import { useParams } from "next/navigation";
import { useMemo } from "react";
import TransactionForm from "@/components/transactions/TransactionForm";
import { useTransactions } from "@/hooks/useTransactions";
import type { TransactionInput } from "@/lib/types";

export default function EditPage() {
  const params = useParams();
  const id = typeof params.id === "string" ? params.id : "";
  const { transactions, hydrated, update } = useTransactions();

  const transaction = useMemo(
    () => transactions.find((t) => t.id === id),
    [transactions, id]
  );

  const handleSubmit = (data: TransactionInput) => {
    update(id, data);
  };

  if (!hydrated) {
    return (
      <div className="flex min-h-[40vh] items-center justify-center">
        <CircularProgress color="primary" />
      </div>
    );
  }

  if (!transaction) {
    return (
      <div className="rounded-lg border border-zinc-200 bg-white p-8 text-center">
        <h1 className="text-xl font-semibold">Transaction not found</h1>
        <p className="mt-2 text-zinc-600">
          This record may have been deleted or the link is invalid.
        </p>
        <Link
          href="/"
          className="mt-4 inline-block font-medium text-[#1b5e20] hover:underline"
        >
          Back to home
        </Link>
      </div>
    );
  }

  return (
    <TransactionForm
      mode="edit"
      initial={transaction}
      onSubmit={handleSubmit}
    />
  );
}
