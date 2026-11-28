import { styled } from "@mui/material/styles";

export const GoalCard = styled("div")`
  padding: ${({ theme }) => theme.spacing(2.5)};
  margin-bottom: ${({ theme }) => theme.spacing(1.5)};
  border: 1px solid ${({ theme }) => theme.palette.divider};
  border-radius: ${({ theme }) => theme.shape.borderRadius}px;
  background: ${({ theme }) => theme.palette.background.paper};
`;

export const GoalRow = styled("div")`
  display: flex;
  flex-wrap: wrap;
  align-items: baseline;
  gap: ${({ theme }) => theme.spacing(0.5, 1.5)};
  margin-bottom: ${({ theme }) => theme.spacing(1.5)};
`;

export const StatsGrid = styled("div")`
  display: grid;
  grid-template-columns: repeat(2, minmax(0, 1fr));
  gap: ${({ theme }) => theme.spacing(1.5)};
  margin-bottom: ${({ theme }) => theme.spacing(4)};

  & > :first-of-type {
    grid-column: 1 / -1;
  }

  ${({ theme }) => theme.breakpoints.up("sm")} {
    grid-template-columns: repeat(3, minmax(0, 1fr));

    & > :first-of-type {
      grid-column: auto;
    }
  }
`;
