import { styled } from "@mui/material/styles";

// Só define padding quando pedido, para não sobrescrever o padding de quem estende a superfície
export const Container = styled("div", {
  shouldForwardProp: (prop) => prop !== "$padded"
})<{ $padded: boolean }>`
  border: 1px solid ${({ theme }) => theme.palette.divider};
  border-radius: ${({ theme }) => theme.shape.borderRadius}px;
  background: ${({ theme }) => theme.palette.background.paper};
  ${({ theme, $padded }) => ($padded ? `padding: ${theme.spacing(2.5)};` : "")}
`;
