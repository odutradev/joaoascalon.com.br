import { styled } from "@mui/material/styles";

export const Sections = styled("div")`
  display: flex;
  flex-direction: column;
  gap: ${({ theme }) => theme.spacing(5)};
`;
