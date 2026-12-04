import { MenuItem, TextField } from "@mui/material";

import type { CategorySelectProps } from "./types";

const CategorySelect = ({ options, value, onChange, error }: CategorySelectProps) => {
  const isUnknown = !!value && !options.some((option) => option.key === value);

  return (
    <TextField
      select
      label="Categoria"
      value={value}
      onChange={(event) => onChange(event.target.value)}
      error={!!error}
      helperText={error}
      fullWidth
    >
      {isUnknown && (
        <MenuItem value={value} disabled>
          Sem categoria
        </MenuItem>
      )}
      {options.map((option) => (
        <MenuItem key={option.key} value={option.key}>
          {option.label}
        </MenuItem>
      ))}
    </TextField>
  );
};

export default CategorySelect;
