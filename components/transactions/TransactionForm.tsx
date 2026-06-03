"use client";

import Button from "@mui/material/Button";
import { useRouter } from "next/navigation";
import { useState } from "react";
import CustomDatePicker from "@/components/ui/CustomDatePicker";
import CustomSelect from "@/components/ui/CustomSelect";
import CustomProductSelect from "@/components/ui/CustomProductSelect";
import CustomTextField from "@/components/ui/CustomTextField";
import { TRANSACTION_TYPES } from "@/lib/constants";
import type { TransactionInput, TransactionType } from "@/lib/types";
import {
  buildTransactionFromForm,
  emptyFormState,
  FormState,
  transactionToFormState,
  validateTransaction,
  type FormErrors,
} from "@/lib/validation";

interface TransactionFormProps {
  mode: "add" | "edit";
  initial?: TransactionInput;
  onSubmit: (data: TransactionInput) => void;
}

export default function TransactionForm({
  mode,
  initial,
  onSubmit,
}: TransactionFormProps) {
  const router = useRouter();
  const [form, setForm] = useState<FormState>(() =>
    initial ? transactionToFormState(initial) : emptyFormState()
  );
  const [errors, setErrors] = useState<FormErrors>({});
  const [submitting, setSubmitting] = useState(false);

  const update = (partial: Partial<FormState>) => {
    setForm((prev) => ({ ...prev, ...partial }));
    setErrors((prev) => {
      const next = { ...prev };
      for (const key of Object.keys(partial)) delete next[key];
      return next;
    });
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const input = buildTransactionFromForm(form);
    const validationErrors = validateTransaction(input);
    if (Object.keys(validationErrors).length > 0) {
      setErrors(validationErrors);
      return;
    }
    setSubmitting(true);
    onSubmit(input);
    router.push("/");
  };

  return (
    <form
      onSubmit={handleSubmit}
      className="mx-auto max-w-4xl space-y-6 rounded-lg border border-zinc-200 bg-white p-4 shadow-sm sm:p-6"
    >
      <div>
        <h1 className="text-2xl font-semibold text-zinc-900">
          {mode === "add" ? "Add transaction" : "Update transaction"}
        </h1>
        <p className="mt-1 text-sm text-zinc-600">
          All columns match your Excel sheet. Fill the fields that apply to
          this row; others can stay empty.
        </p>
      </div>

      <div className="grid gap-4 sm:grid-cols-2">
        <CustomDatePicker
          label="Date"
          value={form.date || null}
          onChange={(date) => update({ date: date ?? "" })}
        />
        <CustomSelect
          label="Type"
          value={form.type}
          onChange={(v) => update({ type: v as TransactionType })}
          options={TRANSACTION_TYPES.map((t) => ({ value: t, label: t }))}
        />

        <div className="sm:col-span-2">
          <CustomProductSelect
            value={form.product}
            onChange={(product) => update({ product })}
            error={!!errors.product}
            helperText={errors.product}
            required={form.type !== "Boost / Advertisement"}
          />
        </div>

        <CustomTextField
          label="Order Number"
          value={form.orderNumber}
          onChange={(e) => update({ orderNumber: e.target.value })}
          error={!!errors.orderNumber}
          helperText={errors.orderNumber}
        />
        <CustomTextField
          label="Qty"
          type="number"
          value={form.qty}
          onChange={(e) => update({ qty: e.target.value })}
          error={!!errors.qty}
          helperText={errors.qty}
        />

        <CustomTextField
          label="Purchase Price"
          type="number"
          value={form.purchasePrice}
          onChange={(e) => update({ purchasePrice: e.target.value })}
          error={!!errors.purchasePrice}
          helperText={errors.purchasePrice}
        />
        <CustomTextField
          label="Selling Price"
          value={form.sellingPrice}
          onChange={(e) => update({ sellingPrice: e.target.value })}
          placeholder="e.g. 110.44 or 0 (Return)"
          error={!!errors.sellingPrice}
          helperText={errors.sellingPrice}
        />

        <CustomTextField
          label="Expense"
          type="number"
          value={form.expense}
          onChange={(e) => update({ expense: e.target.value })}
          error={!!errors.expense}
          helperText={errors.expense}
        />
        <CustomTextField
          label="Supplier / Order Name"
          value={form.supplierOrOrderName}
          onChange={(e) =>
            update({ supplierOrOrderName: e.target.value })
          }
          error={!!errors.supplierOrOrderName}
          helperText={errors.supplierOrOrderName}
        />

        <CustomTextField
          label="Credit"
          type="number"
          value={form.credit}
          onChange={(e) => update({ credit: e.target.value })}
          error={!!errors.credit}
          helperText={errors.credit}
        />
        <CustomTextField
          label="Debit"
          type="number"
          value={form.debit}
          onChange={(e) => update({ debit: e.target.value })}
          error={!!errors.debit}
          helperText={errors.debit}
        />
      </div>

      <div className="flex flex-col-reverse gap-3 sm:flex-row sm:justify-end">
        <Button
          type="button"
          variant="outlined"
          onClick={() => router.push("/")}
          disabled={submitting}
        >
          Cancel
        </Button>
        <Button type="submit" variant="contained" disabled={submitting}>
          {mode === "add" ? "Add transaction" : "Save changes"}
        </Button>
      </div>
    </form>
  );
}
