"use client";

import FormControl from "@mui/material/FormControl";
import InputLabel from "@mui/material/InputLabel";
import MenuItem from "@mui/material/MenuItem";
import Select, { SelectChangeEvent } from "@mui/material/Select";

export interface SelectOption {
  value: string;
  label: string;
}

interface CustomSelectProps {
  label: string;
  value: string;
  options: SelectOption[];
  onChange: (value: string) => void;
  includeAll?: boolean;
  allLabel?: string;
  disabled?: boolean;
  id?: string;
}

export default function CustomSelect({
  label,
  value,
  options,
  onChange,
  includeAll = false,
  allLabel = "All",
  disabled = false,
  id,
}: CustomSelectProps) {
  const selectId = id ?? label.toLowerCase().replace(/\s+/g, "-");

  const handleChange = (event: SelectChangeEvent) => {
    onChange(event.target.value);
  };

  return (
    <FormControl fullWidth size="small" disabled={disabled}>
      <InputLabel id={`${selectId}-label`}>{label}</InputLabel>
      <Select
        labelId={`${selectId}-label`}
        id={selectId}
        value={value}
        label={label}
        onChange={handleChange}
      >
        {includeAll && (
          <MenuItem value="All">
            <em>{allLabel}</em>
          </MenuItem>
        )}
        {options.map((opt) => (
          <MenuItem key={opt.value} value={opt.value}>
            {opt.label}
          </MenuItem>
        ))}
      </Select>
    </FormControl>
  );
}
