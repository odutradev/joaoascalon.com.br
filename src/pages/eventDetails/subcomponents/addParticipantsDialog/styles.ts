import { styled } from "@mui/material/styles";

export const TabsBar = styled("div")`
  padding: ${({ theme }) => theme.spacing(0, 3.5)};
  border-bottom: 1px solid ${({ theme }) => theme.palette.divider};
`;

export const Content = styled("div")`
  display: flex;
  flex-direction: column;
  gap: ${({ theme }) => theme.spacing(1.5)};
  padding-top: ${({ theme }) => theme.spacing(2.5)};
`;

export const SelectAllRow = styled("div")`
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: ${({ theme }) => theme.spacing(1)};
  padding-left: ${({ theme }) => theme.spacing(0.5)};
`;

export const MemberList = styled("ul")`
  list-style: none;
  margin: 0;
  padding: 0;
  height: min(320px, 45dvh);
  overflow-y: auto;
  border: 1px solid ${({ theme }) => theme.palette.divider};
  border-radius: ${({ theme }) => theme.shape.borderRadius}px;

  & > li + li {
    border-top: 1px solid ${({ theme }) => theme.palette.divider};
  }
`;

export const MemberOption = styled("label")`
  display: flex;
  align-items: center;
  gap: ${({ theme }) => theme.spacing(1)};
  padding: ${({ theme }) => theme.spacing(0.75, 2, 0.75, 1)};
  cursor: pointer;

  &:hover {
    background: ${({ theme }) => theme.palette.action.hover};
  }
`;

export const OptionText = styled("span")`
  display: flex;
  flex-direction: column;
  flex: 1;
  min-width: 0;
`;

export const EmptyMessage = styled("div")`
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  gap: ${({ theme }) => theme.spacing(1.5)};
  height: 100%;
  padding: ${({ theme }) => theme.spacing(3)};
  text-align: center;
  color: ${({ theme }) => theme.palette.text.secondary};
`;
