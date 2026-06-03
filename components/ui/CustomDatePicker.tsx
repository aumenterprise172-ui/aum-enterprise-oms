"use client";

import { DatePicker } from "@mui/x-date-pickers/DatePicker";
import dayjs, { Dayjs } from "dayjs";

interface CustomDatePickerProps {
  label: string;
  value: string | null;
  onChange: (isoDate: string | null) => void;
  disabled?: boolean;
}

export default function CustomDatePicker({
  label,
  value,
  onChange,
  disabled = false,
}: CustomDatePickerProps) {
  const dayjsValue: Dayjs | null = value ? dayjs(value) : null;

  return (
    <DatePicker
      label={label}
      value={dayjsValue}
      disabled={disabled}
      format="DD/MM/YYYY"
      onChange={(newValue) => {
        if (!newValue || !newValue.isValid()) {
          onChange(null);
          return;
        }
        onChange(newValue.format("YYYY-MM-DD"));
      }}
      slotProps={{
        textField: {
          size: "small",
          fullWidth: true,
        },
      }}
    />
  );
}
