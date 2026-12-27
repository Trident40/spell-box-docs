---
source: dbdda2ab43
---

# sb-auror

Lei e ordem para a sua cidade. Os aurores e a Patrulha de Execução das Leis da Magia podem amarrar pessoas com Incarcerous, conduzi-las pelo braço, revistá-las, tomar a varinha e depois decidir o que acontece na **Seção de Aurores**: uma advertência, uma multa, uma cela de detenção ou uma temporada em Azkaban. Tudo vai para uma ficha criminal que fica no banco de dados, e cartazes de procurado aparecem sozinhos nos seus quadros do sb-billboards.

Precisa do [sb-core](/modules/sb-core). Fica bem melhor com o [sb-3rdeye](/modules/sb-3rdeye) (toda a parte de mão na massa fica lá), o [sb-inventory](/modules/sb-inventory) (revista e apreensão), o [sb-gringotts](/modules/sb-gringotts) (multas que mexem no cofre) e o [sb-billboards](/modules/sb-billboards) (cartazes de procurado).

## Quem pode fazer o quê

Por padrão dois empregos do `jobs.json` são de execução da lei. Cada poder é liberado num cargo, e você pode mudar qualquer um deles em `config/auror.json`:

| Poder | Seção de Aurores | Patrulha de Execução das Leis da Magia |
| --- | --- | --- |
| Amarrar, conduzir, revistar, celas de detenção, multas, fichas | Auror em treinamento (0) | Bruxo patrulheiro (0) |
| Tomar uma varinha | Auror em treinamento (0) | Bruxo patrulheiro sênior (1) |
| Mandar para Azkaban | Auror (1) | nunca |
| Expedir mandados | Auror sênior (2) | Capitão da patrulha (2) |
| Perdoar um processo | Chefe da Seção de Aurores (3) | nunca |

