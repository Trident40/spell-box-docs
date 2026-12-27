---
source: c57516f714
---

# sb-owlpost

<div class="api-meta"><span class="tag server">Servidor</span><span class="tag client">Cliente</span></div>

As corujas levam cartas e encomendas de um personagem a outro, mesmo quando o destinatário está fora do jogo.

O Correio das Corujas precisa de `sb-core` e `sb-ui` em execução. Adicione `sb-inventory` para enviar encomendas e `sb-3rdeye` para ter um atalho em cada agência.

Pressione **P** ou use `/owl` ou `/letters` para abrir o Correio das Corujas. Alunos e formados podem ler e escrever de qualquer lugar. Você pode mudar a tecla nos controles do jogo.

Use `/me` para ver seu ID de cidadão. Só aparecem nas sugestões as pessoas com quem você já trocou cartas.

Use o ID de cidadão para endereçar uma carta mesmo se o outro personagem estiver fora do jogo. Você também pode digitar o nome completo de alguém em jogo ou de um correspondente das suas cartas salvas. A grafia precisa ser a mesma, sem distinguir maiúsculas de minúsculas. Se duas pessoas tiverem o mesmo nome, use o ID que aparece nos documentos do destinatário. **Responder** endereça a resposta pelo ID do remetente.

Uma carta custa 3 Sicles, descontados da sua bolsa de moedas. Em uma agência do Correio das Corujas, você pode anexar até quatro pilhas de itens da bolsa. Nesse caso, paga 12 Sicles no total em vez da tarifa da carta. Para retirar a encomenda, primeiro abra espaço na bolsa para todo o conteúdo. Depois, abra a carta de onde estiver e escolha **Retirar encomenda**. Retire a encomenda antes de excluir a carta.

Uma coruja avisa a cada entrega enquanto você joga. Quando voltar, você recebe um único aviso com o número de cartas não lidas. Ao chegar a 50 cartas, a mais antiga entre as já lidas e sem encomenda dá lugar à nova. Se nenhuma servir, o remetente fica com o dinheiro do envio e os itens.

## Comandos

| Comando | Permissão | O que faz |
| --- | --- | --- |
| `/owl` | Qualquer pessoa em jogo | Abre o Correio das Corujas. |
| `/letters` | Qualquer pessoa em jogo | Faz o mesmo que `/owl`. |
| `/owlpost add <label>` | `admin.owlpost` | Cria uma agência onde você está. |
| `/owlpost remove <id>` | `admin.owlpost` | Remove uma agência criada pela equipe no jogo. |
| `/owlpost list` | `admin.owlpost` | Lista todas as agências e seus IDs. |

## Como criar uma agência

**Por padrão, não há agências.** Conceda a permissão `admin.owlpost` à equipe para gerenciá-las.

- Fique junto ao balcão e use `/owlpost add West Tower`.
- Use `/owlpost list` para ver os nomes e IDs.
- Use `/owlpost remove <id>` para remover uma agência criada pela equipe no jogo.

O banco de dados guarda as agências criadas pela equipe. Elas aparecem junto das que você define em `config/owlpost.json`. Para remover uma agência da configuração, edite o arquivo. Os comandos da equipe não alteram esse arquivo.

## Configurações

| Opção | Padrão | O que faz |
| --- | --- | --- |
| `postage.letter` | `"3s"` | Tarifa para enviar uma carta sem encomenda. |
| `postage.parcel` | `"12s"` | Tarifa para enviar uma carta com encomenda. |
| `limits.subject` | 60 | Número máximo de caracteres no assunto. |
| `limits.body` | 1200 | Número máximo de caracteres no texto da carta. |
| `limits.inbox` | 50 | Quantidade de cartas armazenadas por personagem antes de abrir espaço. |
| `limits.perMinute` | 4 | Quantidade de cartas que um personagem pode enviar em um minuto. |
| `office.radius` | 250 | Distância do balcão em centímetros. |
| `parcel.maxStacks` | 4 | Número máximo de pilhas da bolsa que uma coruja pode carregar. |
| `offices` | `[]` | Agências definidas pelo dono do servidor. |

```json
{
  "key": "p",
  "postage": { "letter": "3s", "parcel": "12s" },
  "limits": { "subject": 60, "body": 1200, "inbox": 50, "perMinute": 4 },
  "office": { "radius": 250 },
  "parcel": { "maxStacks": 4 },
  "delivery": {
    "enabled": false,
    "areas": ["Overland"],
    "maxOwls": 8,
    "lifetimeSeconds": 12,
    "cooldownSeconds": 30
  },
  "offices": []
}
```

