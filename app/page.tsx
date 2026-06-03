"use client";

import AddIcon from "@mui/icons-material/Add";
import Button from "@mui/material/Button";
import CircularProgress from "@mui/material/CircularProgress";
import Link from "next/link";
import { useMemo, useState } from "react";
import ConfirmDialog from "@/components/ui/ConfirmDialog";
import ExcelToolbar from "@/components/transactions/ExcelToolbar";
import ProfitSummary from "@/components/transactions/ProfitSummary";
import TransactionFilters from "@/components/transactions/TransactionFilters";
import TransactionTable from "@/components/transactions/TransactionTable";
import { useProducts } from "@/hooks/useProducts";
import { useTransactions } from "@/hooks/useTransactions";
import { ALL_FILTER } from "@/lib/constants";
import { filterTransactions } from "@/lib/filters";
import { getProductFilterOptions } from "@/lib/productOptions";
import { calculateProfitSummary } from "@/lib/profit";
import type { FilterState } from "@/lib/types";

const defaultFilters: FilterState = {
  search: "",
  product: ALL_FILTER,
  type: ALL_FILTER,
  dateFrom: null,
};

export default function HomePage() {
  const { transactions, hydrated, remove, importRows } = useTransactions();
  const { products } = useProducts();
  const [filters, setFilters] = useState<FilterState>(defaultFilters);
  const [deleteId, setDeleteId] = useState<string | null>(null);

  const productOptions = useMemo(
    () => getProductFilterOptions(products, transactions),
    [products, transactions]
  );

  const filteredRows = useMemo(
    () => filterTransactions(transactions, filters),
    [transactions, filters]
  );

  const profitSummary = useMemo(
    () => calculateProfitSummary(filteredRows),
    [filteredRows]
  );

  const hasActiveFilters =
    filters.search.trim() !== "" ||
    filters.product !== ALL_FILTER ||
    filters.type !== ALL_FILTER ||
    filters.dateFrom !== null;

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
          <h1 className="text-2xl font-semibold text-zinc-900">
            Transaction history
          </h1>
          <p className="mt-1 text-sm text-zinc-600">
            {filteredRows.length} of {transactions.length} transactions
          </p>
        </div>
        <div className="flex flex-col gap-2 sm:flex-row sm:flex-wrap sm:items-center">
          <ExcelToolbar
            allTransactions={transactions}
            exportRows={filteredRows}
            onImport={importRows}
          />
          <Button
            component={Link}
            href="/add"
            variant="contained"
            startIcon={<AddIcon />}
          >
            Add transaction
          </Button>
        </div>
      </div>

      <ProfitSummary summary={profitSummary} filtered={hasActiveFilters} />

      <TransactionFilters
        filters={filters}
        productOptions={productOptions}
        onChange={setFilters}
      />

      <div className="-mx-4 w-[calc(100%+2rem)] sm:-mx-6 sm:w-[calc(100%+3rem)] lg:-mx-8 lg:w-[calc(100%+4rem)]">
        <TransactionTable
          rows={filteredRows}
          onDelete={(id) => setDeleteId(id)}
        />
      </div>

      <ConfirmDialog
        open={deleteId !== null}
        title="Delete transaction?"
        message="This action cannot be undone. The transaction will be removed from your local history."
        onClose={() => setDeleteId(null)}
        onConfirm={handleConfirmDelete}
      />
    </div>
  );
}
