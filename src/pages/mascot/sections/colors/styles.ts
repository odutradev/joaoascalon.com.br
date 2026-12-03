import { ButtonBase } from "@mui/material";
import { styled } from "@mui/material/styles";

export const Grid = styled("ul")`
  display: grid;
  grid-template-columns: repeat(2, minmax(0, 1fr));
  gap: ${({ theme }) => theme.spacing(1.5)};
  margin: 0;
  padding: 0;
  list-style: none;

  ${({ theme }) => theme.breakpoints.up("sm")} {
    grid-template-columns: repeat(3, minmax(0, 1fr));
  }

  ${({ theme }) => theme.breakpoints.up("md")} {
    grid-template-columns: repeat(4, minmax(0, 1fr));
  }
`;

export const ColorButton = styled(ButtonBase)`
  display: flex;
  flex-direction: column;
  align-items: stretch;
  width: 100%;
  height: 100%;
  overflow: hidden;
  text-align: left;
  border: 1px solid ${({ theme }) => theme.palette.divider};
  border-radius: ${({ theme }) => theme.shape.borderRadius}px;
  background: ${({ theme }) => theme.palette.background.paper};
  transition: border-color 0.15s;

  &:hover {
    border-color: ${({ theme }) => theme.palette.text.secondary};
  }
`;

export const Swatch = styled("span", {
  shouldForwardProp: (prop) => prop !== "$color"
})<{ $color: string }>`
  display: block;
  height: 72px;
  background: ${({ $color }) => $color};
  border-bottom: 1px solid ${({ theme }) => theme.palette.divider};
`;

export const Info = styled("span")`
  display: flex;
  flex-direction: column;
  gap: ${({ theme }) => theme.spacing(0.25)};
  padding: ${({ theme }) => theme.spacing(1.25, 1.5, 1.5)};
`;

export const HexRow = styled("span")`
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: ${({ theme }) => theme.spacing(1)};
  color: ${({ theme }) => theme.palette.text.secondary};
  font-size: 0.8125rem;
  font-variant-numeric: tabular-nums;
`;
