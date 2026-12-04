import { ToggleButton } from "@mui/material";

import { Group } from "./styles";

import type { FilterGroupProps } from "./types";

// Filtro em pílulas com contador; ignora clique na opção já marcada
const FilterGroup = <T extends string>({ value, options, onChange, ariaLabel }: FilterGroupProps<T>) => (
  <Group value={value} exclusive size="small" onChange={(_, next: T | null) => next && onChange(next)} aria-label={ariaLabel}>
    {options.map((option) => (
      <ToggleButton key={option.value} value={option.value}>
        {option.label}
        {option.count !== undefined && <span className="count">{option.count}</span>}
      </ToggleButton>
    ))}
  </Group>
);

export default FilterGroup;
