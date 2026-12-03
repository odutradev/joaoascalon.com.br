import { keyframes, styled } from "@mui/material/styles";

import type { MascotRootProps } from "./types";

const float = keyframes`
  0%, 100% { transform: translateY(0); }
  50% { transform: translateY(-6%); }
`;

const wave = keyframes`
  0%, 60%, 100% { transform: rotate(0deg); }
  15%, 45% { transform: rotate(-18deg); }
  30% { transform: rotate(-6deg); }
`;

const blink = keyframes`
  0%, 90%, 100% { transform: scaleY(1); }
  94% { transform: scaleY(0.1); }
`;

// As animações mexem nas partes do SVG pelos ids que ele já traz (#arm-right, #eyes)
export const Root = styled("span", {
  shouldForwardProp: (prop) => !String(prop).startsWith("$")
})<MascotRootProps>`
  display: inline-flex;
  flex-shrink: 0;
  width: ${({ $width }) => $width}px;
  height: ${({ $height }) => $height}px;
  line-height: 0;

  & > svg {
    width: 100%;
    height: 100%;
    overflow: visible;
    animation: ${({ $animation }) => ($animation === "float" ? float : "none")} 3.2s ease-in-out infinite;
  }

  & #arm-right {
    transform-box: fill-box;
    transform-origin: 50% 15%;
    animation: ${({ $animation }) => ($animation === "wave" ? wave : "none")} 2.4s ease-in-out infinite;
  }

  & #eyes {
    transform-box: fill-box;
    transform-origin: 50% 50%;
    animation: ${({ $animation }) => ($animation === "blink" ? blink : "none")} 4s ease-in-out infinite;
  }

  @media (prefers-reduced-motion: reduce) {
    & > svg,
    & #arm-right,
    & #eyes {
      animation: none;
    }
  }
`;
