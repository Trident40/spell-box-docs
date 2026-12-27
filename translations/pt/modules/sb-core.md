---
source: a422737257
---

# sb-core

<div class="api-meta"><span class="tag">Obrigatório</span><span class="tag server">Servidor</span><span class="tag client">Cliente</span></div>

O coração do Spell-Box. Ele guarda contas, personagens, dinheiro, itens, as listas de empregos e gangues, as permissões e o banco de dados, e entrega a API em que todo outro resource `sb-*` (e o seu) é construído.

Sozinho ele só desenha uma coisa, a [caixa de erros](/core/error-box), e adiciona pouco gameplay. É de propósito: as telas, a escola, os salários e as ferramentas da staff vivem cada um no seu resource para você poder trocar qualquer um deles.

Cada peça tem sua própria página em [Como o núcleo funciona](/core/overview). Esta página é a referência rápida.

## O que ele faz

- Dá a todo jogador uma [conta Spell-Box](/core/accounts) e um número de sessão, e confere o login dele.
- Carrega, salva e cria [personagens](/core/characters), e faz valer as regras sobre eles.
- Movimenta [dinheiro](/core/money) e registra cada moeda.
- É dono da [lista de itens](/core/items) e dos slots de cada personagem.
- É dono das listas de [empregos e gangues](/core/jobs-and-gangs) e confere os requisitos.
- Confere [permissões](/core/permissions).
- Roda o [barramento de eventos, os callbacks e os comandos](/core/events-and-callbacks).
- Decide [quem fica com o mouse e o teclado](/core/focus-manager).
- Mostra erros de script de todo resource numa [caixa vermelha com um relatório para copiar](/core/error-box).
- Conecta ao [banco de dados](/core/database) e roda as migrações.

## Config

Quatro arquivos em `sb-core/config/`. Todos os detalhes na [referência de config](/reference/config#sb-core).

| Arquivo | O que tem dentro |
| --- | --- |
| `core.json` | Banco de dados, a tela de login, idiomas, a caixa de erros, o contador de servidores, limites de personagens, dinheiro e fase iniciais, contas de dinheiro, o emprego padrão, cargos e donos. |
| `items.json` | Todo item: rótulo, peso, se empilha ou se pode ser usado. |
| `jobs.json` | Os empregos, seus cargos e salários, e o que você precisa para conseguir cada um. |
| `gangs.json` | A mesma ideia dos empregos, para gangues. |

O `sb-core` nunca sobrescreve esses arquivos depois que eles existem. Quebre um e ele te diz exatamente qual campo está errado quando o servidor inicia.

## Comandos

| Comando | Quem | Faz |
| --- | --- | --- |
| `/help` | Qualquer um | Todos os comandos que você pode usar, de todos os resources. |
| `/id` | Qualquer um | Seu número de sessão e seu id do Spell-Box. |
| `/me` | Qualquer um com personagem | Seu personagem num relance. |
| `/language [code]` | Qualquer um | Escolha o [idioma](/core/languages) em que o Spell-Box fala com você. Funciona na tela de login também. |
| `/sbaccount info\|unlock\|reset\|unlink <who>` | `admin.accounts` | [Ferramentas de conta](/core/accounts#staff-tools). |
| `/errors` | Qualquer um | Abre o [registro de erros](/core/error-box). O **F10** faz o mesmo. |
| `/testerror [server\|client\|page\|all]` | `admin.errors` | Um erro de teste inofensivo, para ver a [caixa de erros](/core/error-box) funcionando. |

### Console do servidor

| Comando | Faz |
| --- | --- |
| `spellbox save` | Salva imediatamente os personagens ativos com alterações pendentes e informa quantos foram salvos e quanto tempo levou. |
| `spellbox stats` | Jogadores ativos, filas de salvamento e registro financeiro, contadores de limites de frequência e uso de memória. |
| `spellbox players` | Lista quem está em jogo, com os números de sessão. |
| `sbaccount info\|unlock\|reset\|unlink <who>` | As mesmas ferramentas de conta do jogo. |
| `sbcheck [session]` | Pergunta ao jogo dos jogadores [quem está com o mouse e o teclado deles](/core/focus-manager#when-a-cursor-does-get-stuck-sbcheck). |
| `sberrors [ref]` | Os últimos [erros](/core/error-box), ou um completo. |

## O que aparece no console

Além dos erros, o sb-core mantém um registro breve da atividade do servidor.

- Qual personagem carrega para quem, quando o jogador sai e quanto tempo jogou.
- Um aviso se o salvamento a cada minuto demorar e para [cada consulta lenta](/core/database#slow-queries).
- Quantos personagens foram salvos ao desligar.
- A causa exata quando [não consegue acessar o MySQL](/guide/troubleshooting#sb-core-says-it-can-t-log-in-to-mysql) ou uma migração falha.

Um callback rejeita entradas inválidas com um aviso curto no console sem abrir a caixa vermelha de erro.

## O que ele exporta

Duas coisas, que são o que as funções do SDK buscam para você:

| Export | Onde | Pegue com |
| --- | --- | --- |
| `core` | Servidor | [`waitForSpellBox()` / `getSpellBox()`](/api/server) |
| `client` | Cliente | [`getSpellBoxClient()`](/api/client) |

## Eventos que ele dispara

`account:connected`, `account:disconnected`, `character:created`, `player:loaded`, `player:unloaded`, `player:moneyChanged`, `player:jobChanged`, `player:gangChanged`, `player:dutyChanged`, `player:stageChanged`, `player:itemUsed`, `player:appearanceChanged` e `player:languageChanged`. Os argumentos de cada um estão na [referência de eventos](/reference/events).
