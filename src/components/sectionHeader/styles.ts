import { styled } from "@mui/material/styles";

export const Container = styled("div")`
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  justify-content: space-between;
  gap: ${({ theme }) => theme.spacing(1)};
  min-height: 40px;
  margin-bottom: ${({ theme }) => theme.spacing(1.5)};
`;
