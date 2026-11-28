import { styled } from "@mui/material/styles";
import { Box } from "@mui/material";

export const FieldsGrid = styled(Box)`
  display: grid;
  grid-template-columns: minmax(0, 1fr);
  gap: ${({ theme }) => theme.spacing(2)};
  padding-top: ${({ theme }) => theme.spacing(1)};
`;
