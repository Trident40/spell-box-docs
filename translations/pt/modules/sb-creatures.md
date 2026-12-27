---
source: 6314a3453a
---

# sb-creatures

<div class="api-meta"><span class="tag server">Servidor</span></div>

Cuide de uma criatura junto ao cercado dela. Fique a no máximo três metros do cercado e use `/creature` para ver quanta comida ainda resta e como está a escovação. Os dois medidores começam em 100%. A comida acaba em quatro horas e o medidor de escovação chega a zero em oito horas, mesmo com o cercado vazio.

## Cuidados

Com `sb-3rdeye`, olhe para o cercado e escolha uma ação. Os comandos funcionam mesmo sem esse recurso.

| Comando | O que acontece |
| --- | --- |
| `/creature feed` | Consome um saco de ração (`creature_feed`) e enche o medidor de comida. |
| `/creature groom` | Enche o medidor de escovação. |
| `/creature muck` | Limpa o cercado. |

Fique junto ao cercado pelos quatro segundos necessários para concluir a tarefa. Só uma pessoa por vez pode trabalhar em cada cercado. Espere um minuto antes de repetir a mesma tarefa ali. Com `sb-leveling`, cada tarefa rende 2 XP, até o limite de 20 XP por personagem por hora antes de aplicar os modificadores.

## Como criar um cercado

Inicie `sb-creatures` depois de `sb-core` e `sb-ui`. Conceda a permissão `admin.creatures` à equipe.

1. Fique onde o animal deve aparecer. Experimente `/creatureplace pen Puffskein`. Se você indicar uma espécie desconhecida, verá a lista de espécies do jogo.
2. Use `/creatureplace list` para ver os IDs e as localizações dos cercados.
3. Use `/creatureplace remove <id>` para remover um cercado.

Coloque a ração à venda em uma loja ou peça a um administrador com a permissão `admin.items` que use `/giveitem 7 creature_feed 3` para dar três sacos ao jogador 7. Por padrão, cada saco pesa 250 g.

Quando um jogador na mesma área e no mesmo mundo virtual fica a 50 metros ou menos do cercado, aparece um único animal. Ele desaparece quando o último visitante vai embora. Os jogadores não podem capturá-lo. O cercado e os horários dos últimos cuidados ficam salvos em `sb_creatures_pens` mesmo depois de reiniciar o servidor.

## Configurações do servidor

Na primeira inicialização, o módulo cria `config/creatures.json`. Para as configurações ausentes, ele usa os valores padrão abaixo sem alterar o seu arquivo.

```json
{
  "spawnRadius": 5000,
  "reach": 300,
  "hungerHours": 4,
  "groomingHours": 8,
  "careSeconds": 4,
  "cooldownSeconds": 60,
  "xp": { "amount": 2, "hourlyCap": 20 },
  "feedItem": "creature_feed"
}
```

Informe as distâncias em centímetros. O valor de `reach` não pode ultrapassar o de `spawnRadius`. Defina `xp.amount` como `0` para desativar os ganhos de XP por cuidados. Se mudar `feedItem`, use o ID de um item existente.

Para vender a ração por um Sicle, adicione `"creature_feed": "1s"` a `catalogues.hogwarts_kitchens.items` em `sb-shops/config/shops.json`. Inicie o módulo dos cercados antes do módulo das lojas. Recarregue as lojas e use `/shopadmin restock <id> hogwarts_kitchens` em uma loja existente abastecida pelo Ministério.

Para criar cercados e exibir os animais, você precisa do ArcaneMP 1.20.0 ou mais recente. Em servidores mais antigos, você ainda pode cuidar das criaturas nos cercados salvos, conferir os medidores e fazer rondas. Os animais são mansos e, em repouso, ficam em um raio de 150 cm do cercado. Os comandos de movimento podem levá-los para fora dessa área. A API do jogo não oferece opções para ativar ou desativar a invulnerabilidade ou a agressividade.

## Rondas dos tratadores

Com `sb-jobs`, cada cercado acrescenta uma parada ao conjunto `pens` do emprego `creature_keeper`. As paradas existentes continuam no lugar. Se o emprego já existe, mas ainda não tem rota, o módulo cria uma ronda de inspeção com uma única parada que rende um Galeão. As rondas de trabalho e os cuidados diretos com as criaturas são atividades separadas. Concluir uma ronda não consome ração nem enche os medidores.

Os scripts do servidor podem consultar os cercados atuais e seus medidores com `getCreatures()?.pens()` do pacote `@spellbox/sdk`.
