import { styled } from "@mui/material/styles";

import Surface from "@components/surface";

export const Container = styled(Surface)`
  display: flex;
  flex-direction: column;
  gap: ${({ theme }) => theme.spacing(0.5)};
  min-width: 0;
  padding: ${({ theme }) => theme.spacing(2)};
`;

export const Label = styled("span")`
  display: flex;
  align-items: center;
  gap: ${({ theme }) => theme.spacing(0.75)};
  color: ${({ theme }) => theme.palette.text.secondary};
  font-size: 0.8125rem;
  font-weight: 500;
`;
