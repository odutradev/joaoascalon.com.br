import type { TextFieldProps } from "@mui/material";

export type MoneyFieldProps = Omit<TextFieldProps, "value" | "onChange" | "type"> & {
  value: string;
  isLarge?: boolean;
  onChange: (value: string) => void;
};
