---
source: de94a3c320
---

# Algo quebrou

Os suspeitos de sempre, e o que fazer com cada um.

## O sb-core diz que não consegue entrar no MySQL

Isso é normal em uma instalação nova, como mostra a [etapa 3 da instalação](/guide/installation#_3-start-once-it-s-meant-to-complain). A mensagem indica o código do MySQL e o que ele costuma significar.

| Código | Causa comum |
| --- | --- |
| `ER_ACCESS_DENIED_ERROR` | Usuário ou senha incorretos, ou o usuário não pode se conectar deste computador. |
| `ER_BAD_DB_ERROR` | O banco ainda não existe. Crie-o primeiro. |
| `ER_DBACCESS_DENIED_ERROR` | O usuário existe, mas não tem acesso a esse banco. Conceda `GRANT ALL` nele. |
| `ECONNREFUSED` | Nada está escutando nesse endereço e porta. O MySQL está rodando? |
| `ENOTFOUND` | Não foi possível resolver o nome do host. Veja se há erro de digitação em `host`. |
| `ETIMEDOUT` | A conexão expirou. Verifique o firewall e o endereço do host. |

Erros persistentes como senha incorreta, banco inexistente ou nome de host errado interrompem o processo sem novas tentativas. Nos outros casos, confira o bloco `database.mysql` em `sb-core/config/core.json`.

- A senha está certa? O `change-me` padrão é só um marcador.
- O MySQL está em outra máquina? Então o usuário precisa ter permissão a partir do endereço do servidor do jogo, não só do `localhost`.
- Dá para conectar com os mesmos dados pela linha de comando? `mysql -u spellbox -p spellbox`

## "config/whatever.json is invalid"

O Spell-Box confere cada arquivo de config ao iniciar e se recusa a subir com um quebrado. É de propósito: melhor uma mensagem clara na inicialização do que um bug estranho três horas depois. A mensagem diz o arquivo e o campo exato:

```
config/core.json is invalid:
  - characters.maxCharacters: Too big: expected number to be <=10
```

Corrija esse campo e inicie de novo. Se disser que o arquivo "is not valid JSON", provavelmente sobrou uma vírgula no final ou faltou uma aspa.

## Outro resource diz que o sb-core não está rodando

Três coisas para conferir:

1. A pasta se chama exatamente `sb-core`.
2. O próprio `sb-core` iniciou. Role o console para cima, o erro dele vai estar acima deste.
3. Se for o *seu* resource, o `sb-core` está nas `resourceDependencies` dele. Veja [Seu primeiro resource](/build/your-first-resource#_1-set-up).

## "These resources aren't Spell-Box x.y.z"

O `sb-core` achou uma pasta `sb-*` de outra versão. Misturar versões pode causar bugs estranhos, porque os resources esperam as novidades uns dos outros. Troque o `dist/` e o `package.json` desse resource pelos da versão em que o `sb-core` está e reinicie. Veja [Atualizando](/guide/updating#versions).

## Apareceu uma caixa vermelha no canto para um jogador

Essa é a [caixa de erros](/core/error-box): um script quebrou e o Spell-Box está avisando. Peça para ele apertar **F10**, clicar no erro e colar para você. O relatório tem uma referência tipo `S-Q4XH2P` ou `C-7K2M9Q`; digite `sberrors S-Q4XH2P` no console do servidor para ver o erro completo com a stack.

Quer ver uma sem nada estar quebrado? `/testerror`.

## O cursor de um jogador ficou preso na tela

Digite isto no **console do servidor**:

```
sbcheck
```

Ou `sbcheck 3` só para o jogador com número de sessão 3. Ele pergunta ao jogo do jogador quem está com o mouse e o teclado e mostra a resposta em palavras simples: qual tela está aberta, se uma página fechada ainda está com foco numa caixa de texto e se algum resource está segurando um bloqueio de controles. Os jogadores podem digitar `/sbcheck` no chat para o mesmo relatório.

As telas do Spell-Box passam todas pelo [gerenciador de foco](/core/focus-manager), que sempre devolve o controle. Se o relatório disser que há um bloqueio de controles, é outro resource do seu servidor, porque o Spell-Box nunca usa um.

## Um jogador esqueceu o PIN ou a senha

Esqueceu o PIN: ele mesmo resolve. Na tela do PIN tem um link *Esqueceu seu PIN?*, e com a senha ele define um novo.

Esqueceu os dois, ou ficou bloqueado:

```
sbaccount unlock <who>
sbaccount reset <who>
```

`unlock` tira o bloqueio. `reset` apaga a senha e o PIN, e na próxima vez que ele entrar de um PC já vinculado à conta, escolhe novos. Mais na [página de contas](/core/accounts#staff-tools).

## Um comando de staff diz que não tenho permissão

Digite `/id` e confira se o id do Spell-Box bate com o que está em `permissions.owners`, ou se o cargo que você recebeu inclui mesmo a permissão que o comando pede. A [referência de permissões](/reference/permissions) mostra o que cada comando precisa.

## Um comando diz "Pick a character first"

A maioria dos comandos precisa de um personagem em jogo. Os que funcionam na tela de personagens estão marcados na [página de comandos](/reference/commands).

## Ainda travado?

Digite `sberrors` no console para ver os erros mais recentes. Depois coloque `"logLevel": "debug"` no `core.json`, reinicie e leia o que o `sb-core` imprime enquanto o problema acontece. Então abra uma issue com esse log, sua versão do ArcaneMP e o que você estava fazendo, ou leve para o [Discord do Spell-Box](https://discord.gg/tkCjNeGZY6).