`key` é a tecla padrão que abre o Correio das Corujas. É P porque O abre a Agenda escolar. Uma tecla que o jogador escolheu nos controles do jogo tem prioridade sobre esta configuração. Use `0` para tornar o envio gratuito. O raio é medido em centímetros. Cada agência precisa de um ID exclusivo, nome, área e coordenadas. Por exemplo, substitua a lista vazia por um array que contenha `{ "id": "west", "label": "West Tower", "area": "Overland", "x": 100, "y": 200, "z": 300 }` e preencha com suas próprias coordenadas.

## Corujas de verdade (opcional)

**Requer o ArcaneMP 1.20.0 ou mais recente. Este recurso ainda não foi testado em uma partida real.** Por padrão, ele vem desativado. Para experimentar, copie a seção `delivery` acima para `config/owlpost.json`, defina `enabled` como `true` e reinicie o recurso. Os arquivos existentes mantêm suas configurações.

Quando uma carta chega enquanto o destinatário está jogando, uma coruja pode descer voando e pousar ao lado dele. Ele pode abrir a carta imediatamente, mesmo que a coruja nunca pouse. Não é preciso ter uma agência. Quem estiver por perto pode ver a coruja chegar, mas a ave não revela quem escreveu a carta nem o que está levando. Os jogadores não podem capturá-la. Se você tiver cartas não lidas ao entrar no jogo, verá apenas o aviso de sempre.

| Configuração em `delivery` | O que faz |
| --- | --- |
| `areas` | IDs exatos dos mapas onde as corujas podem aparecer. Comece com `Overland`. Antes de adicionar outras áreas, confira as trajetórias de voo perto de paredes, tetos e encostas. Uma lista vazia desativa os voos em todos os mapas. |
| `maxOwls` | Número máximo de corujas que podem chegar ao mesmo tempo em todo o servidor, incluindo as que estão prestes a aparecer. O padrão é 8. |
| `lifetimeSeconds` | Por padrão, cada coruja desaparece cerca de três segundos após o pouso ou 12 segundos após aparecer, o que ocorrer primeiro. |
| `cooldownSeconds` | Intervalo mínimo entre chegadas para o mesmo personagem, normalmente de 30 segundos. Defina como 0 para eliminar a espera. |

Cada personagem só pode receber a visita de uma coruja por vez. As outras cartas chegam normalmente, sem colocar mais corujas na fila. A coruja vai embora se o destinatário se afastar demais, mudar de local ou sair do jogo. Nos servidores mais antigos e nos que não oferecem suporte a corujas voadoras, o correio continua funcionando como de costume.

## API do servidor

```ts
import { getOwlPost } from '@spellbox/sdk';

const post = getOwlPost();
if (post) {
  const result = await post.send({
    from: { name: 'Ministry' }, to: player.citizenId,
    subject: 'Your licence', body: 'Your licence is ready for collection.'
  });
  if (!result.ok) console.warn(result.reason);
  const unread = await post.unread(player.citizenId);
}
```

A exportação `owlPost` recebe o ID do destinatário, o texto, um assunto opcional e um remetente opcional (ID de cidadão ou `{ name }`). Se você omitir o remetente, a carta vem da **Agência do Correio das Corujas**. Só um personagem pode receber respostas. O campo opcional `items` concede itens no formato `{ name, count, metadata? }`. Use apenas dados confiáveis do servidor. As cartas do sistema são gratuitas e dispensam a verificação de presença em uma agência e o limite de envios do jogador por minuto. Os limites de texto e de pilhas continuam valendo. Uma carta do sistema pode ultrapassar o limite da caixa de entrada quando não há carta lida que possa ser removida.

O barramento compartilhado emite `owlpost:sent(fromIdOrNull, toId, letterId)` após salvar a carta e `owlpost:delivered(toId, unreadCount)` na entrega durante o jogo ou na notificação ao carregar o personagem.

## Persistência

O Correio das Corujas retira os itens e solicita o salvamento do personagem antes de armazenar a encomenda. Na retirada, reserva a linha antes de adicionar os itens e salva o personagem após a confirmação da transação de retirada. Se a entrega falhar, o sistema desfaz as alterações parciais. O salvamento do personagem e a transação da carta são operações separadas. Uma falha entre elas pode causar perda de itens. Se o salvamento do personagem falhar e o núcleo tentar de novo mais tarde, uma versão anterior da bolsa pode ficar no disco. Faça o backup das tabelas de personagens e do Correio das Corujas em conjunto.
