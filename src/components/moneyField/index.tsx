import { InputAdornment, TextField } from "@mui/material";

import { maskMoneyInput } from "@utils/functions/money";

import type { MoneyFieldProps } from "./types";

const MoneyField = ({ value, onChange, slotProps, ...props }: MoneyFieldProps) => (
  <TextField
    {...props}
    value={value}
    onChange={(event) => onChange(maskMoneyInput(event.target.value))}
    placeholder="0,00"
    slotProps={{
      ...slotProps,
      input: { startAdornment: <InputAdornment position="start">R$</InputAdornment> },
      htmlInput: { inputMode: "numeric", autoComplete: "off" }
    }}
  />
);

export default MoneyField;
