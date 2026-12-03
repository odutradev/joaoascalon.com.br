import { Button, Typography } from "@mui/material";

import SectionHeader from "@components/sectionHeader";
import Mascot from "@components/mascot";
import defaultConfig from "@assets/config/default";
import { mascotSizes } from "@assets/data/mascot";
import { Body, CaseCard, Code, Example, Grid, HeaderMock, SizeRow, Stack } from "./styles";

import type { ReactNode } from "react";
import type { MascotSize } from "@utils/types/mascot";

interface UseCase {
  title: string;
  description: string;
  code: string;
  example: ReactNode;
}

const sizes = Object.keys(mascotSizes) as MascotSize[];

const useCases: UseCase[] = [
  {
    title: "Avatar",
    description: "O selo em cinco tamanhos prontos, de ícone a destaque.",
    code: `<Mascot variant="badge" size="sm" />`,
    example: (
      <SizeRow>
        {sizes.map((size) => (
          <Mascot key={size} variant="badge" size={size === "xl" ? 96 : size} label={`Selo tamanho ${size}`} />
        ))}
      </SizeRow>
    )
  },
  {
    title: "Logo no cabeçalho",
    description: "Selo pequeno ao lado do nome, decorativo porque o texto já diz o que é.",
    code: `<Mascot variant="badge" size="sm" decorative />\n<Typography>${defaultConfig.title}</Typography>`,
    example: (
      <HeaderMock>
        <Mascot variant="badge" size="sm" decorative />
        <Typography fontWeight={700}>{defaultConfig.title}</Typography>
      </HeaderMock>
    )
  },
  {
    title: "Boas-vindas",
    description: "Corpo inteiro acenando para receber quem entra.",
    code: `<Mascot size="md" animation="wave" />`,
    example: (
      <Stack>
        <Mascot size="md" animation="wave" />
        <Typography fontWeight={600}>Olá! Bom te ver por aqui.</Typography>
      </Stack>
    )
  },
  {
    title: "Carregando",
    description: "Flutuando enquanto os dados chegam.",
    code: `<Mascot size="sm" animation="float" decorative />`,
    example: (
      <Stack role="status">
        <Mascot size="sm" animation="float" decorative />
        <Typography variant="body2" color="text.secondary">
          Carregando...
        </Typography>
      </Stack>
    )
  },
  {
    title: "Lista vazia",
    description: "Piscando para deixar o estado vazio menos frio.",
    code: `<Mascot size="md" animation="blink" decorative />`,
    example: (
      <Stack>
        <Mascot size="md" animation="blink" decorative />
        <Typography fontWeight={600}>Nada por aqui ainda</Typography>
      </Stack>
    )
  },
  {
    title: "Dentro de botão",
    description: "Selo como ícone de ação, no tamanho xs.",
    code: `<Button startIcon={<Mascot variant="badge" size="xs" decorative />}>`,
    example: (
      <Button variant="outlined" startIcon={<Mascot variant="badge" size="xs" decorative />}>
        Falar com o João
      </Button>
    )
  }
];

const UseCasesSection = () => (
  <section aria-labelledby="mascot-use-cases-title">
    <SectionHeader id="mascot-use-cases-title" title="Como usar o componente" />
    <Typography variant="body2" color="text.secondary" mb={1.5}>
      O componente <code>Mascot</code> fica em <code>@components/mascot</code> e aceita versão, tamanho, animação e texto
      para leitores de tela.
    </Typography>
    <Grid>
      {useCases.map(({ title, description, code, example }) => (
        <li key={title}>
          <CaseCard>
            <Example>{example}</Example>
            <Body>
              <Typography fontWeight={600} component="h3">
                {title}
              </Typography>
              <Typography variant="body2" color="text.secondary">
                {description}
              </Typography>
              <Code>
                <code>{code}</code>
              </Code>
            </Body>
          </CaseCard>
        </li>
      ))}
    </Grid>
  </section>
);

export default UseCasesSection;
