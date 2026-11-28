import { styled } from "@mui/material/styles";
import { Typography } from "@mui/material";

export const Container = styled("main")`
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  min-height: 100dvh;
  padding: ${({ theme }) => theme.spacing(3, 2)};
`;

export const Card = styled("div")`
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: ${({ theme }) => theme.spacing(3)};
  width: 100%;
  max-width: 400px;
  padding: ${({ theme }) => theme.spacing(4, 3, 2)};

  ${({ theme }) => theme.breakpoints.up("sm")} {
    padding: ${({ theme }) => theme.spacing(5, 4, 3)};
    border: 1px solid ${({ theme }) => theme.palette.divider};
    border-radius: 20px;
    background: ${({ theme }) => theme.palette.background.paper};
  }
`;

export const Footer = styled(Typography)`
  margin-top: ${({ theme }) => theme.spacing(3)};
`;
