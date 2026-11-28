import { styled } from "@mui/material/styles";

export const Container = styled("div", { shouldForwardProp: (prop) => prop !== "$fullScreen" })<{ $fullScreen: boolean }>`
  display: flex;
  align-items: center;
  justify-content: center;
  width: 100%;
  min-height: ${({ $fullScreen }) => ($fullScreen ? "100dvh" : "40vh")};
`;
