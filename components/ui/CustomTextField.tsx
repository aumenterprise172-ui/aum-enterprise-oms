"use client";

import TextField, { TextFieldProps } from "@mui/material/TextField";

export type CustomTextFieldProps = TextFieldProps;

export default function CustomTextField({
  size = "small",
  fullWidth = true,
  variant = "outlined",
  ...props
}: CustomTextFieldProps) {
  return (
    <TextField size={size} fullWidth={fullWidth} variant={variant} {...props} />
  );
}
