---
source: 1fcf261246
layout: home
title: Spell-Box
titleTemplate: El framework de rol para ArcaneMP

hero:
  name: Spell-Box
  text: El framework de rol para ArcaneMP
  tagline: Todos los personajes empiezan como alumnos de Hogwarts. Pasa por la Selección, ve a clase, aprende tus hechizos, saca tus ÉXTASIS y luego da el salto al mundo mágico.
  image:
    src: /spell-box-approved.webp
    alt: "Logotipo dorado y ornamentado de Spell-Box y cofre encantado con luz mágica violeta"
  actions:
    - theme: brand
      text: Empezar
      link: /guide/what-is-spell-box
    - theme: alt
      text: Instalarlo
      link: /guide/installation
    - theme: alt
      text: Ver la API
      link: /api/
    - theme: alt
      text: Únete al Discord
      link: https://discord.gg/tkCjNeGZY6

features:
  - icon:
      src: /glyphs/tower.svg
      width: 48
      height: 48
    title: Primero, el colegio
    details: La Selección, una jornada escolar que funciona sola (campanas, comida, toque de queda), aulas de verdad con una ruta dorada hasta tu próxima clase, puntos de casa, TIMOS y ÉXTASIS.
    link: /modules/sb-school
    linkText: sb-school
  - icon:
      src: /glyphs/case.svg
      width: 48
      height: 48
    title: Después, la vida adulta
    details: Trabajos con rangos y sueldo, una cámara en Gringotts, un morral lleno de objetos y niveles que se ganan jugando de verdad. Tus notas de los exámenes deciden qué puertas se abren.
    link: /modules/sb-jobs
    linkText: sb-jobs
  - icon:
      src: /glyphs/coins.svg
      width: 48
      height: 48
    title: Dinero mágico de verdad
    details: Galeones, sickles y knuts. Se guarda todo en knuts enteros para que nada se redondee, y cada moneda que se mueve queda registrada.
    link: /core/money
    linkText: Cómo funciona el dinero
  - icon:
      src: /glyphs/key.svg
      width: 48
      height: 48
    title: Cuentas propias
    details: Un id de Spell-Box permanente para cada jugador, y un inicio de sesión a pantalla completa con contraseña y PIN antes de elegir personaje.
    link: /core/accounts
    linkText: Cuentas e ids
  - icon:
      src: /glyphs/box.svg
      width: 48
      height: 48
    title: Quince recursos, no un mazacote
    details: Un núcleo y catorce módulos que solo se hablan a través de la API pública. Cambia cualquiera por el tuyo.
    link: /modules/
    linkText: Los módulos
  - icon:
      src: /glyphs/wand.svg
      width: 48
      height: 48
    title: Una API que da gusto usar
    details: Coge un jugador, págale, ponle un trabajo, abre un menú y espera la respuesta. Totalmente tipada, la misma API que usan los módulos incluidos.
    link: /api/
    linkText: La API
---

<div class="home-count">
  <a href="./core/server-count" title="Cómo funciona el contador de servidores"><img src="https://img.shields.io/endpoint?url=https%3A%2F%2Fspellbox-stats.spellbox.workers.dev%2Fbadge&style=for-the-badge" alt="Servidores que usan Spell-Box"></a>
</div>

<div class="home-section">
<div class="eyebrow">La vida de un personaje</div>

## De la Selección a tu propia cámara

<p class="lede">Spell-Box no es un framework de ciudad con un sombrero puntiagudo. Todo gira en torno a crecer en el mundo mágico.</p>

<div class="journey">
  <div><span class="n">I</span><b>Llegar</b><p>Entra por la puerta del castillo, crea un personaje en el espejo, abre tu carta de Hogwarts.</p></div>
  <div><span class="n">II</span><b>La Selección</b><p>Decide el Sombrero, elige el jugador o lo hace un profesor en persona. Tú decides como dueño del servidor.</p></div>
  <div><span class="n">III</span><b>Aprender</b><p>Sigue la ruta dorada hasta clase, aprende la teoría, traza el movimiento de varita y el hechizo es tuyo. Gana puntos para tu casa.</p></div>
  <div><span class="n">IV</span><b>Los exámenes</b><p>TIMOS en quinto y ÉXTASIS en séptimo. Las notas se quedan en tu expediente para siempre.</p></div>
  <div><span class="n">V</span><b>Graduarse</b><p>Se abre una cámara en Gringotts, se abre la bolsa de trabajo y la Oficina de Aurores revisa esos ÉXTASIS.</p></div>
</div>
</div>

<div class="home-section">
<div class="eyebrow">Para desarrolladores</div>

## Diez líneas hasta algo real

<div class="split">
<div>

### Escribe jugabilidad, no fontanería

Guardar, sincronizar con el cliente, validar, limitar peticiones y registrar se hace por ti. Llamas a un método y sigues con la parte divertida.

Los módulos incluidos no tienen una puerta trasera secreta. Si ves que `sb-school` o `sb-gringotts` hacen algo, tu recurso también puede.

[Crea tu primer recurso →](/build/your-first-resource)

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
<div class="eyebrow">En el juego</div>

## Medianoche y oro, en todas partes

<p class="lede">Todas las pantallas comparten el mismo estilo, así tu servidor se siente como un solo juego y no como quince plugins.</p>

<div class="shots">
  <figure><img src="/img/login-pin.jpg" alt="La pantalla de PIN de Spell-Box" loading="lazy"></figure>
  <figure><img src="/img/character-select.jpg" alt="Selección de personaje" loading="lazy"></figure>
  <figure><img src="/img/looking-glass.jpg" alt="El espejo, el creador de personajes" loading="lazy"></figure>
  <figure><img src="/img/satchel.jpg" alt="El morral" loading="lazy"></figure>
</div>
</div>

<div class="home-section">
<div class="eyebrow">Y ahora qué</div>

## Elige tu puerta

<div class="cards">
  <a class="card" href="./guide/installation"><b>Tengo un servidor</b><span>Instálalo, configura MySQL y hazte dueño.</span></a>
  <a class="card" href="./core/overview"><b>Quiero entenderlo</b><span>Cómo encajan el núcleo, los módulos y la API.</span></a>
  <a class="card" href="./build/your-first-resource"><b>Quiero construir encima</b><span>Tu primer recurso, paso a paso, con una tienda de varitas para copiar.</span></a>
  <a class="card" href="./reference/config"><b>Solo busco un ajuste</b><span>Cada archivo de config y cada campo, en un solo sitio.</span></a>
</div>
</div>
