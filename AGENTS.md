# Regras do Workspace — NandoStore

## Fluxo de entrega (Git)

- Após concluir qualquer alteração de código ou conteúdo neste projeto, execute as verificações de qualidade e build (`npm.cmd run lint` e `npm.cmd run build`).
- Com o build concluído com sucesso e sem erros, faça automaticamente `git add`, `git commit` (com mensagem clara em português) e `git push` para a branch ativa, **exceto quando o usuário indicar explicitamente para não fazer commit ou push**.
- Se o lint ou o build falhar, corrija o problema antes de realizar commit ou push.
