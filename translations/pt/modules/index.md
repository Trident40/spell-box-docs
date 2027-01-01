---
source: 4abad7a456
---

# Os módulos

O Spell-Box são dezesseis resources. Um é o núcleo, e os outros quinze ficam em cima dele. Rode todos para a experiência completa, ou escolha os que quiser.

<div class="cards">
  <a class="card" href="./sb-core"><b>sb-core</b><span>O coração de tudo. Contas, personagens, dinheiro, o banco de dados e a API. Obrigatório.</span></a>
  <a class="card" href="./sb-ui"><b>sb-ui</b><span>O HUD (vida, fôlego, carteira, relógio, a aula em andamento), notificações, menus, entrada de texto e barra de progresso.</span></a>
  <a class="card" href="./sb-login"><b>sb-login</b><span>O portão do castelo: entrada, cadastro e o teclado do PIN.</span></a>
  <a class="card" href="./sb-characters"><b>sb-characters</b><span>A seleção de personagem e o criador do espelho.</span></a>
  <a class="card" href="./sb-school"><b>sb-school</b><span>A Seleção, as aulas, os pontos das casas, os exames e a formatura.</span></a>
  <a class="card" href="./sb-sorting"><b>sb-sorting</b><span>O Chapéu Seletor escolhe a casa por sorteio, por perguntas ou pela preferência do aluno. A compra de material pode ser obrigatória.</span></a>
  <a class="card" href="./sb-spells"><b>sb-spells</b><span>Quais feitiços cada personagem conhece, e o bloqueio do resto.</span></a>
  <a class="card" href="./sb-jobs"><b>sb-jobs</b><span>Plantão, salário, o quadro de empregos do Ministério e os chefes.</span></a>
  <a class="card" href="./sb-gringotts"><b>sb-gringotts</b><span>O banco: depósitos, saques, transferências, extratos.</span></a>
  <a class="card" href="./sb-inventory"><b>sb-inventory</b><span>A bolsa: itens, roupas, uma barra rápida, malões e baús.</span></a>
  <a class="card" href="./sb-leveling"><b>sb-leveling</b><span>Níveis de 1 a 100 pelo tempo realmente jogado, com um momento de subir de nível que vale a espera.</span></a>
  <a class="card" href="./sb-billboards"><b>sb-billboards</b><span>Placas, cartazes e painéis ao vivo em qualquer lugar do mundo, colocados pela staff com um contorno fantasma.</span></a>
  <a class="card" href="./sb-owlpost"><b>sb-owlpost</b><span>Escreva cartas de qualquer lugar e envie encomendas em uma agência do Correio das Corujas.</span></a>
  <a class="card" href="./sb-mirrors"><b>sb-mirrors</b><span>Troque nomes, deixe mensagens e atenda chamadas por escrito.</span></a>
  <a class="card" href="./sb-ministry"><b>sb-ministry</b><span>Emita e verifique licenças de aparatação, vassoura e comércio.</span></a>
  <a class="card" href="./sb-shops"><b>sb-shops</b><span>Balcões para comprar e vender: lojas do Ministério, lojas tocadas por um emprego e pontos comerciais que os jogadores compram com uma escritura.</span></a>
  <a class="card" href="./sb-3rdeye"><b>sb-3rdeye</b><span>Segure o Alt esquerdo, olhe para alguém ou algo e escolha o que fazer. Interações entre jogadores incluídas.</span></a>
  <a class="card" href="./sb-auror"><b>sb-auror</b><span>Aurores e a Patrulha: Incarcerous, revistas, celas, Azkaban, multas, mandados e fichas criminais.</span></a>
  <a class="card" href="./sb-admin"><b>sb-admin</b><span>O menu da staff (F7) e um painel web: banimentos, advertências, denúncias, espectar, noclip, um console ao vivo e cargos da staff.</span></a>
</div>

## O que acontece se eu deixar um de fora?

Tudo menos o `sb-core` é opcional, e os outros foram escritos para se virar quando um vizinho não está lá.

