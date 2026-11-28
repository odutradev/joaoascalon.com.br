import { alpha, styled } from "@mui/material/styles";

export const Container = styled("div")`
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  gap: ${({ theme }) => theme.spacing(1)};
  min-height: 50vh;
  padding: ${({ theme }) => theme.spacing(4, 2)};
  text-align: center;
`;

export const IconCircle = styled("div")`
  display: grid;
  place-items: center;
  width: 56px;
  height: 56px;
  margin-bottom: ${({ theme }) => theme.spacing(1)};
  border-radius: 50%;
  color: ${({ theme }) => theme.palette.error.main};
  background: ${({ theme }) => alpha(theme.palette.error.main, 0.1)};
`;

export const Actions = styled("div")`
  display: flex;
  flex-wrap: wrap;
  justify-content: center;
  gap: ${({ theme }) => theme.spacing(1)};
  margin-top: ${({ theme }) => theme.spacing(2)};
`;
