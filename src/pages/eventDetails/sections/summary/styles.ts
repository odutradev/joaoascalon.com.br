import { styled } from "@mui/material/styles";

import Surface from "@components/surface";

export const GoalCard = styled(Surface)`
  padding: ${({ theme }) => theme.spacing(2.5)};
  margin-bottom: ${({ theme }) => theme.spacing(1.5)};
`;

export const GoalRow = styled("div")`
  display: flex;
  flex-wrap: wrap;
  align-items: baseline;
  gap: ${({ theme }) => theme.spacing(0.5, 1.5)};
  margin-bottom: ${({ theme }) => theme.spacing(1.5)};
`;
