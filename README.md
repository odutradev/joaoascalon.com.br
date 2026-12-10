<p align="center">
  <a href="https://joaoascalon.com.br">
    <img src=".github/assets/banner.png" alt="João Ascalon, o urso mascote do clã, ao lado do texto: Tesouraria do clã, joaoascalon.com.br. Caixa, eventos e participantes em um só lugar." width="100%">
  </a>
</p>

<p align="center">
  <a href="https://github.com/odutradev/joaoascalon.com.br/actions/workflows/ci.yml"><img src="https://github.com/odutradev/joaoascalon.com.br/actions/workflows/ci.yml/badge.svg" alt="Situação do CI"></a>
  <img src="https://img.shields.io/github/package-json/v/odutradev/joaoascalon.com.br?label=vers%C3%A3o&color=6A2785" alt="Versão atual">
  <a href="LICENSE"><img src="https://img.shields.io/badge/licen%C3%A7a-MIT-2B3A70" alt="Licença MIT"></a>
</p>

# joaoascalon.com.br

Sistema de tesouraria feito para um clã escoteiro. Controla as entradas e saídas do caixa, organiza a arrecadação dos eventos e mostra quem já pagou. Funciona no navegador e pode ser instalado no celular como aplicativo.

**Acesse:** [joaoascalon.com.br](https://joaoascalon.com.br)

## Sumário

- [Funcionalidades](#funcionalidades)
- [Perfis de acesso](#perfis-de-acesso)
- [Tecnologias](#tecnologias)
- [Como rodar](#como-rodar)
- [Variáveis de ambiente](#variáveis-de-ambiente)
- [Scripts](#scripts)
- [Estrutura do projeto](#estrutura-do-projeto)
- [Dados e API](#dados-e-api)
- [Deploy com Docker](#deploy-com-docker)
- [Segurança](#segurança)
- [Contribuindo](#contribuindo)
- [Licença](#licença)

## Funcionalidades

### Caixa

- Lançamento de entradas e saídas com categoria, data, vencimento e observações.
- Movimentações pendentes ou confirmadas, com os valores a receber e a pagar.
- Navegação por mês, filtros por tipo e busca.
- Saldo atual, entradas, saídas e resultado do mês.

### Eventos

- Valor por pessoa, meta de arrecadação e progresso até a meta.
- Participantes escolhidos na lista geral ou externos, marcados como pago, pendente ou isento.
- Caixa próprio do evento, separado do caixa do clã.
- Situações do evento: arrecadando, em execução, fechamento e encerrado.
- Encerramento com destino do saldo: enviar para o caixa ou distribuir entre quem pagou. O evento pode ser reaberto.
- Histórico do que aconteceu no evento e exportação da lista de participantes em CSV.

### Pessoas, categorias e dados

- Cadastro de pessoas com CPF, data de nascimento e registro escoteiro, todos opcionais.
- Categorias separadas para o caixa e para os eventos.
- Backup completo em JSON, restauração e exportação de cada coleção em JSON ou CSV.

### Aplicativo

- PWA instalável no Android, no iOS e no computador, com aviso de nova versão.
- Sem internet, o app abre e mostra os dados consultados nos últimos 14 dias naquele aparelho.
- Tema claro e escuro.

## Perfis de acesso

A entrada é feita com um PIN de 5 dígitos. O PIN digitado define o perfil:

| Perfil | O que pode fazer |
| :--- | :--- |
| Leitura | Ver o caixa, os eventos e as pessoas |
| Administração | Criar, editar e excluir tudo, além de acessar Categorias e Dados |

## Tecnologias

| Área | Ferramenta |
| :--- | :--- |
| Interface | [React 19](https://react.dev) e [Material UI 7](https://mui.com) |
| Linguagem | [TypeScript](https://www.typescriptlang.org) |
| Build | [Vite 6](https://vite.dev) |
| Rotas | [React Router 7](https://reactrouter.com) |
| Estado global | [Zustand](https://zustand.docs.pmnd.rs) |
| Validação | [Zod](https://zod.dev) |
| Requisições | [Axios](https://axios-http.com) |
| PWA | [vite-plugin-pwa](https://vite-pwa-org.netlify.app) e Workbox |
| Dados | KV do [PocketRun](https://github.com/odutradev/pocketrun) |
| Servidor | nginx em Docker |

## Como rodar

Você precisa do [Node.js](https://nodejs.org) 22 ou mais novo e de um aplicativo KV no [PocketRun](https://github.com/odutradev/pocketrun), com o token dele.

1. Clone o repositório e instale as dependências:

   ```bash
   git clone https://github.com/odutradev/joaoascalon.com.br.git
   cd joaoascalon.com.br
   npm ci
   ```

2. Crie o `.env` a partir do exemplo e preencha os valores:

   ```bash
   cp .env.example .env
   ```

3. Inicie o servidor de desenvolvimento:

   ```bash
   npm run dev
   ```

4. Abra [http://localhost:7100](http://localhost:7100).

## Variáveis de ambiente

| Variável | Obrigatória | Descrição |
| :--- | :---: | :--- |
| `VITE_BASEURL` | Sim | Endereço da API do PocketRun |
| `VITE_CONTROL_ACCESS` | Sim | Token do aplicativo KV, no formato `pk_live_...` |
| `VITE_PRODUCTION` | Sim | `true` em produção, `false` em desenvolvimento |
| `VITE_PIN_NORMAL` | Para entrar | PIN de 5 dígitos do perfil de leitura |
| `VITE_PIN_ADMIN` | Para entrar | PIN de 5 dígitos do perfil de administração |
| `VITE_TITLE` | Não | Nome exibido no app. O padrão é `joaoascalon.com.br` |

O build para com erro se faltar `VITE_BASEURL`, `VITE_CONTROL_ACCESS` ou `VITE_PRODUCTION`. Leia também a parte de [segurança](#segurança) antes de publicar.

## Scripts

| Comando | O que faz |
| :--- | :--- |
| `npm run dev` | Inicia o servidor de desenvolvimento na porta 7100 |
| `npm run build` | Checa os tipos e gera a versão de produção em `dist/` |
| `npm run preview` | Serve localmente o que está em `dist/` |
| `npm run lint` | Roda o ESLint |

O service worker só existe na versão de produção. Para testar a instalação do PWA, use `npm run build` e depois `npm run preview`.

## Estrutura do projeto

```text
src/
├── actions/      chamadas à API, por domínio
├── assets/       configuração, dados estáticos e o mascote
├── components/   componentes usados em mais de uma página
├── hooks/        hooks compartilhados
├── pages/        uma pasta por página, com hook, seções e subcomponentes
├── routes/       rotas públicas, privadas e por perfil
├── stores/       estado global
├── styles/       tema claro e escuro
└── utils/        funções, tipos e validações
```

As regras de arquitetura, nomes e código estão em [.claude/CLAUDE.md](.claude/CLAUDE.md).

### Mascote

O urso João Ascalon está em [src/assets/images/mascot](src/assets/images/mascot), em SVG, nas versões corpo inteiro e selo. No app, a página `/id` mostra as cores, os usos e exporta o mascote em SVG ou PNG.

## Dados e API

O projeto não tem backend próprio. Os dados ficam no KV do [PocketRun](https://github.com/odutradev/pocketrun), um backend que você hospeda no seu próprio servidor, também feito por [João Dutra](https://github.com/odutradev). O app usa estas coleções:

| Coleção | Conteúdo |
| :--- | :--- |
| `transaction-entries` | Entradas do caixa |
| `transaction-exits` | Saídas do caixa |
| `events` | Eventos, com participantes, caixa e histórico |
| `members` | Pessoas |
| `categories` | Categorias do caixa e dos eventos |

## Deploy com Docker

O [Dockerfile](Dockerfile) gera o build com Node 22 e serve o resultado com nginx na porta 80. O Vite grava as variáveis no build, então o `.env` precisa estar preenchido na raiz **antes** de criar a imagem.

```bash
docker build -t joaoascalon .
docker run --rm -p 8080:80 joaoascalon
```

Abra [http://localhost:8080](http://localhost:8080). A rota `/healthz` responde 200 e serve para checagem de saúde.

Para trocar uma variável, gere a imagem de novo. A instalação do PWA em outros aparelhos exige HTTPS.

## Segurança

- Toda variável `VITE_*` vai para o JavaScript enviado ao navegador, incluindo o token e os PINs. Não trate esses valores como segredos.
- O PIN organiza o uso da interface. Ele não substitui a autenticação no servidor.
- Dê ao token do KV só as permissões necessárias e evite guardar dados pessoais que o clã não precise.
- Nunca envie o `.env` nem arquivos de backup para o repositório.

Encontrou uma falha? Siga a [política de segurança](SECURITY.md) e não abra uma issue com os detalhes.

## Contribuindo

Sugestões, correções e relatos de erro são bem-vindos. Veja o [guia de contribuição](CONTRIBUTING.md) e o [código de conduta](CODE_OF_CONDUCT.md).

## Licença

Distribuído sob a [licença MIT](LICENSE).

Feito por [João Dutra](https://github.com/odutradev).
