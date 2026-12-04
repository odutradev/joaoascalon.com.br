import { InputAdornment } from "@mui/material";

import { maskMoneyInput } from "@utils/functions/money";
import { Field } from "./styles";

import type { MoneyFieldProps } from "./types";

const MoneyField = ({ value, isLarge = false, onChange, slotProps, ...props }: MoneyFieldProps) => (
  <Field
    {...props}
    $isLarge={isLarge}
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
