---
source: 1fcf261246
layout: home
title: Spell-Box
titleTemplate: O framework de roleplay para ArcaneMP

hero:
  name: Spell-Box
  text: O framework de roleplay para ArcaneMP
  tagline: Todo personagem começa como aluno de Hogwarts. Passe pela Seleção, vá às aulas, aprenda seus feitiços, faça seus N.I.E.M.s e depois parta para o mundo bruxo.
  image:
    src: /spell-box-approved.webp
    alt: "Letras douradas ornamentadas de Spell-Box e baú encantado com luz mágica violeta"
  actions:
    - theme: brand
      text: Começar
      link: /guide/what-is-spell-box
    - theme: alt
      text: Instalar
      link: /guide/installation
    - theme: alt
      text: Ver a API
      link: /api/
    - theme: alt
      text: Entre no Discord
      link: https://discord.gg/tkCjNeGZY6

features:
  - icon:
      src: /glyphs/tower.svg
      width: 48
      height: 48
    title: Primeiro, a escola
    details: A Seleção, um dia de aula que roda sozinho (sinos, almoço, toque de recolher), salas de verdade com uma rota dourada até a próxima aula, pontos das casas, N.O.M.s e N.I.E.M.s.
    link: /modules/sb-school
    linkText: sb-school
  - icon:
      src: /glyphs/case.svg
      width: 48
      height: 48
    title: Depois, a vida adulta
    details: Empregos com cargos e salário, um cofre no Gringotes, uma bolsa cheia de itens e níveis conquistados jogando de verdade. Suas notas nos exames decidem quais portas se abrem.
    link: /modules/sb-jobs
    linkText: sb-jobs
  - icon:
      src: /glyphs/coins.svg
      width: 48
      height: 48
    title: Dinheiro bruxo de verdade
    details: Galeões, sicles e nuques. Tudo é guardado em nuques inteiros para nada ser arredondado, e cada moeda que se move fica registrada.
    link: /core/money
    linkText: Como o dinheiro funciona
  - icon:
      src: /glyphs/key.svg
      width: 48
      height: 48
    title: Contas próprias
    details: Um id permanente do Spell-Box para cada jogador, e um login em tela cheia com senha e PIN antes da seleção de personagem.
    link: /core/accounts
    linkText: Contas e ids
  - icon:
      src: /glyphs/box.svg
      width: 48
      height: 48
    title: Quinze resources, não um bolo só
    details: Um núcleo e catorze módulos que só conversam pela API pública. Troque qualquer um pelo seu.
    link: /modules/
    linkText: Os módulos
  - icon:
      src: /glyphs/wand.svg
      width: 48
      height: 48
    title: Uma API gostosa de usar
    details: Pegue um jogador, pague ele, defina o emprego, abra um menu e espere a resposta. Totalmente tipada, a mesma API que os módulos embutidos usam.
    link: /api/
    linkText: A API
---

<div class="home-count">
  <a href="./core/server-count" title="Como o contador de servidores funciona"><img src="https://img.shields.io/endpoint?url=https%3A%2F%2Fspellbox-stats.spellbox.workers.dev%2Fbadge&style=for-the-badge" alt="Servidores rodando Spell-Box"></a>
</div>

<div class="home-section">
<div class="eyebrow">A vida de um personagem</div>

## Da Seleção até um cofre só seu

<p class="lede">O Spell-Box não é um framework de cidade usando chapéu pontudo. Tudo gira em torno de crescer no mundo bruxo.</p>

<div class="journey">
  <div><span class="n">I</span><b>Chegar</b><p>Entre pelo portão do castelo, crie um personagem no espelho, abra sua carta de Hogwarts.</p></div>
  <div><span class="n">II</span><b>Ser selecionado</b><p>O Chapéu decide, o jogador escolhe ou um professor faz pessoalmente. Quem decide é você, dono do servidor.</p></div>
  <div><span class="n">III</span><b>Aprender</b><p>Siga a rota dourada até a aula, aprenda a teoria, trace o movimento da varinha e o feitiço é seu. Ganhe pontos para sua casa.</p></div>
  <div><span class="n">IV</span><b>Fazer os exames</b><p>N.O.M.s no quinto ano e N.I.E.M.s no sétimo. As notas ficam na sua ficha para sempre.</p></div>
  <div><span class="n">V</span><b>Se formar</b><p>Abre um cofre no Gringotes, abre o quadro de empregos e o Quartel-General dos Aurores confere esses N.I.E.M.s.</p></div>
</div>
</div>

<div class="home-section">
<div class="eyebrow">Para desenvolvedores</div>

## Dez linhas até algo de verdade

<div class="split">
<div>

### Escreva gameplay, não encanamento

Salvar, sincronizar com o cliente, validar, limitar requisições e registrar logs acontece por você. Você chama um método e segue para a parte divertida.

Os módulos embutidos não têm porta dos fundos secreta. Se você vê o `sb-school` ou o `sb-gringotts` fazendo algo, seu resource também pode.

[Crie seu primeiro resource →](/build/your-first-resource)

</div>
<div>

```ts
import { coins, waitForSpellBox } from '@spellbox/sdk';

waitForSpellBox().then((sb) => {
  sb.on('player:graduated', (player) => {
    player.money.add('gringotts', coins(100), 'a gift from the Ministry');
    player.notify('Congratulations, graduate! 🎓', 'success');
  });

  sb.commands.register('butterbeer', { help: 'Buy a round' }, async (player) => {
    const ok = await player!.ui.progress('Pouring...', 3000);
    if (ok && player!.money.remove('purse', coins(0, 2), 'Three Broomsticks')) {
      player!.items.add('butterbeer', 1);
    }
  });
});
```

</div>
</div>
</div>

<div class="home-section">
<div class="eyebrow">No jogo</div>

## Meia-noite e ouro, em todo lugar

<p class="lede">Todas as telas têm o mesmo visual, então seu servidor parece um jogo só e não quinze plugins.</p>

<div class="shots">
  <figure><img src="/img/login-pin.jpg" alt="A tela de PIN do Spell-Box" loading="lazy"></figure>
  <figure><img src="/img/character-select.jpg" alt="Seleção de personagem" loading="lazy"></figure>
  <figure><img src="/img/looking-glass.jpg" alt="O espelho, o criador de personagem" loading="lazy"></figure>
  <figure><img src="/img/satchel.jpg" alt="A bolsa" loading="lazy"></figure>
</div>
</div>

<div class="home-section">
<div class="eyebrow">E agora</div>

## Escolha sua porta

<div class="cards">
  <a class="card" href="./guide/installation"><b>Tenho um servidor</b><span>Instale, configure o MySQL e vire dono.</span></a>
  <a class="card" href="./core/overview"><b>Quero entender</b><span>Como o núcleo, os módulos e a API se encaixam.</span></a>
  <a class="card" href="./build/your-first-resource"><b>Quero construir em cima</b><span>Seu primeiro resource, passo a passo, com uma loja de varinhas para copiar.</span></a>
  <a class="card" href="./reference/config"><b>Só preciso de uma configuração</b><span>Todo arquivo de config e todo campo, num lugar só.</span></a>
</div>
</div>
