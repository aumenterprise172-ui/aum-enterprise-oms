"use client";

import Autocomplete from "@mui/material/Autocomplete";
import TextField from "@mui/material/TextField";
import Link from "next/link";
import { useProducts } from "@/hooks/useProducts";

interface CustomProductSelectProps {
  label?: string;
  value: string;
  onChange: (value: string) => void;
  error?: boolean;
  helperText?: string;
  required?: boolean;
}

export default function CustomProductSelect({
  label = "Product",
  value,
  onChange,
  error = false,
  helperText,
  required = false,
}: CustomProductSelectProps) {
  const { hydrated, productNames } = useProducts();

  const options = productNames;

  const helper =
    helperText ??
    (hydrated && options.length === 0
      ? "No products in catalog — add products first"
      : undefined);

  return (
    <Autocomplete
      freeSolo
      fullWidth
      size="small"
      options={options}
      value={value}
      onChange={(_, newValue) => onChange(newValue ?? "")}
      onInputChange={(_, newInput, reason) => {
        if (reason === "input") onChange(newInput);
      }}
      renderInput={(params) => (
        <TextField
          {...params}
          label={label}
          required={required}
          error={error}
          helperText={
            helper ? (
              <>
                {helper}
                {options.length === 0 && (
                  <>
                    {" "}
                    <Link href="/products/add" className="text-[#1b5e20] underline">
                      Add product
                    </Link>
                  </>
                )}
              </>
            ) : undefined
          }
        />
      )}
    />
  );
}
