---
source: 177fbc0c41
---

# Permissões

Quem pode fazer o quê. São cargos, cargos são listas de permissões, e os cargos são dados a contas.

## Como tudo se encaixa

```
an account (SB-7KQ2MX)  ──holds──▶  roles (professor)  ──grant──▶  permissions (school.teach)
```

As permissões pertencem à **conta**, não a um personagem. Um professor é professor com qualquer personagem que estiver usando, e os comandos da staff funcionam na tela de personagens também.

## Permissões são só nomes

Uma permissão é um nome com pontos, tipo `school.teach` ou `admin.money`. Um comando diz qual ele precisa, e é só isso.

Os cargos listam as permissões que dão, com dois curingas:

| Padrão | Corresponde a |
| --- | --- |
| `school.teach` | Exatamente essa. |
| `school.*` | Tudo que começa com `school.` |
| `*` | Tudo. |

## Os cargos que vêm de fábrica

No `core.json`:

```json
"permissions": {
  "roles": {
    "owner": ["*"],
    "admin": ["admin.*", "school.*"],
    "headmaster": ["school.*"],
    "professor": ["school.teach", "school.points", "school.exam"],
    "prefect": ["school.points"],
    "moderator": ["admin.panel", "admin.players", "admin.kick", "admin.warn", "admin.dm", "admin.spectate", "admin.teleport", "admin.freeze", "admin.heal", "admin.reports", "admin.notes", "admin.history", "admin.noclip", "admin.ids"]
  },
  "owners": []
}
```

Mude como quiser, ou crie os seus. Uma bibliotecária que só pode dar detenção, um juiz de Quadribol, um cargo de "moderador em teste" com metade do que o admin tem:

```json
"groundskeeper": ["school.points", "creatures.feed"]
```

Toda permissão que os módulos embutidos conferem está na [referência de permissões](/reference/permissions).

## Distribuindo cargos

Pelo console do servidor (precisa do `sb-admin` rodando):

```
sbadmin role add <who> professor
sbadmin role remove <who> professor
```

`<who>` é um id do Spell-Box, um nome de conta ou o número de sessão de alguém online. Os cargos ficam guardados no banco de dados, então não somem.

### Donos

Qualquer um em `permissions.owners` sempre tem o cargo `owner`, diga o banco de dados o que disser. É o seu jeito de voltar se um dia você se trancar do lado de fora:

```json
"owners": ["SB-7KQ2MX"]
```

## Cargos da staff e funções da escola são coisas diferentes

Isso confunde muita gente, então vale deixar claro.

- Um **cargo** (esta página) pertence a uma conta e libera comandos. `professor` é um cargo.
- Uma **função da escola** pertence a um *personagem aluno* e fica na ficha escolar dele. `prefect`, `head_student` e `quidditch_captain` são funções da escola, dadas com `/schoolrole`.

Um monitor é um aluno que pode tirar alguns pontos. Isso é uma função da escola, e está explicado na [página do `sb-school`](/modules/sb-school#prefects).

## No seu próprio código

Proteja um comando dizendo uma permissão. O Spell-Box confere antes mesmo do seu handler rodar:

```ts
sb.commands.register('feedhippogriff', { help: '/feedhippogriff', permission: 'creatures.feed' }, (player, args, source) => {
  // only accounts with creatures.feed get here
});
```

Confira uma na mão em qualquer outro lugar:

```ts
if (!sb.permissions.has(source, 'creatures.feed')) return;
```

E dê ou tire cargos pelo código:

```ts
await sb.permissions.grant('SB-7KQ2MX', 'professor', 'the headmaster');  // false if the role doesn't exist
await sb.permissions.revoke('SB-7KQ2MX', 'professor');
```

::: tip Invente seus próprios nomes de permissão
Você não registra permissões em lugar nenhum. Escolha um nome com o seu resource como prefixo (`creatures.feed`), confira no seu código e diga aos donos de servidor para adicionar aos cargos que devem ter. Quem tem `*` já tem.
:::

Um detalhe: comandos com `permission` não precisam de um personagem em jogo, então o `player` pode ser `undefined` no handler. Use o argumento `source` para saber quem está pedindo.
