---
source: d53a0e2bbe
---

# Idiomas

O Spell-Box fala 12 idiomas de fábrica:

| Código | Idioma | | Código | Idioma |
| --- | --- | --- | --- | --- |
| `en` | English | | `hu` | Magyar |
| `de` | Deutsch | | `pl` | Polski |
| `nl` | Nederlands | | `pt` | Português (Brasil) |
| `es` | Español | | `th` | ภาษาไทย |
| `fr` | Français | | `tr` | Türkçe |
| `it` | Italiano | | `no` | Norsk (bokmål) |

Cada jogador vê o Spell-Box no próprio idioma: mensagens no chat, menus, a tela de login, a bolsa, o HUD, o terceiro olho, tudo. Duas pessoas lado a lado podem estar lendo idiomas diferentes, e tudo bem.

::: tip As traduções são rascunhos da comunidade
O inglês é a fonte. Os outros onze são primeiros rascunhos que falantes nativos estão polindo no [Discord](https://discord.gg/tkCjNeGZY6). Se algo soar estranho no seu idioma, avise lá, ou corrija você mesmo (veja [Ajudando a traduzir](#helping-translate)).
:::

## Como o idioma de um jogador é escolhido

Nesta ordem:

1. **O que ele escolheu.** Na tela de login tem um botão de idioma, e no jogo tem o `/language`. A escolha fica salva na conta Spell-Box dele, então acompanha ele em qualquer PC.
2. **O que o sistema dele usa.** Um jogador novinho começa no idioma do próprio sistema, se o servidor oferecer esse idioma (`language.detect`).
3. **O padrão do servidor** (`language.default`).

Nada no personagem muda quando um jogador troca de idioma. É só o que ele vê.

## Configurando

Tudo fica no `core.json`, em `language`:

```json
"language": {
  "default": "en",
  "available": ["en", "de", "nl", "es", "fr", "it", "hu", "pl", "pt", "th", "tr", "no"],
  "detect": true,
  "choose": true
}
```

| Configuração | Padrão | O que faz |
| --- | --- | --- |
| `language.default` | `"en"` | O idioma do servidor. Todo mundo vê esse até escolher o seu, e é o que os textos criados pelo console usam. |
| `language.available` | os doze | Os idiomas que os jogadores podem escolher. Deixe só os que a sua comunidade realmente usa. Uma lista vazia quer dizer todos os idiomas que vêm com o Spell-Box. |
| `language.detect` | `true` | Começa jogadores novos no idioma do próprio sistema quando ele está na lista. |
| `language.choose` | `true` | Deixa os jogadores escolherem (o seletor do login e o `/language`). Desligue e todo mundo vê o `language.default`. |

Um servidor só em alemão, por exemplo:

```json
"language": { "default": "de", "available": ["de"], "choose": false }
```

## Mudando qualquer frase

Você nunca precisa editar um resource para mudar o texto dele. Crie um arquivo em `sb-core/config/locales/` com o nome do idioma e coloque só as frases que você quer diferentes:

```
sb-core/config/locales/en.json
```

```json
{
  "jobs.payday": "Payday! {amount} just landed in your vault. Don't spend it all at Honeydukes.",
  "school.bell.curfew": "Curfew! Back to {place} before Filch finds you."
}
```

As suas frases ganham das que vêm de fábrica e sobrevivem às atualizações. Mantenha os `{placeholders}` da frase original, porque eles são preenchidos com valores reais. As chaves estão no `locales/en.json` de cada resource (`sb-jobs/locales/en.json` e assim por diante).

### Um idioma que não vem de fábrica

O mesmo truque: adicione `config/locales/cy.json` com todas as frases em galês (copie os arquivos em inglês como ponto de partida), coloque `"cy"` em `language.available` e inclua `"core.language.name": "Cymraeg"` para o seletor mostrar o nome.

### Nomes da sua config

Itens, empregos, cargos, matérias e lugares vêm dos seus arquivos de config. Os que vêm com o Spell-Box são traduzidos, **contanto que você não tenha renomeado**. Renomeie a Seção de Aurores para "Caçadores de Bruxos das Trevas" e todo idioma mostra o seu nome, exatamente como você escreveu. Se quiser que uma coisa renomeada também seja traduzida, adicione a chave dela no seu `config/locales/<code>.json` (por exemplo `"core.job.auror": "Dunkelzauberer-Jäger"` no `de.json`).

## O que fica em inglês

As ferramentas da staff e do console (o menu da staff e o painel web do `sb-admin`, os comandos de console, as consultas só para a staff) ficam em inglês. São para a staff do servidor, e assim o suporte fica simples. Tudo o que um jogador lê é traduzido, inclusive as notificações que uma ação da staff manda para ele.

Os nomes dos comandos também são os mesmos em todos os idiomas (`/timetable` é `/timetable` em todo lugar), então guias e ajuda de outros servidores continuam valendo.

## Ajudando a traduzir

Os tradutores trabalham na pasta `locales/` de cada resource, um arquivo JSON por idioma. O repositório tem um guia, o `TRANSLATING.md`, com as regras (placeholders, plurais, termos do universo) e dois comandos de ajuda:

```sh
pnpm i18n check        # every language against English: missing, extra or broken lines
pnpm i18n todo de      # what's left to translate in one language
```

Para os seus próprios resources, veja [Traduções na API](/api/i18n).
