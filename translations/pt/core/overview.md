---
source: 5dc1f0ab66
---

# A visão geral

Antes dos detalhes, aqui está tudo numa página só. Se você for ler uma única página desta seção, que seja esta.

## Um núcleo e um anel de módulos

```
                    ┌───────────────────────────────────────────────┐
                    │                    sb-core                    │
                    │  accounts · characters · money · items        │
                    │  jobs & gangs data · permissions · database   │
                    │  events · callbacks · commands · focus        │
                    └───────────────────────┬───────────────────────┘
                                            │  the public API
      ┌──────────┬───────────┬──────────┬───┴──────┬───────────┬──────────┬──────────┐
   sb-ui    sb-login   sb-characters  sb-school  sb-spells   sb-jobs  sb-gringotts  ...
                                                                              your resources
```

O `sb-core` é dono dos dados e das regras. Tirando a [caixa de erros](/core/error-box), ele não desenha nada e quase não adiciona gameplay sozinho. As telas, a escola, os salários, o banco e as ferramentas da staff vivem cada um no seu próprio resource, e todos eles são feitos com a mesma API que você recebe.

Isso não é slogan, é regra: tem um teste no repositório que falha se algum módulo importar o código de outro módulo. O único jeito de eles conversarem é o mesmo jeito que você tem.

## Do que o núcleo cuida

| Coisa | Resumindo | Leia mais |
| --- | --- | --- |
| Contas | Todo jogador ganha um id permanente do Spell-Box, um número de sessão para esta visita e (se você quiser) um login com senha e PIN. | [Contas e ids](/core/accounts) |
| Personagens | Vários por conta. Cada um é um `citizenId`, uma fase da vida, uma ficha escolar, um emprego, dinheiro, itens e uma aparência. | [Personagens](/core/characters) |
| Dinheiro | Galeões, sicles e nuques, guardados como nuques inteiros, com um registro de cada movimentação. | [Dinheiro](/core/money) |
| Itens | A lista de itens, os slots, o empilhamento e o que acontece quando um item é usado. | [Itens](/core/items) |
| Empregos e gangues | As listas e seus cargos, e as regras de quem pode ter o quê. | [Empregos e gangues](/core/jobs-and-gangs) |
| Permissões | Cargos feitos de padrões de permissão, dados a contas. | [Permissões](/core/permissions) |
| Comunicação | Um barramento de eventos compartilhado, callbacks cliente → servidor, envios servidor → cliente, comandos de chat e de console. | [Eventos e callbacks](/core/events-and-callbacks) |
| Entrada | Um gerenciador só decide qual tela fica com o mouse e o teclado. | [O gerenciador de foco](/core/focus-manager) |
| Armazenamento | MySQL com pool, salvamentos em lote e migrações por resource. | [O banco de dados](/core/database) |

## A viagem de um jogador pelo sistema

Seguir um jogador desde a entrada até o jogo mostra como as peças passam a vez umas para as outras:

1. **Ele conecta.** O `sb-core` dá um número de sessão e procura (ou cria) a conta Spell-Box dele.
2. **O portão.** Se o login estiver ligado, o `sb-login` mostra a tela cheia de entrada. Toda a verificação acontece no `sb-core`; o módulo é só a página.
3. **`account:connected` dispara.** Ele entrou. O `sb-characters` escuta isso e mostra a seleção de personagem.
4. **Ele escolhe ou cria um personagem.** O `sb-characters` chama `sb.characters.select(...)` ou `create(...)`. Num personagem novo, os hooks de criação rodam primeiro, e é aí que o `sb-school` faz a Seleção e matricula o personagem nas aulas do primeiro ano.
5. **`player:loaded` dispara.** O personagem está em jogo. O `sb-ui` desenha o HUD, o `sb-spells` aplica os bloqueios de feitiço e seus resources têm a vez deles.
6. **Ele joga.** Toda mudança passa por um método do jogador (`player.money.add`, `player.setJob`, ...), que valida, sincroniza com o cliente dele e dispara um evento.
7. **Ele sai, ou usa `/logout`.** O personagem é salvo e `player:unloaded` dispara.

Os personagens em jogo também são salvos a cada minuto, num lote só, então um crash custa no máximo um minuto.

## Servidor e cliente

Cada resource pode ter um script de servidor (roda no Node.js do servidor), um script de cliente (roda no jogo do jogador) e páginas web (a interface). O Spell-Box mantém o tráfego entre eles estreito de propósito:

- **Servidor → cliente** passa por um canal só. Você chama `player.push('my:event', data)` e escuta no cliente com `getSpellBoxClient().on('my:event', ...)`.
- **Cliente → servidor** passa por callbacks, que têm limite de requisições e são validados: `callbacks.trigger('my:thing', input)`.
- **Os dados do personagem** são sincronizados com o próprio cliente automaticamente, então o código do cliente pode simplesmente ler `getPlayerData()`.

A regra por trás de tudo: **o servidor decide, o cliente mostra.** Preços, quantidades e permissões são sempre calculados no servidor.

## Uma pegadinha que vale saber cedo

O ArcaneMP *copia* valores quando eles passam de um resource para outro. Só as propriedades próprias de um objeto fazem a viagem, então métodos de classe e getters somem do outro lado, e mudar a sua cópia não muda o original.

O Spell-Box foi feito pensando nisso, então na maior parte do tempo você nem percebe. Mas é por isso que algumas chamadas da API pedem para você **retornar** o que mudou:

```ts
player.updateSchool((school) => { school.year = 3; return school; });
```

E é por isso que `sb.database.db` é um query builder que vive dentro do *seu* resource. Mais sobre isso em [O banco de dados](/core/database).
