# Política de segurança

## Versões com suporte

Só a versão mais recente da branch `master` recebe correções.

## Como relatar uma falha

Não publique os detalhes em issues, discussões ou pull requests.

1. Abra a [aba Security](https://github.com/odutradev/joaoascalon.com.br/security) do repositório e use **Report a vulnerability**.
2. Se o botão não aparecer, abra uma issue pedindo um contato privado, sem descrever a falha.

No relato privado, conte:

- o que a falha permite fazer;
- os passos para reproduzir;
- a versão do app, que aparece no rodapé da página inicial;
- uma sugestão de correção, se tiver.

Não acesse, altere nem copie dados de outras pessoas para comprovar a falha. Use uma instalação sua, com dados de teste.

## Limites conhecidos

O app roda inteiro no navegador. As variáveis `VITE_*` fazem parte do código enviado a quem acessa, e o PIN controla só a interface. Quem instalar uma cópia deve limitar as permissões do token do KV. Veja [Segurança](README.md#segurança) no README.
