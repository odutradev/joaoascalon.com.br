import { Snackbar } from "@mui/material";
import { styled } from "@mui/material/styles";

export const UpdateSnackbar = styled(Snackbar)`
  bottom: calc(${({ theme }) => theme.spacing(10)} + env(safe-area-inset-bottom));

  ${({ theme }) => theme.breakpoints.up("md")} {
    bottom: ${({ theme }) => theme.spacing(3)};
  }
`;
