export interface PinInputProps {
  length?: number;
  onComplete: (pin: string) => void;
  onChange?: () => void;
  error?: boolean;
  disabled?: boolean;
}
