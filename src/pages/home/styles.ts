import { styled } from "@mui/material/styles";

export const BalanceCard = styled("section")`
  display: flex;
  flex-direction: column;
  gap: ${({ theme }) => theme.spacing(0.5)};
  margin-bottom: ${({ theme }) => theme.spacing(4)};

  & .MuiTypography-h3 {
    font-size: 2.25rem;

    ${({ theme }) => theme.breakpoints.up("sm")} {
      font-size: 2.75rem;
    }
  }
`;

export const QuickActions = styled("div")`
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: ${({ theme }) => theme.spacing(1)};
  margin-top: ${({ theme }) => theme.spacing(2)};

  ${({ theme }) => theme.breakpoints.up("sm")} {
    display: flex;
  }
`;

export const Section = styled("section")`
  margin-bottom: ${({ theme }) => theme.spacing(4)};
`;

export const StatsGrid = styled("div")`
  display: grid;
  grid-template-columns: repeat(2, minmax(0, 1fr));
  gap: ${({ theme }) => theme.spacing(1.5)};

  & > :last-child {
    grid-column: 1 / -1;
  }

  ${({ theme }) => theme.breakpoints.up("sm")} {
    grid-template-columns: repeat(3, minmax(0, 1fr));

    & > :last-child {
      grid-column: auto;
    }
  }
`;

export const EventsGrid = styled("div")`
  display: grid;
  grid-template-columns: minmax(0, 1fr);
  gap: ${({ theme }) => theme.spacing(1.5)};

  ${({ theme }) => theme.breakpoints.up("sm")} {
    grid-template-columns: repeat(2, minmax(0, 1fr));
  }

  ${({ theme }) => theme.breakpoints.up("lg")} {
    grid-template-columns: repeat(3, minmax(0, 1fr));
  }
`;
