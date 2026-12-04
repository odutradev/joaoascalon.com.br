import { alpha, styled } from "@mui/material/styles";

import Mascot from "@components/mascot";

export const Container = styled("main")`
  display: grid;
  grid-template-rows: 1fr auto;
  height: 100vh;
  height: 100dvh;
  overflow: hidden;
  padding: ${({ theme }) => theme.spacing(3, 2, 2)};
  background-color: ${({ theme }) => theme.palette.background.default};
`;

export const Hero = styled("div")`
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  gap: ${({ theme }) => theme.spacing(3)};
  width: 100%;
  max-width: 960px;
  min-height: 0;
  margin: 0 auto;
  text-align: center;

  ${({ theme }) => theme.breakpoints.up("md")} {
    flex-direction: row-reverse;
    justify-content: space-between;
    gap: ${({ theme }) => theme.spacing(8)};
    text-align: left;
  }
`;

export const Stage = styled("div")`
  --stage-size: min(42dvh, 82vw, 320px);
  display: grid;
  place-items: end center;
  flex-shrink: 0;
  width: var(--stage-size);
  height: var(--stage-size);
  border-radius: 50%;
  background: ${({ theme }) => alpha(theme.palette.primary.main, 0.12)};

  ${({ theme }) => theme.breakpoints.up("md")} {
    --stage-size: min(64dvh, 440px);
  }
`;

export const HeroMascot = styled(Mascot)`
  && {
    height: calc(var(--stage-size) * 1.02);
    width: calc(var(--stage-size) * 1.02 * 0.8);
  }
`;

export const Text = styled("div")`
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: ${({ theme }) => theme.spacing(1.5)};
  max-width: 420px;

  ${({ theme }) => theme.breakpoints.up("md")} {
    align-items: flex-start;
  }

  & > button {
    margin-top: ${({ theme }) => theme.spacing(1.5)};
  }
`;

export const Eyebrow = styled("span")`
  color: ${({ theme }) => theme.palette.primary.main};
  font-size: 0.8125rem;
  font-weight: 600;
  letter-spacing: 0.08em;
  text-transform: uppercase;
`;

export const Title = styled("h1")`
  margin: 0;
  font-size: clamp(2.25rem, 6vw, 3.5rem);
  font-weight: 700;
  line-height: 1.05;
  letter-spacing: -0.03em;
  color: ${({ theme }) => theme.palette.text.primary};
`;

export const Description = styled("p")`
  margin: 0;
  font-size: 1.0625rem;
  line-height: 1.5;
  color: ${({ theme }) => theme.palette.text.secondary};
`;

export const Footer = styled("footer")`
  text-align: center;
  font-size: 0.75rem;
  color: ${({ theme }) => theme.palette.text.disabled};
`;