Os agentes precisam estar de serviço (`/duty`), a menos que você desative `dutyRequired`. Quem ocupa o posto mais alto de cada corporação contrata, demite e promove pela [página de chefia](/modules/sb-jobs#running-a-workplace) (`/boss`) ou pela aba **Pessoal** do Escritório dos Aurores.

## Na rua

Segure o terceiro olho em alguém ao alcance:

- **Incarcerous (amarrar)**: um lançamento curto, depois cordas. A pessoa não consegue andar, lançar feitiços nem mexer na bolsa. Se ela deslogar amarrada, volta amarrada no mesmo lugar.
- **Relashio (soltar)**: as cordas caem.
- **Conduzir pelo braço**: a pessoa anda atrás de você até você soltar.
- **Revistar**: você vê a bolsa de moedas e a bolsa dela. Contrabando (um Artefato amaldiçoado, por padrão) pode ser apreendido como prova. Oficiais seniores podem apreender qualquer coisa.
- **Confiscar a varinha / Devolver a varinha**: sem varinha, sem feitiços.
- **Abrir um processo / Ver a ficha**: vai direto para a Seção com a pessoa já escolhida.

Quem está amarrado pode apertar **Espaço** para se debater. Leva alguns segundos e funciona uma vez em cinco, com uma pausa entre as tentativas. Ninguém consegue se debater enquanto está sendo conduzido. Oficiais em serviço por perto (até 50 m) ficam sabendo quando alguém se solta. Não gostou? Coloque `restrain.struggle` como `false`.

Também tem comandos, para quando o olho não estiver à mão: `/incarcerous <id>`, `/relashio <id>`, `/escort <id>`, `/search <id>` e `/backup`, que manda um Patrono para todo oficial em serviço e coloca um marcador no mapa deles.

## A Seção de Aurores

**F5** (ou `/auror`) abre o Escritório para os agentes. Você pode mudar a tecla nos controles do jogo. De **1** a **5** você troca de página, **/** leva à busca, **Enter** confirma a caixa de diálogo e **Esc** fecha.

- **Processo**. Escolha um suspeito na cidade ou informe o ID de cidadão ou o número do processo de alguém ausente. Marque as acusações, adicione observações e escolha advertência, multa, cela ou Azkaban. A multa e os dois tempos de prisão são somados a cada marcação. O registro só acontece depois de conferir a **folha de sentença**. Mesmo para ausentes, a multa sai primeiro da bolsa e depois do cofre, usando ambos se necessário. A dívida fica registrada. Você pode advertir ou multar quem está fora. No lugar da prisão, o Escritório oferece **Emitir um mandado em vez disso**.
- **Procurados**: mandados em aberto como cartazes de pergaminho. Expeça um novo com um motivo e uma recompensa opcional, ou retire um. Abrir um processo contra alguém cumpre os mandados dessa pessoa.
- **Fichas**. Busque até quem está fora pelo nome, ID de cidadão ou número do processo ou mandado. A ficha mostra todos os processos e mandados com totais de multas, dívidas e condenações a Azkaban. A chefia pode conceder perdão. O processo continua na ficha com essa indicação e quem ainda estiver preso é solto.
- **Custódia**: todo mundo numa cela ou em Azkaban, quanto tempo falta e um botão para soltar antes.
- **Pessoal** (só para a chefia). Veja os membros presentes na cidade, seus postos e quem está de serviço. Mude o posto de um subordinado, demita ou ofereça o posto inicial a alguém na cidade. A pessoa responde na própria tela e precisa cumprir os requisitos habituais. O [sb-jobs](/modules/sb-jobs) precisa estar rodando.

## Celas e Azkaban

O tempo da pena só passa na cidade, então sair do jogo não adianta. Quem se afasta demais é trazido de volta e recebe um aviso. Ao fim da pena, a pessoa sai no ponto de soltura. Se for solta antes da hora enquanto estiver fora (perdão, **Custódia**, `/release`), reaparece lá com a varinha na próxima entrada.

A staff configura os lugares no jogo. Fique onde quer o lugar e digite:

```
/aurorplace azkaban                 where Azkaban prisoners are kept
/aurorplace release                 where people are let out
/aurorplace cell <name> [label]     a holding cell (add as many as you like)
/aurorplace remove <name>
/aurorplace list
```

Enquanto Azkaban e um ponto de soltura não existirem, a Seção não manda ninguém para lá e avisa. Uma cela de detenção vai para a que estiver mais vazia.

A staff com `admin.auror` também ganha `/release <id>` (sai da custódia, sem cordas, varinha de volta) e `/clearrecord <id or citizen id>` (perdoa todos os processos da ficha e encerra os mandados da pessoa).

## Cartazes de procurado

Se o sb-billboards estiver rodando, todo quadro cujo nome contém `wanted` mostra os mandados em aberto como cartazes, e um aviso de "ninguém é procurado" quando não houver nenhum. Mude a palavra com `billboards.match`.

## Config

O `config/auror.json` é escrito na primeira vez que o servidor inicia. As partes que você provavelmente vai mexer estão abaixo, e todos os campos estão na [referência de config](/reference/config#auror-json).

| Configuração | Padrão | O que faz |
| --- | --- | --- |
| `key` | `"f5"` | Abre a Seção. F9 e F12 não podem ser usados. |
| `dutyRequired` | `true` | Só funciona em serviço. |
| `forces` | auror, mlep | Quais empregos são de execução da lei e em que cargo cada poder é liberado. |
| `reach` | `250` | Quão perto você precisa estar para a parte de mão na massa, em cm. |
| `restrain.castMs` | `1500` | Quanto tempo o Incarcerous leva. |
| `restrain.struggle` / `breakChance` / `struggleCooldown` | `true` / `0.2` / `30` | Se debater para se soltar. |
| `restrain.keepOnLogout` | `true` | Deslogar não desamarra você. |
| `search.contraband` | `["dark_artefact"]` | Itens que qualquer oficial pode apreender. |
| `search.seizeAnythingFrom` | `2` | Cargo que pode apreender qualquer coisa. `-1` para ninguém. |
| `cells.maxMinutes` / `defaultMinutes` | `15` / `5` | Limites da cela de detenção. |
| `azkaban.maxMinutes` | `60` | Pena mais longa em Azkaban. |
| `fines.max` | `"1000g"` | Maior multa num processo. |
| `fines.mode` | `"vanish"` | `"vanish"` tira as multas do jogo, `"treasury"` guarda num tesouro do Ministério que a Seção pode ver. |
| `fines.fromVault` | `true` | Tira o resto do Gringotes quando a bolsa de moedas acaba. |
| `charges` | 12 acusações | Cada acusação com sua multa e seus minutos em Azkaban. Adicione as suas. |
| `warrants.maxReward` | `"500g"` | Maior recompensa num mandado. |
| `billboards.enabled` / `match` | `true` / `"wanted"` | Cartazes nos quadros do sb-billboards. |
| `backup.seconds` | `180` | Quanto tempo um marcador de reforço fica no mapa. |

## Para desenvolvedores

Outros resources acessam tudo isso pelo [`getAuror()`](/api/auror): conferir se alguém está amarrado, abrir um processo, expedir um mandado, ler uma ficha. Os [eventos](/reference/events#auror) avisam quando alguém é amarrado, acusado, preso ou solto.

O Escritório usa callbacks do servidor. A versão 0.2.35 adiciona `sb-auror:search`, `sb-auror:promote`, `sb-auror:dismiss` e `sb-auror:recruit`, além de `online` e `totals` na ficha. Duas migrações rodam sozinhas. A `006_lookups` cria índices para a busca de fichas e a lista de procurados, e a `007_pending` registra quem foi solto durante a ausência.

Toda ação de oficial também vai para o log de atividades do [sb-admin](/modules/sb-admin), pelo [`getAdmin().log()`](/api/admin#log).
