import { styled } from "@mui/material/styles";

import Mascot from "@components/mascot";

// Tela cheia, sem menu e sem rolagem
export const Container = styled("main")`
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  gap: ${({ theme }) => theme.spacing(3)};
  height: 100vh;
  height: 100dvh;
  overflow: hidden;
  padding: ${({ theme }) => theme.spacing(3, 2)};
  padding-bottom: calc(${({ theme }) => theme.spacing(3)} + env(safe-area-inset-bottom));
  text-align: center;
`;

// O tamanho acompanha a altura da tela; "&&" vence o tamanho fixo do componente
export const HeroMascot = styled(Mascot)`
  && {
    --mascot-height: min(55dvh, 420px);
    height: var(--mascot-height);
    width: calc(var(--mascot-height) * 0.8);
  }
`;
