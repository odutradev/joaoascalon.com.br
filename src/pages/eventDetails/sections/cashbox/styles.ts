import { styled } from "@mui/material/styles";
import { Box, Typography } from "@mui/material";

export const SectionHeader = styled(Box)`
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  justify-content: space-between;
  gap: ${({ theme }) => theme.spacing(1)};
  margin-bottom: ${({ theme }) => theme.spacing(2)};
`;

export const CashList = styled("ul")`
  display: flex;
  flex-direction: column;
  gap: ${({ theme }) => theme.spacing(1)};
  list-style: none;
`;

export const CashRow = styled("li")`
  background: ${({ theme }) => theme.palette.background.paper};
  border-radius: ${({ theme }) => theme.shape.borderRadius}px;
  display: flex;
  align-items: center;
  gap: ${({ theme }) => theme.spacing(1.5)};
  padding: ${({ theme }) => theme.spacing(1.5, 2)};
  border: 1px solid ${({ theme }) => theme.palette.divider};
`;

export const CashRowInfo = styled(Box)`
  flex: 1;
  min-width: 0;
`;

export const Amount = styled(Typography)`
  font-weight: 700;
  white-space: nowrap;
`;
