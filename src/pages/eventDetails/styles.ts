import { styled } from "@mui/material/styles";

export const TabsBar = styled("div")`
  margin-bottom: ${({ theme }) => theme.spacing(2)};
  border-bottom: 1px solid ${({ theme }) => theme.palette.divider};
`;

export const InfoRow = styled("div")`
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: ${({ theme }) => theme.spacing(1.5)};
  margin: ${({ theme }) => theme.spacing(-2, 0, 2.5)};

  & > :last-child {
    flex-shrink: 0;
  }
`;

export const EventInfo = styled("p")`
  min-width: 0;
  margin: 0;
  color: ${({ theme }) => theme.palette.text.secondary};
  font-size: 0.875rem;
`;
