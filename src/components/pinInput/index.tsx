import { useEffect, useRef, useState } from "react";

import { Container, Digit } from "./styles";

import type { ClipboardEvent, KeyboardEvent } from "react";
import type { PinInputProps } from "./types";

const PinInput = ({ length = 5, onComplete, onChange, error, disabled }: PinInputProps) => {
  const [pin, setPin] = useState<string[]>(() => Array(length).fill(""));
  const inputRefs = useRef<(HTMLInputElement | null)[]>([]);

  useEffect(() => {
    inputRefs.current[0]?.focus();
  }, []);

  // PIN errado: limpa e volta para o primeiro dígito
  useEffect(() => {
    if (!error) return;
    setPin(Array(length).fill(""));
    inputRefs.current[0]?.focus();
  }, [error, length]);

  const commit = (next: string[]) => {
    setPin(next);
    onChange?.();
    if (next.every(Boolean)) onComplete(next.join(""));
  };

  const handleChange = (index: number, value: string) => {
    const digit = value.replace(/\D/g, "").slice(-1);
    if (!digit && value) return;
    const next = [...pin];
    next[index] = digit;
    if (digit && index < length - 1) inputRefs.current[index + 1]?.focus();
    commit(next);
  };

  const handleKeyDown = (index: number, event: KeyboardEvent<HTMLInputElement>) => {
    if (event.key === "Backspace" && !pin[index] && index > 0) inputRefs.current[index - 1]?.focus();
  };

  const handlePaste = (event: ClipboardEvent) => {
    event.preventDefault();
    const digits = event.clipboardData.getData("text").replace(/\D/g, "").slice(0, length).split("");
    if (digits.length === 0) return;
    const next = Array.from({ length }, (_, index) => digits[index] ?? "");
    inputRefs.current[Math.min(digits.length, length - 1)]?.focus();
    commit(next);
  };

  return (
    <Container role="group" aria-label="PIN">
      {pin.map((digit, index) => (
        <Digit
          key={index}
          ref={(element) => {
            inputRefs.current[index] = element;
          }}
          type="password"
          inputMode="numeric"
          autoComplete="one-time-code"
          maxLength={1}
          value={digit}
          disabled={disabled}
          $hasError={!!error}
          $isFilled={!!digit}
          aria-label={`Dígito ${index + 1}`}
          onChange={(event) => handleChange(index, event.target.value)}
          onKeyDown={(event) => handleKeyDown(index, event)}
          onPaste={handlePaste}
        />
      ))}
    </Container>
  );
};

export default PinInput;
