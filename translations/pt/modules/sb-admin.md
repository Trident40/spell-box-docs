---
source: 926e16cca2
---

# sb-admin

<div class="api-meta"><span class="tag server">Servidor</span><span class="tag client">Cliente</span><span class="tag staff">Staff</span></div>

Tudo que a sua equipe de staff precisa, em dois lugares: um menu no jogo (**F7**) e um painel web no navegador. Banimentos, avisos, kicks, notas, denúncias de jogadores, edição de personagens (ano escolar, casa, exames, emprego, nome e mais), espectar, noclip, um console ao vivo, cargos da staff e reinícios do servidor. Tudo cai num histórico só por jogador, então quem pegar o próximo turno vê o que aconteceu antes.

## O menu da staff

Aperte **F7** ou digite `/admin`. Um painel abre à esquerda com seis abas:

| Aba | O que tem nela |
| --- | --- |
| **Início** | Ative ou desative Noclip, Invisível, Modo deus e os números de sessão sobre as cabeças. Cure-se, teletransporte-se até o marcador do mapa ou copie sua posição. **Denúncias aguardando** mostra as três denúncias abertas mais recentes, cada uma com o botão *Assumir*. |
| **Jogadores** | Todo mundo online com ping e emprego. Clique em um para abrir o cartão dele. |
| **Denúncias** | O que os jogadores enviaram com `/report`. Assuma uma denúncia para avisar a equipe e o jogador. Encerre com uma nota para que o jogador receba outro aviso. |
| **Histórico** | Todo banimento, aviso, kick, nota e edição de personagem, com busca. Tem um filtro para banimentos ainda valendo. |
| **Log** | O que o resto da staff fez, ao vivo. |
| **Servidor** | Anúncios, reinícios agendados, horário do jogo e clima. |

As teclas de `1` a `6` mudam de aba e `/` leva à busca de jogadores. **Esc** sai primeiro do campo de texto ativo e fecha o menu no segundo toque. O menu se ajusta a telas 1440p e 4K.

