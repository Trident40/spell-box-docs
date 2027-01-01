---
source: df28137f50
---

# sb-mirrors

<div class="api-meta"><span class="tag server">Servidor</span><span class="tag client">Cliente</span></div>

Alunos e formados abrem o espelho pela bolsa, pelo menu rápido ou com `/mirror`. **Apenas escrita. O vidro não transmite vozes.**

## Espelho de dois sentidos

Inicie sb-mirrors após sb-core e sb-ui e antes de sb-shops se instalado. A primeira execução cria a configuração e as tabelas. Definições próprias têm prioridade. O espelho ocupa um espaço, pesa 250 g e permanece na bolsa. Com admin.items use `/giveitem 7 two_way_mirror 1`. Para vender, adicione esta linha em `catalogues.hogwarts_kitchens.items` (`sb-shops/config/shops.json`) e reponha o estoque.

```json
"two_way_mirror": "1g"
```

## Contatos

- `/mirror add <citizenId>` — Salve o endereço sob o vidro e um apelido privado. Você descobre o nome ao receber uma mensagem ou trocar nomes. A seta de voltar permite editar o apelido.
- `/mirror exchange <sessionId>` — Ambos precisam de espelho e devem estar a até três metros na mesma área e mundo ao aceitar em até 30 segundos.

**Cartas**

Escolha o endereço e sele a mensagem. Ela espera quem estiver ausente. Só as mensagens recebidas na página aberta são marcadas como lidas. Navegue de 25 em 25 e escolha uma para responder.

Só toca se o destinatário tiver salvado seu contato e estiver conectado com espelho. Os controles continuam livres. Uma chamada por pessoa. Esc fecha a tela. Sair ou perder o espelho encerra a chamada.

- `/mirror answer` — Atender
- `/mirror decline` — Recusar
- `/mirror end` — Encerrar

Remover o contato mantém o bloqueio. Bloquear encerra a chamada e impede contato nos dois sentidos até o desbloqueio. Um endereço inválido gera o mesmo aviso.

Hora local. Sem tecla padrão. Defina key para alterar a tecla nos controles e vê-la em sb-menu. O menu rápido funciona sem tecla.

## config/mirrors.json

```json
{
  "item": "two_way_mirror",
  "key": "",
  "reachCm": 300,
  "exchangeSeconds": 30,
  "ringSeconds": 25,
  "callMinutes": 15,
  "messageChars": 240,
  "messagesPerMinute": 12,
  "callsPerMinute": 4,
  "contactLimit": 80,
  "inboxLimit": 200,
  "retentionDays": 30
}
```

Item e tecla em minúsculas, limites inteiros positivos. Alcance em cm, troca e toque em segundos, chamada em minutos. Limites de caracteres por linha, mensagens e chamadas por minuto. Contatos e bloqueios dividem um limite. Só mensagens não lidas ocupam espaço e nunca expiram. Se a caixa estiver cheia, o remetente recebe um aviso. Após retentionDays dias da leitura, a mensagem some dos dois lados. Verificação ao iniciar e a cada minuto.

As chamadas terminam. Contatos e mensagens ficam salvos. `sb_mirrors_contacts` · `sb_mirrors_lines`

## API · Servidor

A exportação opcional retorna uma cópia com os IDs dos cidadãos. Os eventos omitem o texto.

```ts
import { getMirrors, waitForSpellBox } from '@spellbox/sdk';

const sb = await waitForSpellBox();
const mirrors = getMirrors();
mirrors?.open(player);    // Result
mirrors?.current(player); // MirrorCall | undefined
mirrors?.end(player);     // Result

sb.on('mirrors:ringing', call => {});
sb.on('mirrors:connected', call => {});
sb.on('mirrors:ended', (call, reason) => {});
sb.on('mirrors:delivered', (recipientId, lineId) => {});
```

- `MirrorCall` → `id`, `caller`, `callee`, `phase`, `expiresAt` (Unix, ms)
- `reason` → `decline`, `timeout`, `hangup`, `unavailable`, `stop`
