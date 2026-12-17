---
source: b258fa1f72
---

# O contador de servidores

O selo na página inicial e no README conta os servidores que rodam o Spell-Box. Aqui está exatamente como esse número é feito, e como ficar de fora dele.

## O que é enviado

Mais ou menos duas vezes por dia, o `sb-core` manda uma mensagenzinha para o contador:

```json
{ "id": "3f9c0a7e5b1d48c2a6e0f4b9d2c7183a", "v": "0.2.28", "p": "11-50" }
```

| Campo | O que é |
| --- | --- |
| `id` | Um id aleatório criado na primeira vez que o `sb-core` inicia, salvo em `resources/sb-core/data/install-id`. Ele não se baseia em nada do seu servidor, então não dá para chegar até ele. |
| `v` | Sua versão do Spell-Box. |
| `p` | Mais ou menos quantos jogadores estão online agora: `0`, `1-10`, `11-50`, `51-100`, `101-250` ou `250+`. Nunca o número exato, nunca quem. |

É só isso. Nada de nome do servidor, endereço, nome de jogador, config ou qualquer coisa do banco de dados. O contador também não guarda endereços IP. Cada id é simplesmente esquecido depois de ficar quieto por mais ou menos um dia, então o número quer dizer "servidores vistos no último dia".

A primeira mensagem sai uns dois minutos depois de iniciar, e depois mais ou menos a cada 12 horas. Se o contador não responder, nada acontece e nada é registrado acima do nível debug. Seu servidor nunca fica esperando por ele.

## Ficando de fora

Uma linha no `resources/sb-core/config/core.json`:

```json
"counter": { "enabled": false }
```

Reinicie o `sb-core` e ele para. Enquanto estiver ligado, o console avisa uma vez ao iniciar, então nunca é surpresa.

Você pode apagar o `data/install-id` quando quiser. Um novo id aleatório é criado na próxima vez.

## Vendo os números

Qualquer um pode ver a [página da contagem ao vivo](https://spellbox-stats.spellbox.workers.dev/), com as versões e os tamanhos dos servidores. Para código:

- [`/count.json`](https://spellbox-stats.spellbox.workers.dev/count.json) dá a contagem, mais quantos servidores estão em cada versão e em cada faixa de jogadores.
- [`/badge`](https://spellbox-stats.spellbox.workers.dev/badge) é o selo, no formato que o [shields.io](https://shields.io/badges/endpoint-badge) lê.

A divisão por versão ajuda a decidir por quanto tempo continuar dando suporte às versões mais antigas.
