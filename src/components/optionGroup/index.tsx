import { useId } from "react";
import { ToggleButton, ToggleButtonGroup, Typography } from "@mui/material";

import { Container } from "./styles";

import type { OptionGroupProps } from "./types";

// Título + botões de escolha única; ignora clique na opção já marcada
const OptionGroup = <T extends string | number>({ label, value, options, onChange }: OptionGroupProps<T>) => {
  const labelId = useId();

  return (
    <Container>
      <Typography variant="subtitle2" id={labelId}>
        {label}
      </Typography>
      <ToggleButtonGroup
        exclusive
        size="small"
        value={value}
        onChange={(_, next: T | null) => next !== null && onChange(next)}
        aria-labelledby={labelId}
      >
        {options.map((option) => (
          <ToggleButton key={option.value} value={option.value}>
            {option.label}
          </ToggleButton>
        ))}
      </ToggleButtonGroup>
    </Container>
  );
};

export default OptionGroup;
