export interface UseSignInPage {
  isAuthenticated: boolean;
  hasError: boolean;
  handlePinComplete: (pin: string) => void;
  handlePinChange: () => void;
}
