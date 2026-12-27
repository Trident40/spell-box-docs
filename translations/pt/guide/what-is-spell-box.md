---
source: 71355b862c
---

# O que é o Spell-Box?

O Spell-Box é um framework de roleplay para o [ArcaneMP](https://github.com/arcane-mp), o mod multiplayer de Hogwarts Legacy. Você joga ele na pasta `resources` do seu servidor e já tem a base de um servidor de RP de verdade: contas, personagens, dinheiro, itens, empregos, uma escola, um banco e uma API para construir o resto do servidor em cima.

Eu queria algo que realmente *parecesse* Hogwarts. Então no Spell-Box todo personagem começa como aluno. Você passa pela Seleção, vai às aulas, aprende feitiços ao passar nas lições, ganha (ou perde...) pontos para sua casa e faz seus N.O.M.s e N.I.E.M.s. Quando se forma, deixa Hogwarts para trás e a vida adulta começa: um emprego, salário, um cofre no Gringotes.

E suas notas te acompanham. Quer ser Auror? É bom ter N.I.E.M.s decentes em Defesa, Feitiços, Poções e Transfiguração.

## O que vem na caixa

- **Contas próprias.** Cada jogador ganha um id permanente do Spell-Box (tipo `SB-7KQ2MX`) e, se você quiser, um login em tela cheia com senha e PIN antes da seleção de personagem. Perdeu o PC? Os personagens continuam lá.
- **Personagens.** Vários por conta, cada um com sua aparência, feitos num criador de personagem ao vivo.
- **Vida escolar.** Seleção, um dia de aula que roda sozinho, uma rota dourada até cada aula, lições que ensinam feitiços, pontos das casas, a Taça das Casas, exames e formatura. Os sete anos cabem em um ou dois dias de jogo.
- **Vida adulta.** Empregos com cargos, salário e plantão, um quadro de empregos, chefes que comandam o próprio local de trabalho, gangues, um cofre no Gringotes e itens numa bolsa.
- **Níveis.** Todo personagem sobe do 1 ao 100 jogando de verdade (tempo AFK não conta), com um momento de subir de nível que vale a espera.
- **Dinheiro bruxo de verdade.** Galeões, sicles e nuques (17 sicles num galeão, 29 nuques num sicle). Tudo é guardado em nuques para nada ser arredondado de um jeito estranho, e cada movimentação de dinheiro fica registrada.
- **Fala a língua dos seus jogadores.** Inglês, alemão, holandês, espanhol, francês, italiano, húngaro, polonês, português, tailandês, turco e norueguês, escolhido por jogador. Veja [Idiomas](/core/languages).
- **Uma API para devs que dá gosto usar.** Pegue um jogador, dê dinheiro, defina o emprego, escute eventos. Tudo tipado.
- **Feito para servidores grandes.** MySQL / MariaDB com pool de conexões, salvamentos em lote e migrações decentes. 300 personagens salvam em bem menos de um décimo de segundo num MariaDB padrão.

## É um monte de resources, não um bolo só

Tem um núcleo que guarda o que importa, e todo o resto é um resource próprio em cima dele. Não curtiu a tela de personagens? Troque o `sb-characters`. Seu servidor é só de adultos? É só deixar o `sb-school` de fora. Quer seu próprio sistema de empregos? Jogue fora o `sb-jobs` e escreva o seu na mesma API.

| Resource | O que faz |
| --- | --- |
| [`sb-core`](/modules/sb-core) | O coração: contas, personagens, dinheiro, itens, dados de empregos, permissões, o banco de dados e a API. Todo o resto precisa dele. |
| [`sb-ui`](/modules/sb-ui) | O HUD (vida, fôlego, carteira, local, relógio e a aula em andamento), notificações, menus, entrada de texto e barra de progresso. |
| [`sb-login`](/modules/sb-login) | A tela cheia de login, cadastro e PIN. |
| [`sb-characters`](/modules/sb-characters) | A seleção de personagem e o criador do espelho. |
| [`sb-school`](/modules/sb-school) | Hogwarts: a Seleção, as aulas, os exames, os pontos das casas e a formatura. |
| [`sb-spells`](/modules/sb-spells) | Quais feitiços cada personagem conhece, e o bloqueio dos que não conhece. |
| [`sb-jobs`](/modules/sb-jobs) | Plantão e salário, o quadro de empregos do Ministério e chefes que comandam o local de trabalho. |
| [`sb-gringotts`](/modules/sb-gringotts) | O banco: depósitos, saques, transferências entre cofres e extratos. |
| [`sb-inventory`](/modules/sb-inventory) | A bolsa (**I**): itens, as roupas que você usa, uma barra rápida, malões, baús e o chão. |
| [`sb-leveling`](/modules/sb-leveling) | Níveis de 1 a 100, ganhos pelo tempo realmente jogado. |
| [`sb-billboards`](/modules/sb-billboards) | Placas, cartazes, avisos e painéis ao vivo em qualquer lugar do mundo, colocados pela staff. |
| [`sb-shops`](/modules/sb-shops) | Balcões de loja: lojas do Ministério, lojas tocadas por um emprego e pontos comerciais que os jogadores compram com uma escritura e tocam eles mesmos, com caixa, funcionários e uma lista de "compramos". |
| [`sb-3rdeye`](/modules/sb-3rdeye) | Segure o Alt esquerdo e olhe para alguém ou algo para ver o que dá para fazer: se apresentar, mostrar seus documentos, entregar moedas ou itens, oferecer um emprego, dar pontos para a casa. |
| [`sb-auror`](/modules/sb-auror) | Aurores e a Patrulha de Execução das Leis da Magia: Incarcerous, conduzir pelo braço, revistas, varinhas, celas, Azkaban, multas, mandados, fichas criminais e cartazes de procurado, tudo pelo Quartel-General dos Aurores. |
| [`sb-admin`](/modules/sb-admin) | O menu da staff (F7) e um painel web: banimentos, advertências, denúncias, espectar, noclip, um console ao vivo e cargos da staff. |

Nenhum mexe no código do outro. Eles só conversam com o `sb-core` pela API pública e pelos eventos, que é exatamente a mesma API que seus resources recebem.

## Como ler esta documentação

Depende de quem você é:

- **Você tem um servidor.** Comece por [Instalação](/guide/installation), depois [A primeira hora no seu servidor](/guide/first-hour). A [referência de config](/reference/config) e os [comandos](/reference/commands) são as duas páginas às quais você vai voltar sempre.
- **Você quer saber como funciona.** [A visão geral](/core/overview) e o resto dessa seção passam pelo núcleo uma peça de cada vez.
- **Você está criando um resource.** Vá direto para [Seu primeiro resource](/build/your-first-resource). A [seção da API](/api/) é a lista completa de tudo que dá para chamar.

::: tip O que você precisa
Um servidor ArcaneMP na versão 1.18.2 ou mais nova, Node 22.5 ou mais novo para os scripts do servidor, e MySQL 8+ ou MariaDB 10.6+. Só isso.
:::