O cartão do jogador fica ao lado do menu. Em cima ficam os botões: mensagem, ir até, trazer, mandar de volta, espectar, congelar e curar, depois tudo para [editar o personagem](#editing-a-character), depois avisar, kickar, banir e nota. Abaixo ficam os dados (id do Spell-Box, ping, mapa, personagem, dinheiro, ficha escolar, nível, feitiços, IP e posição) e o histórico inteiro.

Os botões só aparecem para o que o seu cargo permite. Um moderador não vê Banir, por exemplo.

### O que o jogador vê

- **Avisos** não são só uma linha no chat. Uma caixa aparece no meio da tela, e a pessoa tem que esperar alguns segundos (`warns.holdSeconds`) e clicar em *Entendi*. Se ela estava offline, o aviso fica esperando na próxima vez que entrar. O histórico mostra se ela já viu.
- **Congelar** impede a pessoa de se mexer e coloca uma barrinha no topo da tela para ela saber o motivo.
- **Anúncios** e **mensagens da staff** aparecem no topo da tela e vão para o chat.
- **Kicks** e **banimentos** mostram o motivo na tela de desconexão do jogo. Um banimento também mostra o id, quando termina e o seu link de recurso, se você tiver configurado um.

Tudo isso é traduzido para o [idioma](/core/languages) do jogador. O lado da staff é em inglês.

### Espectar

Sua câmera desliza atrás do jogador, para onde ele for. **Backspace** (ou `/spectate` de novo) para e te coloca de volta onde você estava. Enquanto você está espectando, ninguém consegue te ver.

### Noclip

**F8** ou `/noclip`. Voe através das paredes:

| Tecla | Faz |
| --- | --- |
| W A S D | Move na direção para onde a câmera olha |
| Espaço | Sobe |
| Ctrl | Desce |
| Shift | Rápido |
| Alt | Devagar |

Enquanto está ligado, ninguém te vê, ninguém esbarra em você e nada te machuca. Desligue e você é colocado no chão embaixo de onde está.

O F7 e o F8 podem ser mudados nos Controles do jogo (com o nome do seu servidor).

## O painel web

O painel web roda dentro do próprio sb-admin. Não tem mais nada para instalar.

**Entrando:** digite `/panel` no jogo. Você recebe um link de uso único no chat (e na área de transferência). Abra no navegador e pronto, você está dentro, sem senha para cuidar. Na primeiríssima vez, antes de alguém ter um cargo, digite `sbadmin web` no console do servidor. Isso gera um código com acesso total.

**Liberando o acesso:** ele escuta na porta **40125**. Abra essa porta na sua máquina (TCP), ou coloque atrás de um proxy reverso e defina `web.publicUrl` para os links apontarem para o endereço certo.

| Página | O que tem nela |
| --- | --- |
| **Dashboard** | Jogadores online, um gráfico de jogadores de 24 horas, o pico, memória, CPU, denúncias abertas, banimentos valendo e as últimas ações da staff. |
| **Jogadores** | Todo mundo online. Clique em um para ver o mesmo cartão do jogo. A busca acha contas offline também, então dá para banir ou anotar alguém que não está on. |
| **Denúncias** | O mesmo que no jogo, com um contador ao vivo na barra lateral. |
| **Histórico** | Todo banimento, aviso, kick, nota e edição de personagem. |
| **Console ao vivo** | O log do servidor na hora em que acontece, e uma caixa para rodar comandos de console (precisa de `admin.console`). |
| **Atividade da staff** | Quem fez o quê, pelo jogo, pelo painel ou pelo console. |
| **Cargos da staff** | Quem tem qual cargo. Dê ou tire cargos (precisa de `admin.roles`). |
| **Servidor** | Anunciar, reiniciar em alguns minutos, kickar todo mundo, horário do jogo e clima. |

O navegador recebe as mudanças do painel geral, do contador de denúncias e do console ao vivo assim que ocorrem. Os números do painel chegam a cada 10 segundos, sem consultas repetidas.

O **console ao vivo** filtra por nível e texto, completa comandos com **Tab** e mantém o histórico ao recarregar. Se você rolar para cima, aparece um botão de novas linhas sem levar você de volta ao fim. Em todo o painel, `/` leva à busca e **Alt+1** a **Alt+8** mudam de página.

Cada sessão dura `web.sessionHours` horas (12). A cada 15 segundos o painel verifica `admin.panel`. Se você retirar a função, a próxima verificação encerra o acesso e fecha as transmissões imediatamente, como ao sair da conta. As tentativas de login são limitadas por IP. Só quem tem `admin.ban` vê os IPs e IDs de hardware.

### Como o painel se protege

- O painel verifica `Origin` e `Sec-Fetch-Site` e recusa solicitações de outros sites para impedir que usem a sessão de alguém da equipe.
- Envie alterações em JSON (caso contrário, `415`). Corpos acima de 64 KB recebem `413`. Cada sessão permite 120 alterações por minuto, depois retorna `429` com `Retry-After`.
- Cada resposta traz cabeçalhos de segurança mais rígidos. Se `web.publicUrl` começar com `https://`, o cookie da sessão recebe o atributo `Secure` e o painel envia HSTS.
- O painel só confia em `X-Forwarded-For` quando `web.publicUrl` está definido e a solicitação vem da mesma máquina (seu proxy reverso). Caso contrário, usa o endereço que vê diretamente.
- Os arquivos do painel ficam em cache com ETag e são enviados compactados com Brotli ou gzip para abrir rápido mesmo em conexões lentas.

::: details Para quem usa a API do painel
A transmissão envia `hello` ao conectar, `logs` (várias linhas do console em vez da linha única de `log`), `stats` (números do painel a cada 10 segundos) e `counts` (denúncias abertas). `GET /api/counts` retorna as mesmas contagens e `GET /api/dashboard?points=N` acrescenta os últimos `N` pontos do gráfico de jogadores. No jogo, os callbacks `sb-admin:open` e `sb-admin:refresh` agora incluem `latestReports`.
:::

## Editando um personagem

Abra o cartão de alguém e o meio dele é todo sobre o personagem. Funciona com qualquer um que tenha um personagem em jogo, pelo menu do F7 ou pelo painel web.

| Grupo | Botões | Permissão |
| --- | --- | --- |
| **Personagem** | Nome e dados (nome e sobrenome, bruxa ou bruxo, data de nascimento, nacionalidade). A seleção de personagem salva e manda a pessoa de volta para a lista de personagens. | `admin.character` |
| **Hogwarts** | Ano (1 a 7), Casa (ou sem casa), Formar / Voltar para Hogwarts, Exames (definir ou apagar qualquer N.O.M. ou N.I.E.M.), Pontos da casa, Cargo escolar (monitor, monitor-chefe, capitão de quadribol ou um que você digitar) | `admin.school` |
| **Magia** | Feitiços (ensinar um, ou tirar), Nível (definir um nível, ou dar ou tirar XP) | `admin.spells`, `admin.level` |
| **Trabalho** | Emprego (qualquer emprego do `jobs.json`, qualquer cargo), Remover emprego, Em serviço / Fora de serviço, Grupo (aparece quando você configurou gangues) | `admin.jobs` |
| **Dinheiro e itens** | Dinheiro (dar, tirar ou definir uma conta num valor), Item (dar ou tirar) | `admin.money`, `admin.items` |

Isso são intervenções da staff, então as regras da escola e dos empregos não atrapalham. Você pode colocar um aluno do segundo ano no sexto, registrar um N.I.E.M. para alguém que nunca fez a prova, mandar um formado de volta para a escola ou transformar um aluno do primeiro ano em auror. Algumas coisas ainda valem: o cargo do emprego tem que existir, os nomes seguem as mesmas regras do criador de personagem e os pontos da casa só vão para alunos que já passaram pela Seleção (eles contam para a Taça das Casas).

O que cada mudança faz por baixo:

- **Ano** troca as aulas para as matérias do novo ano e zera a contagem de aulas até o próximo ano. Para um formado, só muda o último ano na ficha.
- **Formar** encerra as aulas e os cargos escolares, igual a sair pelo sb-school. **Voltar para Hogwarts** faz a pessoa virar aluno de novo no ano que está na ficha. O emprego e o dinheiro ficam como estão.
- **Casa** passa pela Seleção, então qualquer coisa que escute `player:sorted` fica sabendo. Os pontos que a pessoa ganhou ficam com a casa antiga.
- **Remover emprego** coloca a pessoa de volta no emprego padrão (`jobs.default` no core.json, `unemployed` de fábrica).
- **Definir um nível** pula as recompensas de subir de nível. Dar XP toca a animação de subir de nível normalmente.

Na maioria das mudanças o jogador recebe um pequeno aviso na tela ("Um membro da staff passou você para o 4º ano"), no próprio idioma. Feitiços, pontos da casa e XP já avisam sozinhos.

Toda mudança é registrada duas vezes. Ela aparece ao vivo na aba **Log** e fica salva na ficha do jogador como uma **edição** com um id `E-`, dizendo o que era antes e depois (`year 2 → 6`, `Unemployed → Auror · Head Auror`). Ou seja, continua lá depois de um reinício, aparece no cartão ao lado dos avisos e banimentos, e a aba Histórico pode filtrar só as edições.

## Banimentos

```
/ban 4 3d Duping Galleons through the satchel
/ban SB-7KQ2MX perm Hacking
/unban B-7KQ2MX Appeal accepted
```

Os tempos são `30m`, `6h`, `3d`, `2w`, `1mo` ou `perm`. Você pode banir alguém que está offline pelo id do Spell-Box, pelo chat ou pela busca do painel web.

Todo banimento, aviso, kick, nota e edição de personagem ganha um id curto: `B-` para banimentos, `W-` avisos, `K-` kicks, `N-` notas, `E-` edições. Os jogadores citam esse id quando recorrem, e o `/unban` aceita ele.

Os banimentos ficam presos à conta do Spell-Box. Com `bans.matchHardware` ligado (o padrão), também ficam presos ao id de hardware do PC, então uma conta nova não escapa. Se um jogador banido aparecer com uma conta nova, essa conta é adicionada ao banimento. `bans.matchIp` faz o mesmo com endereços IP. Vem desligado, porque as pessoas dividem casa, rede de faculdade e operadora de celular.

O dono do servidor não pode ser kickado, banido nem congelado por mais ninguém.

## Denúncias

Qualquer jogador pode digitar:

```
/report someone is flying a broom through the library
/report 4 keeps casting Depulso at people in Hogsmeade
```

Um número no início indica o jogador. A equipe online recebe a denúncia na hora nos dois painéis. Se ninguém estiver online, ela fica salva na aba Denúncias e em **Denúncias aguardando** na aba Início. O jogador é avisado quando alguém assume. Não dá para encerrar uma denúncia já encerrada, mesmo que duas pessoas tentem. Um intervalo (`reports.cooldownSeconds`) evita spam.

## Reinícios

`/restartin 15` (ou a aba Servidor) faz a contagem regressiva e avisa todo mundo na tela nos minutos de `restarts.warnAt`. No zero, todo mundo é salvo e, com `restarts.exit` ligado, o processo do servidor para, para a sua hospedagem ou gerenciador de processos subir ele de novo. `/restartin cancel` cancela.

Para reinícios diários, coloque horários em `restarts.times`, como `["06:00", "18:00"]` (no relógio do servidor).

## Cargos

Os cargos ficam no `core.json` do sb-core ([Permissões](/core/permissions)). De fábrica:

- `owner` e `admin` podem fazer tudo aqui.
- `moderator` cobre o dia a dia: o menu, jogadores, kick, aviso, notas, histórico, denúncias, mensagens, espectar, congelar, teleportar, curar, noclip e ids. Nada de banimentos, dinheiro, itens, edição de personagem ou controles do servidor.

Todas as permissões que o sb-admin usa estão na [página de permissões](/reference/permissions).

## Comandos

`<id>` é o número de sessão do jogador (ele vê com `/id`). A maioria dos comandos também aceita um id do Spell-Box. Valores são escritos como `5g 3s`.

| Comando | Permissão |
| --- | --- |
| `/admin` | `admin.panel` |
| `/panel` | `admin.web` |
| `/kick <id> <reason>` | `admin.kick` |
| `/warn <id> <reason>` | `admin.warn` |
| `/ban <id> <time> <reason>` | `admin.ban` |
| `/unban <ban id> [reason]` | `admin.ban` |
| `/note <id> <text>` | `admin.notes` |
| `/dm <id> <message>` | `admin.dm` |
| `/announce <message>` | `admin.announce` |
| `/goto <id>`, `/bring <id>`, `/sendback <id>` | `admin.teleport` |
| `/tp <x> <y> <z>`, `/tpm` (seu marcador no mapa) | `admin.teleport` |
| `/spectate [id]` | `admin.spectate` |
| `/freeze <id>` | `admin.freeze` |
| `/heal [id]` | `admin.heal` |
| `/invisible`, `/god` | `admin.ghost` |
| `/ids` | `admin.ids` |
| `/settime <hour> [minute]`, `/setweather <name>` | `admin.world` |
| `/restartin <minutes> [reason]`, `/restartin cancel` | `admin.server` |
| `/givemoney <id> purse\|gringotts <amount>` | `admin.money` |
| `/takemoney <id> purse\|gringotts <amount>` | `admin.money` |
| `/setmoney <id> purse\|gringotts <amount>` | `admin.money` |
| `/giveitem <id> <item> [count]` | `admin.items` |
| `/takeitem <id> <item> [count]` | `admin.items` |
| `/setyear <id> <1-7>` | `admin.school` |
| `/sethouse <id> <house or none>` | `admin.school` |
| `/setstage <id> student\|graduate` | `admin.school` |
| `/setexam <id> owl\|newt <subject> <O\|E\|A\|P\|D\|T\|none>` | `admin.school` |
| `/removejob <id>` | `admin.jobs` |
| `/setname <id> <first name> <last name>` | `admin.character` |
| `/charselect <id>` | `admin.character` |
| `/getloc [note]` | `admin.getloc` |
| `/noclip` | `admin.noclip` |
| `/report [id] <what happened>` | todo mundo |

Dinheiro dado, tirado ou definido pela staff vai para o log de dinheiro marcado como concessão, remoção ou definição de admin, então é fácil separar do que os jogadores ganharam.

Para definir um emprego, um grupo ou um nível pelo chat, `/setjob`, `/setgang` (sb-jobs) e `/setlevel`, `/givexp` (sb-leveling) continuam lá. O `/setjob` pelo chat confere os requisitos do emprego, o cartão do jogador não.

Se o sb-school controla o dia escolar, o relógio dele retoma o horário no próximo tique depois de um `/settime`.

### `/getloc`

Mostra onde você está e para onde está olhando, escrito do jeito que as configs do Spell-Box recebem um ponto:

```json
"position": { "x": 1200, "y": -340, "z": 85 }, "yaw": 90
```

Vai na hora para a sua área de transferência, e também para o console do servidor, com a sua nota se você deu uma. Assim você pode andar por aí marcando pontos (`/getloc owlery door`, `/getloc three broomsticks bar`) e copiar do log depois.

## Console do servidor

```
sbadmin players
sbadmin kick <who> <reason>
sbadmin warn <who> <reason>
sbadmin ban <who> <time> <reason>
sbadmin unban <ban id>
sbadmin bans
sbadmin announce <text>
sbadmin restart <minutes>|cancel
sbadmin web
sbadmin role add <who> <role>
sbadmin role remove <who> <role>
```

`<who>` é um id do Spell-Box, um nome de conta ou um número de sessão.

## Config

O `config/admin.json` é escrito na primeira vez que o servidor inicia. Todas as configurações estão na [página de config](/reference/config#sb-admin).

## Para os seus resources

Um anticheat, um bot de Discord ou qualquer outra coisa pode banir, avisar e ler o histórico pela [API de admin](/api/admin). Toda ação da staff também dispara [`admin:action`](/reference/events#admin), e toda denúncia dispara `admin:report`.

## Onde ficam os outros comandos da staff

Os comandos da staff ficam junto do módulo a que pertencem, então você só tem os do que está rodando:

| Para | Veja em |
| --- | --- |
| Contas: desbloquear, resetar, desvincular | [sb-core](/modules/sb-core#commands) |
| Escola: aulas, pontos, exames, Seleção | [sb-school](/modules/sb-school#commands) |
| Feitiços: ensinar e esquecer | [sb-spells](/modules/sb-spells#commands) |
| Empregos e gangues: `/setjob`, `/setgang` | [sb-jobs](/modules/sb-jobs#commands) |
| A tela de personagens: `/creatorspot` | [sb-characters](/modules/sb-characters#commands) |

Ou veja todos numa página só: [Comandos](/reference/commands).
