import { styled } from "@mui/material/styles";

export const SearchBar = styled("div")`
  margin-bottom: ${({ theme }) => theme.spacing(1.5)};

  ${({ theme }) => theme.breakpoints.up("sm")} {
    max-width: 420px;
  }
`;

export const Details = styled("div")`
  display: flex;
  flex-wrap: wrap;
  column-gap: ${({ theme }) => theme.spacing(1.5)};
  color: ${({ theme }) => theme.palette.text.secondary};
  font-size: 0.875rem;
`;
