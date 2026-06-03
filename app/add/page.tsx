"use client";

import TransactionForm from "@/components/transactions/TransactionForm";
import { useTransactions } from "@/hooks/useTransactions";
import type { TransactionInput } from "@/lib/types";

export default function AddPage() {
  const { add } = useTransactions();

  const handleSubmit = (data: TransactionInput) => {
    add(data);
  };

  return <TransactionForm mode="add" onSubmit={handleSubmit} />;
}
