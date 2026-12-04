import { styled } from "@mui/material/styles";

export const Container = styled("div")`
  display: flex;
  flex-direction: column;
  gap: ${({ theme }) => theme.spacing(0.75)};
  min-width: 0;

  & .MuiToggleButtonGroup-root {
    flex-wrap: wrap;
  }
`;
