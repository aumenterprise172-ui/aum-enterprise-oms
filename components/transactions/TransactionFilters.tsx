"use client";

import { useMemo } from "react";
import Button from "@mui/material/Button";
import CustomDatePicker from "@/components/ui/CustomDatePicker";
import CustomSelect from "@/components/ui/CustomSelect";
import CustomTextField from "@/components/ui/CustomTextField";
import { ALL_FILTER, TRANSACTION_TYPES } from "@/lib/constants";
import type { FilterState } from "@/lib/types";

interface TransactionFiltersProps {
  filters: FilterState;
  productOptions: string[];
  onChange: (filters: FilterState) => void;
}

export default function TransactionFilters({
  filters,
  productOptions,
  onChange,
}: TransactionFiltersProps) {
  const update = (partial: Partial<FilterState>) => {
    onChange({ ...filters, ...partial });
  };

  const clearFilters = () => {
    onChange({
      search: "",
      product: ALL_FILTER,
      type: ALL_FILTER,
      dateFrom: null,
    });
  };

  const hasActiveFilters =
    filters.search.trim() !== "" ||
    filters.product !== ALL_FILTER ||
    filters.type !== ALL_FILTER ||
    filters.dateFrom !== null;

  const productSelectOptions = useMemo(() => {
    const names = new Set(productOptions);
    if (filters.product !== ALL_FILTER) names.add(filters.product);
    return Array.from(names).sort((a, b) => a.localeCompare(b));
  }, [productOptions, filters.product]);

  return (
    <div className="grid gap-4 rounded-lg border border-zinc-200 bg-white p-4 shadow-sm sm:grid-cols-2 lg:grid-cols-4">
      <CustomTextField
        label="Search by Supplier / Order Name"
        value={filters.search}
        onChange={(e) => update({ search: e.target.value })}
        placeholder="e.g. Ram Odedra"
      />
      <CustomSelect
        label="Product"
        value={filters.product}
        includeAll
        onChange={(product) => update({ product })}
        options={productSelectOptions.map((p) => ({ value: p, label: p }))}
      />
      <CustomSelect
        label="Type"
        value={filters.type}
        includeAll
        onChange={(type) => update({ type })}
        options={TRANSACTION_TYPES.map((t) => ({ value: t, label: t }))}
      />
      <div className="flex flex-col gap-2 sm:col-span-2 lg:col-span-1">
        <CustomDatePicker
          label="Date from"
          value={filters.dateFrom}
          onChange={(dateFrom) => update({ dateFrom })}
        />
        {hasActiveFilters && (
          <Button variant="outlined" size="small" onClick={clearFilters}>
            Clear filters
          </Button>
        )}
      </div>
    </div>
  );
}