| Sem | Você perde | Vale saber |
| --- | --- | --- |
| `sb-ui` | O HUD (saúde, fôlego, bolsa, relógio, rastreador), notificações, menus, campos de entrada e barras de progresso. | Quem abre um menu recebe `null` após dois minutos. Os módulos `sb-jobs`, `sb-gringotts` e `sb-shops` dependem de um recurso chamado `sb-ui` e não iniciam sem ele. Se usar uma interface própria, mantenha o mesmo nome e a mesma exportação. |
| `sb-login` | A página de entrada. | Coloque também `accounts.login` como `false` no `core.json`, senão os jogadores não vão ter onde entrar. |
| `sb-characters` | A seleção de personagem e o criador. | Você precisa de *alguma coisa* para escolher um personagem. Escreva a sua em cima do `sb.characters`. |
| `sb-school` | Tudo de Hogwarts. | Coloque `characters.startingStage` como `"graduate"` para um servidor só de adultos. |
| `sb-sorting` | O Chapéu Seletor, `/sort`, `/supplies` | Alunos chegam sem casa. Use `/sortplayer` ou sua própria cerimônia. |
| `sb-spells` | O acompanhamento e o bloqueio de feitiços. | Todo mundo lança tudo, e as lições param de ensinar feitiços. |
| `sb-jobs` | Plantão, salário, o quadro de empregos, as ferramentas de chefe. | Os empregos continuam existindo como dados no núcleo, então o `player.setJob` continua funcionando. |
| `sb-gringotts` | Os comandos bancários e a página do balcão. | Os saldos dos cofres continuam lá, mas não há balcão para visitar. |
| `sb-inventory` | A tela da bolsa, as roupas, os esconderijos e o `/give`. | Os itens continuam existindo e podem ser usados pela API. |
| `sb-leveling` | Os níveis, a barra de XP, o `/level` e o momento de subir de nível. | Todo mundo conta como nível 1, então empregos que pedem um `requires.level` mais alto ficam fora de alcance. |
| `sb-billboards` | Os painéis no mundo e o `/billboard`. | Nada mais usa ele. Os painéis já colocados ficam salvos para quando ele voltar. |
| `sb-owlpost` | Cartas e retirada de encomendas. | As cartas e encomendas salvas ficam à espera do reinício do módulo. |
| `sb-mirrors` | Troque nomes, deixe mensagens e atenda chamadas por escrito. | As chamadas terminam. Contatos e mensagens ficam salvos. |
| `sb-ministry` | Emita e verifique licenças de aparatação, vassoura e comércio. | Os registros ficam salvos, mas a consulta fica indisponível. |
| `sb-shops` | Balcões de loja, caixas, escrituras e o `/shop`. | Nada mais precisa dele. Lojas, estoque e caixas ficam salvos para quando ele voltar. |
| `sb-3rdeye` | O olho, e as opções embutidas de jogador (se apresentar, documentos, moedas, itens, ofertas de emprego, pontos das casas). | `/give`, `/hire`, `/prefect` e os outros comandos continuam fazendo o mesmo trabalho. Resources que adicionam opções ao olho pulam essa parte quando `getThirdEye()` é `undefined`. |
| `sb-auror` | A aplicação da lei: imobilizar, o Quartel-General dos Aurores, celas, Azkaban, multas, mandados e fichas. | Os empregos de Auror e da Patrulha continuam existindo e recebendo salário, só não conseguem prender ninguém. Outros resources conferem `getAuror()` antes. |
| `sb-admin` | O menu da staff, o painel web, banimentos, advertências, denúncias e os comandos da staff daquela página. | Você vai ter que colocar seu id do Spell-Box em `permissions.owners` na mão, e os cargos só podem ser distribuídos editando o banco de dados. |

## Quem precisa de quem

Todo módulo depende do `sb-core`. Fora isso:

- Qualquer coisa que abre um menu ou uma barra de progresso quer o `sb-ui` para desenhar.
- Os módulos `sb-jobs`, `sb-gringotts` e `sb-shops` têm páginas próprias no estilo Spell-Box e precisam de `sb-ui` em execução. Eles iniciam automaticamente depois dele.
- O `sb-school` ensina feitiços pelo `sb-spells` quando ele está lá.
- As opções de jogador do `sb-3rdeye` se apoiam no `sb-inventory`, no `sb-jobs` e no `sb-school`, e cada uma só aparece quando o módulo de que precisa está rodando.
- O `sb-jobs` paga os salários no cofre, com ou sem o `sb-gringotts` rodando.
- O `sb-shops` abastece as prateleiras pela bolsa do `sb-inventory`, recebe pagamento do cofre pelas contas do `sb-gringotts`, toca lojas comerciais a partir de empregos do `sb-jobs` e coloca seus balcões no olho do `sb-3rdeye` (o `/shop` funciona sem ele).
- O `sb-billboards` preenche os painéis da Taça das Casas com o `sb-school` quando ele está lá.
- O `sb-auror` coloca suas opções no `sb-3rdeye`, revista pelo `sb-inventory`, cobra multas do cofre pelo `sb-gringotts`, coloca cartazes de procurado nos painéis do `sb-billboards` e escreve no log do `sb-admin`, cada um só quando aquele módulo está rodando.

Nenhum importa o código do outro. Quando um usa outro, passa pela API pública e confere antes se ele está lá, do mesmo jeito que [os seus resources devem fazer](/build/your-first-resource#using-the-other-modules).

## Cada módulo tem a própria config

Os módulos que têm configurações criam uma pasta `config/` dentro da própria pasta do resource na primeira vez que rodam. Todo arquivo e todo campo estão na [referência de config](/reference/config).
