import { styled } from "@mui/material/styles";
import { Box, Card } from "@mui/material";

export const Container = styled(Box)`
  display: flex;
  flex-direction: column;
  max-width: 1100px;
  min-height: 100vh;
  margin: 0 auto;
  padding: ${({ theme }) => theme.spacing(2)};

  ${({ theme }) => theme.breakpoints.up("sm")} {
    padding: ${({ theme }) => theme.spacing(3)};
  }
`;

export const EventGrid = styled(Box)`
  display: grid;
  grid-template-columns: 1fr;
  gap: ${({ theme }) => theme.spacing(2)};

  ${({ theme }) => theme.breakpoints.up("sm")} {
    grid-template-columns: repeat(2, 1fr);
  }

  ${({ theme }) => theme.breakpoints.up("md")} {
    grid-template-columns: repeat(3, 1fr);
  }
`;

export const EventCard = styled(Card)`
  height: 100%;
  border: 1px solid ${({ theme }) => theme.palette.divider};
`;

export const CardBody = styled(Box)`
  display: flex;
  flex-direction: column;
  gap: ${({ theme }) => theme.spacing(1.5)};
  padding: ${({ theme }) => theme.spacing(2)};
`;

export const CountRow = styled(Box)`
  display: flex;
  flex-wrap: wrap;
  gap: ${({ theme }) => theme.spacing(0.75)};
`;
