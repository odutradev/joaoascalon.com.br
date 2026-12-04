export interface OptionGroupItem<T extends string | number> {
  value: T;
  label: string;
}

export interface OptionGroupProps<T extends string | number> {
  label: string;
  value: T;
  options: readonly OptionGroupItem<T>[];
  onChange: (value: T) => void;
}
