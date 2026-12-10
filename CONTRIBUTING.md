# Guia de contribuição

Obrigado por querer ajudar. Este guia mostra como relatar um erro, sugerir uma ideia e enviar código.

## Relatar um erro ou sugerir uma ideia

1. Procure nas [issues](https://github.com/odutradev/joaoascalon.com.br/issues) se alguém já falou do assunto.
2. Se não achar, [abra uma issue](https://github.com/odutradev/joaoascalon.com.br/issues/new/choose) e escolha o modelo.
3. Não inclua nomes, CPF, PINs, tokens nem valores reais do caixa. Cubra esses dados nas capturas de tela.

Falhas de segurança seguem outro caminho: veja [SECURITY.md](SECURITY.md).

## Enviar código

Para mudanças grandes, abra uma issue antes e combine a ideia.

1. Faça um fork e crie uma branch a partir da `master`, no formato `tipo/descricao-curta`:

   ```bash
   git checkout -b fix/login-redirect
   ```

2. Prepare o ambiente como está em [Como rodar](README.md#como-rodar). Use um aplicativo KV de teste, nunca o de produção.
3. Faça a mudança seguindo os padrões abaixo.
4. Confira se tudo passa:

   ```bash
   npm run lint
   npm run build
   ```

5. Abra o pull request para a `master` e preencha o modelo. Se mudou a interface, inclua capturas no celular e no computador.

## Padrões de código

As regras completas estão em [.claude/CLAUDE.md](.claude/CLAUDE.md). As principais:

- Código e identificadores em inglês. Textos da interface em português.
- Sem `any`. Os tipos vêm dos schemas do Zod e das interfaces.
- Páginas e componentes não chamam o cliente HTTP direto: use `src/actions`.
- Cores e espaçamentos vêm do tema.
- Estilos começam pelo celular e crescem com breakpoints.
- Botões só com ícone precisam de `aria-label`.
- Código sem comentários.

## Commits

Use [Conventional Commits](https://www.conventionalcommits.org/pt-br), em inglês, em uma linha de até 72 caracteres, sem escopo e sem ponto final:

```text
feat: add event export by status
fix: keep month when editing a transaction
docs: explain environment variables
```

Tipos aceitos: `feat`, `fix`, `docs`, `style`, `refactor`, `test` e `chore`. Separe partes diferentes em commits diferentes.

## Licença

Ao contribuir, você concorda que seu código seja distribuído sob a [licença MIT](LICENSE).
