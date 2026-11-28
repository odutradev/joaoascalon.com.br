import { alpha, styled } from "@mui/material/styles";

type Tone = "success" | "error" | "default";

const noTone = (prop: string) => !prop.startsWith("$");

export const TypeIcon = styled("span", { shouldForwardProp: noTone })<{ $tone: Tone }>`
  display: grid;
  place-items: center;
  flex-shrink: 0;
  width: 36px;
  height: 36px;
  border-radius: 50%;
  color: ${({ theme, $tone }) => ($tone === "default" ? theme.palette.text.secondary : theme.palette[$tone].main)};
  background: ${({ theme, $tone }) =>
    $tone === "default" ? theme.palette.action.hover : alpha(theme.palette[$tone].main, 0.12)};
`;

export const Amount = styled("span", { shouldForwardProp: noTone })<{ $tone: Tone; $isPending: boolean }>`
  flex-shrink: 0;
  font-weight: 600;
  white-space: nowrap;
  font-variant-numeric: tabular-nums;
  color: ${({ theme, $tone }) => ($tone === "default" ? theme.palette.text.primary : theme.palette[$tone].main)};
  opacity: ${({ $isPending }) => ($isPending ? 0.6 : 1)};
`;
