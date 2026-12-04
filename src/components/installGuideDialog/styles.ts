import { alpha, styled } from "@mui/material/styles";

export const Steps = styled("ol")`
  display: flex;
  flex-direction: column;
  gap: ${({ theme }) => theme.spacing(1.5)};
  margin: ${({ theme }) => theme.spacing(1, 0, 0)};
  padding: 0;
  list-style: none;
  counter-reset: step;
`;

export const Step = styled("li")`
  display: flex;
  align-items: center;
  gap: ${({ theme }) => theme.spacing(1.5)};
  color: ${({ theme }) => theme.palette.text.primary};
  font-size: 0.9375rem;
  counter-increment: step;

  &::before {
    content: counter(step);
    display: inline-flex;
    align-items: center;
    justify-content: center;
    flex-shrink: 0;
    width: 28px;
    height: 28px;
    border-radius: 50%;
    background: ${({ theme }) => alpha(theme.palette.primary.main, 0.12)};
    color: ${({ theme }) => theme.palette.primary.main};
    font-size: 0.8125rem;
    font-weight: 700;
  }

  svg {
    vertical-align: middle;
    color: ${({ theme }) => theme.palette.primary.main};
  }
`;
