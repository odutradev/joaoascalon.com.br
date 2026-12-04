export interface CategoryFormDialogProps {
  open: boolean;
  title: string;
  initialLabel?: string;
  onClose: () => void;
  onSubmit: (label: string) => Promise<string | undefined>;
}
