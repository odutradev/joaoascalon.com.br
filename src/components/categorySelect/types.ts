import type { Category } from "@utils/types/models/category";

export interface CategorySelectProps {
  options: Category[];
  value: string;
  onChange: (key: string) => void;
  error?: string;
}
