import { styled } from "@mui/material/styles";

export const Container = styled("header")`
  display: flex;
  align-items: center;
  gap: ${({ theme }) => theme.spacing(1)};
  min-height: 48px;
  margin-bottom: ${({ theme }) => theme.spacing(3)};
`;

export const Title = styled("h1")`
  flex: 1;
  min-width: 0;
  margin: 0;
  overflow: hidden;
  font-size: 1.375rem;
  font-weight: 700;
  letter-spacing: -0.01em;
  text-overflow: ellipsis;
  white-space: nowrap;

  ${({ theme }) => theme.breakpoints.up("sm")} {
    font-size: 1.5rem;
  }
`;

export const Actions = styled("div")`
  display: flex;
  flex-shrink: 0;
  align-items: center;
  gap: ${({ theme }) => theme.spacing(1)};
`;
