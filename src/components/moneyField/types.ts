import type { TextFieldProps } from "@mui/material";

export type MoneyFieldProps = Omit<TextFieldProps, "value" | "onChange" | "type"> & {
  value: string;
  onChange: (value: string) => void;
};
