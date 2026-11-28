import { styled } from "@mui/material/styles";

export const List = styled("ul")`
  list-style: none;
  margin: 0;
  padding: 0;
  overflow: hidden;
  border: 1px solid ${({ theme }) => theme.palette.divider};
  border-radius: ${({ theme }) => theme.shape.borderRadius}px;
  background: ${({ theme }) => theme.palette.background.paper};

  & > li + li {
    border-top: 1px solid ${({ theme }) => theme.palette.divider};
  }
`;

export const ListRow = styled("li", { shouldForwardProp: (prop) => prop !== "$clickable" })<{ $clickable?: boolean }>`
  display: flex;
  align-items: center;
  gap: ${({ theme }) => theme.spacing(1.5)};
  min-height: 60px;
  padding: ${({ theme }) => theme.spacing(1.25, 2)};
  cursor: ${({ $clickable }) => ($clickable ? "pointer" : "default")};
  transition: background-color 0.12s;

  &:hover {
    background: ${({ theme, $clickable }) => ($clickable ? theme.palette.action.hover : "transparent")};
  }
`;

export const RowText = styled("div")`
  flex: 1;
  min-width: 0;
`;

export const GroupLabel = styled("li")`
  padding: ${({ theme }) => theme.spacing(1, 2)};
  color: ${({ theme }) => theme.palette.text.secondary};
  background: ${({ theme }) => theme.palette.action.hover};
  font-size: 0.75rem;
  font-weight: 600;
`;
