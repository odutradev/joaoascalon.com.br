import { alpha, styled } from "@mui/material/styles";

import Surface from "@components/surface";

export const Grid = styled("ul")`
  display: grid;
  gap: ${({ theme }) => theme.spacing(1.5)};
  margin: 0;
  padding: 0;
  list-style: none;

  ${({ theme }) => theme.breakpoints.up("sm")} {
    grid-template-columns: repeat(2, minmax(0, 1fr));
  }

  ${({ theme }) => theme.breakpoints.up("lg")} {
    grid-template-columns: repeat(3, minmax(0, 1fr));
  }
`;

export const CaseCard = styled(Surface)`
  display: flex;
  flex-direction: column;
  height: 100%;
  overflow: hidden;
`;

export const Example = styled("div")`
  display: flex;
  align-items: center;
  justify-content: center;
  gap: ${({ theme }) => theme.spacing(2)};
  min-height: 168px;
  padding: ${({ theme }) => theme.spacing(2.5, 2)};
  background: ${({ theme }) => theme.palette.background.default};
  border-bottom: 1px solid ${({ theme }) => theme.palette.divider};
`;

export const Body = styled("div")`
  display: flex;
  flex-direction: column;
  gap: ${({ theme }) => theme.spacing(1)};
  flex: 1;
  padding: ${({ theme }) => theme.spacing(1.5, 2, 2)};
`;

export const Code = styled("pre")`
  margin: 0;
  margin-top: auto;
  padding: ${({ theme }) => theme.spacing(1, 1.25)};
  overflow-x: auto;
  border-radius: ${({ theme }) => theme.spacing(1)};
  background: ${({ theme }) => alpha(theme.palette.text.primary, 0.05)};
  color: ${({ theme }) => theme.palette.text.primary};
  font-family: ui-monospace, "Cascadia Code", Consolas, monospace;
  font-size: 0.75rem;
  line-height: 1.5;
`;

export const SizeRow = styled("div")`
  display: flex;
  align-items: flex-end;
  gap: ${({ theme }) => theme.spacing(1.5)};
`;

export const HeaderMock = styled("div")`
  display: flex;
  align-items: center;
  gap: ${({ theme }) => theme.spacing(1.25)};
  width: 100%;
  padding: ${({ theme }) => theme.spacing(1.25, 1.5)};
  border: 1px solid ${({ theme }) => theme.palette.divider};
  border-radius: ${({ theme }) => theme.shape.borderRadius}px;
  background: ${({ theme }) => theme.palette.background.paper};
`;

export const Stack = styled("div")`
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: ${({ theme }) => theme.spacing(1)};
  text-align: center;
`;
