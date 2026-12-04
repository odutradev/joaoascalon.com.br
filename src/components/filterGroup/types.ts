export interface FilterOption<T extends string> {
  value: T;
  label: string;
  count?: number;
}

export interface FilterGroupProps<T extends string> {
  value: T;
  options: readonly FilterOption<T>[];
  onChange: (value: T) => void;
  ariaLabel: string;
}
