import { styled } from "@mui/material/styles";

import Mascot from "@components/mascot";

// Tela cheia, sem menu e sem rolagem
export const Container = styled("main")`
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  gap: ${({ theme }) => theme.spacing(2)};
  height: 100vh;
  height: 100dvh;
  overflow: hidden;
  padding: ${({ theme }) => theme.spacing(3, 2)};
  text-align: center;
  background-color: ${({ theme }) => theme.palette.background.default};
`;

// "&&" vence o tamanho fixo do componente Mascot
export const HeroMascot = styled(Mascot)`
  && {
    --mascot-height: min(46dvh, 360px);
    height: var(--mascot-height);
    width: calc(var(--mascot-height) * 0.8);
  }
`;

export const Title = styled("h1")`
  margin: 0;
  font-size: clamp(2rem, 5vw, 2.75rem);
  font-weight: 700;
  letter-spacing: -0.02em;
  color: ${({ theme }) => theme.palette.text.primary};
`;
