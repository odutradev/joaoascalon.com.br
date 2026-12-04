import { Button } from "@mui/material";
import { alpha, keyframes, styled } from "@mui/material/styles";

import { mascotBrand } from "@assets/data/mascot";
import Mascot from "@components/mascot";

const spin = keyframes`
  to { transform: rotate(360deg); }
`;

const rise = keyframes`
  from { opacity: 0; transform: translateY(16px); }
  to { opacity: 1; transform: translateY(0); }
`;

// Tela cheia, sem menu e sem rolagem, com brilhos roxo e azul das cores do João ao fundo
export const Container = styled("main")`
  position: relative;
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  gap: ${({ theme }) => theme.spacing(1)};
  height: 100vh;
  height: 100dvh;
  overflow: hidden;
  padding: ${({ theme }) => theme.spacing(3, 2)};
  padding-bottom: calc(${({ theme }) => theme.spacing(3)} + env(safe-area-inset-bottom));
  text-align: center;
  isolation: isolate;
  background:
    radial-gradient(60% 50% at 15% 10%, ${({ theme }) => alpha(mascotBrand.purple, theme.palette.mode === "dark" ? 0.35 : 0.18)}, transparent 70%),
    radial-gradient(55% 45% at 85% 90%, ${({ theme }) => alpha(mascotBrand.sky, theme.palette.mode === "dark" ? 0.25 : 0.22)}, transparent 70%),
    ${({ theme }) => theme.palette.background.default};

  /* textura de pontinhos bem leve */
  &::before {
    content: "";
    position: absolute;
    inset: 0;
    z-index: -1;
    background-image: radial-gradient(${({ theme }) => alpha(theme.palette.text.primary, 0.08)} 1px, transparent 1px);
    background-size: 22px 22px;
    mask-image: radial-gradient(70% 70% at 50% 45%, #000, transparent);
  }
`;

// Palco redondo atrás do mascote, com um anel tracejado girando devagar
export const Stage = styled("div")`
  --stage-size: min(42dvh, 78vw, 380px);
  position: relative;
  display: grid;
  place-items: center;
  width: var(--stage-size);
  height: var(--stage-size);
  /* o mascote passa da borda de baixo do palco: reserva esse espaço */
  margin-bottom: calc(var(--stage-size) * 0.2);
  animation: ${rise} 0.6s ease-out both;

  &::before {
    content: "";
    position: absolute;
    inset: 6%;
    border-radius: 50%;
    background: radial-gradient(circle at 35% 30%, ${alpha(mascotBrand.sky, 0.55)}, ${alpha(mascotBrand.navy, 0.9)} 70%);
    box-shadow: 0 30px 80px ${alpha(mascotBrand.purple, 0.35)};
  }

  &::after {
    content: "";
    position: absolute;
    inset: 0;
    border-radius: 50%;
    border: 2px dashed ${alpha(mascotBrand.purpleLight, 0.55)};
    animation: ${spin} 40s linear infinite;
  }

  @media (prefers-reduced-motion: reduce) {
    animation: none;

    &::after {
      animation: none;
    }
  }
`;

// O mascote é um pouco maior que o palco e "sai" por baixo dele; "&&" vence o tamanho fixo do componente
export const HeroMascot = styled(Mascot)`
  && {
    position: relative;
    z-index: 1;
    --mascot-height: calc(var(--stage-size) * 1.05);
    height: var(--mascot-height);
    width: calc(var(--mascot-height) * 0.8);
    margin-top: calc(var(--stage-size) * 0.12);
    filter: drop-shadow(0 16px 24px ${alpha("#000", 0.35)});
  }
`;

export const Overline = styled("p")`
  margin: 0;
  color: ${({ theme }) => (theme.palette.mode === "dark" ? mascotBrand.purpleLight : mascotBrand.purple)};
  font-size: 0.8125rem;
  font-weight: 700;
  letter-spacing: 0.18em;
  text-transform: uppercase;
  animation: ${rise} 0.6s 0.1s ease-out both;
`;

export const Title = styled("h1")`
  margin: 0;
  font-size: clamp(2.25rem, 6vw, 3.75rem);
  font-weight: 800;
  line-height: 1.05;
  letter-spacing: -0.03em;
  background: linear-gradient(90deg, ${({ theme }) => theme.palette.text.primary} 30%, ${mascotBrand.sky});
  -webkit-background-clip: text;
  background-clip: text;
  color: transparent;
  animation: ${rise} 0.6s 0.15s ease-out both;
`;

export const CashButton = styled(Button)`
  margin-top: ${({ theme }) => theme.spacing(3)};
  min-height: 52px;
  padding-inline: ${({ theme }) => theme.spacing(3.5)};
  border-radius: 999px;
  background: linear-gradient(135deg, ${mascotBrand.purple}, ${mascotBrand.navy});
  color: ${mascotBrand.cream};
  font-size: 1rem;
  box-shadow: 0 10px 30px ${alpha(mascotBrand.purple, 0.4)};
  animation: ${rise} 0.6s 0.25s ease-out both;
  transition: transform 0.15s, box-shadow 0.15s;

  &:hover {
    transform: translateY(-2px);
    box-shadow: 0 14px 36px ${alpha(mascotBrand.purple, 0.5)};
  }

  @media (prefers-reduced-motion: reduce) {
    animation: none;
    transition: none;
  }
`;
