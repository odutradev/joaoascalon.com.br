import { styled } from "@mui/material/styles";

export const TabsBar = styled("div")`
  margin-bottom: ${({ theme }) => theme.spacing(2)};
  border-bottom: 1px solid ${({ theme }) => theme.palette.divider};
`;

export const EventInfo = styled("p")`
  margin: ${({ theme }) => theme.spacing(-2, 0, 2)};
  color: ${({ theme }) => theme.palette.text.secondary};
  font-size: 0.875rem;
`;
