import { Chip, Typography } from "@mui/material";

import { Chips, Container } from "./styles";

import type { CategoryPickerProps } from "./types";

const CategoryPicker = ({ options, value, onChange, error }: CategoryPickerProps) => (
  <Container>
    <Typography variant="subtitle2" color="text.secondary">
      Categoria
    </Typography>
    <Chips role="radiogroup" aria-label="Categoria">
      {options.map((option) => {
        const isSelected = value === option.key;
        return (
          <Chip
            key={option.key}
            label={option.label}
            role="radio"
            aria-checked={isSelected}
            color={isSelected ? "primary" : "default"}
            variant={isSelected ? "filled" : "outlined"}
            onClick={() => onChange(option.key)}
          />
        );
      })}
    </Chips>
    {error && (
      <Typography variant="caption" color="error" role="alert">
        {error}
      </Typography>
    )}
  </Container>
);

export default CategoryPicker;
