import { styled } from "@mui/material/styles";
import { Card as MuiCard } from "@mui/material";

export const Card = styled(MuiCard)`
  height: 100%;
  transition: border-color 0.15s;

  &:hover {
    border-color: ${({ theme }) => theme.palette.text.disabled};
  }
`;

export const Body = styled("div")`
  display: flex;
  flex-direction: column;
  gap: ${({ theme }) => theme.spacing(2)};
  padding: ${({ theme }) => theme.spacing(2)};
`;

export const Heading = styled("div")`
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: ${({ theme }) => theme.spacing(1)};

  & > p {
    min-width: 0;
  }

  & > .MuiChip-root {
    flex-shrink: 0;
  }
`;

export const ProgressLabels = styled("div")`
  display: flex;
  align-items: baseline;
  justify-content: space-between;
  gap: ${({ theme }) => theme.spacing(1)};
  margin-bottom: ${({ theme }) => theme.spacing(1)};
`;

export const Counts = styled("div")`
  display: flex;
  flex-wrap: wrap;
  gap: ${({ theme }) => theme.spacing(0.5, 1.5)};
  color: ${({ theme }) => theme.palette.text.secondary};
  font-size: 0.8125rem;

  & .paid {
    color: ${({ theme }) => theme.palette.success.main};
  }

  & .pending {
    color: ${({ theme }) => theme.palette.warning.main};
  }
`;
