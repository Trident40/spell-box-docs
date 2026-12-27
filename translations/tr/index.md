---
source: 1fcf261246
layout: home
title: Spell-Box
titleTemplate: ArcaneMP için roleplay framework’ü

hero:
  name: Spell-Box
  text: ArcaneMP için roleplay framework’ü
  tagline: Her karakter Hogwarts öğrencisi olarak başlar. Seçmen Şapka’nın önüne çık, derslere gir, büyülerini öğren, F.B.S. sınavlarını ver, sonra büyücülük dünyasına adım at.
  image:
    src: /spell-box-approved.webp
    alt: "Süslü altın Spell-Box yazısı ve mor büyü ışığı saçan efsunlu sandık"
  actions:
    - theme: brand
      text: Başla
      link: /guide/what-is-spell-box
    - theme: alt
      text: Kur
      link: /guide/installation
    - theme: alt
      text: API’ye göz at
      link: /api/
    - theme: alt
      text: Discord’a katıl
      link: https://discord.gg/tkCjNeGZY6

features:
  - icon:
      src: /glyphs/tower.svg
      width: 48
      height: 48
    title: Önce okul
    details: Binalara ayrılma, kendi kendine işleyen bir okul günü (zil, öğle yemeği, yat saati), bir sonraki derse altın bir yolla giden gerçek sınıflar, bina puanları, S.B.D. ve F.B.S.
    link: /modules/sb-school
    linkText: sb-school
  - icon:
      src: /glyphs/case.svg
      width: 48
      height: 48
    title: Sonra yetişkin hayatı
    details: Rütbeli ve maaşlı meslekler, Gringotts’ta bir kasa, eşya dolu bir çanta ve gerçekten oynayarak kazanılan seviyeler. Hangi kapıların açılacağına sınav notların karar verir.
    link: /modules/sb-jobs
    linkText: sb-jobs
  - icon:
      src: /glyphs/coins.svg
      width: 48
      height: 48
    title: Gerçek büyücü parası
    details: Galleon, Sickle ve Knut. Her şey tam Knut olarak saklanır, böylece hiçbir şey yuvarlanmaz ve hareket eden her bozuk para kayda geçer.
    link: /core/money
    linkText: Para nasıl çalışır
  - icon:
      src: /glyphs/key.svg
      width: 48
      height: 48
    title: Kendine ait hesaplar
    details: Her oyuncuya kalıcı bir Spell-Box kimliği, ve karakter seçiminden önce şifre ve PIN ile tam ekran giriş.
    link: /core/accounts
    linkText: Hesaplar ve kimlikler
  - icon:
      src: /glyphs/box.svg
      width: 48
      height: 48
    title: On beş resource, tek bir yığın değil
    details: Bir çekirdek ve yalnızca herkese açık API üzerinden konuşan on dört modül. İstediğini kendininkiyle değiştir.
    link: /modules/
    linkText: Modüller
  - icon:
      src: /glyphs/wand.svg
      width: 48
      height: 48
    title: Kullanması keyifli bir API
    details: Bir oyuncu al, ona para öde, mesleğini ayarla, bir menü aç ve cevabı bekle. Tamamen tipli, yerleşik modüllerin kullandığı API’nin ta kendisi.
    link: /api/
    linkText: API
---

<div class="home-count">
  <a href="./core/server-count" title="Sunucu sayacı nasıl çalışır"><img src="https://img.shields.io/endpoint?url=https%3A%2F%2Fspellbox-stats.spellbox.workers.dev%2Fbadge&style=for-the-badge" alt="Spell-Box kullanan sunucular"></a>
</div>

<div class="home-section">
<div class="eyebrow">Bir karakterin hayatı</div>

## Binalara ayrılmadan kendi kasana kadar

<p class="lede">Spell-Box, sivri şapka takmış bir şehir framework’ü değil. Her şey büyücülük dünyasında büyümek üzerine kurulu.</p>

<div class="journey">
  <div><span class="n">I</span><b>Varış</b><p>Şato kapısında giriş yap, aynada bir karakter yarat, Hogwarts mektubunu aç.</p></div>
  <div><span class="n">II</span><b>Binalara ayrılma</b><p>Şapka karar verir, oyuncu seçer ya da bir profesör bizzat yapar. Sunucu sahibi olarak buna sen karar verirsin.</p></div>
  <div><span class="n">III</span><b>Öğrenmek</b><p>Altın yolu takip edip derse git, teoriyi öğren, asa hareketini çiz ve büyü artık senin. Binana puan kazandır.</p></div>
  <div><span class="n">IV</span><b>Sınavlar</b><p>Beşinci yılda S.B.D., yedinci yılda F.B.S. Notlar sicilinde sonsuza dek kalır.</p></div>
  <div><span class="n">V</span><b>Mezuniyet</b><p>Gringotts’ta bir kasa açılır, iş ilanları panosu açılır ve Seherbaz Ofisi o F.B.S. notlarına bakar.</p></div>
</div>
</div>

<div class="home-section">
<div class="eyebrow">Geliştiriciler için</div>

## Gerçek bir şeye on satır

<div class="split">
<div>

### Tesisat değil, oynanış yaz

Kaydetme, istemciyle senkronizasyon, doğrulama, hız sınırlama ve loglama senin yerine yapılır. Bir metot çağırırsın ve eğlenceli kısma geçersin.

Yerleşik modüllerin gizli bir arka kapısı yok. `sb-school` ya da `sb-gringotts` bir şey yapabiliyorsa, senin resource’un da yapabilir.

[İlk resource’unu yap →](/build/your-first-resource)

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
<div class="eyebrow">Oyunda</div>

## Her yerde gece mavisi ve altın

<p class="lede">Her ekran aynı görünümü paylaşır, böylece sunucun on beş eklenti gibi değil, tek bir oyun gibi hissettirir.</p>

<div class="shots">
  <figure><img src="/img/login-pin.jpg" alt="Spell-Box PIN ekranı" loading="lazy"></figure>
  <figure><img src="/img/character-select.jpg" alt="Karakter seçimi" loading="lazy"></figure>
  <figure><img src="/img/looking-glass.jpg" alt="Ayna, karakter oluşturucu" loading="lazy"></figure>
  <figure><img src="/img/satchel.jpg" alt="Çanta" loading="lazy"></figure>
</div>
</div>

<div class="home-section">
<div class="eyebrow">Sırada ne var</div>

## Kapını seç

<div class="cards">
  <a class="card" href="./guide/installation"><b>Bir sunucum var</b><span>Kur, MySQL’i ayarla, kendini sahip yap.</span></a>
  <a class="card" href="./core/overview"><b>Nasıl çalıştığını anlamak istiyorum</b><span>Çekirdek, modüller ve API nasıl bir araya gelir.</span></a>
  <a class="card" href="./build/your-first-resource"><b>Üzerine bir şey inşa etmek istiyorum</b><span>Adım adım ilk resource’un, kopyalaman için bir asa dükkânıyla.</span></a>
  <a class="card" href="./reference/config"><b>Sadece bir ayara ihtiyacım var</b><span>Her config dosyası ve her alan, tek bir yerde.</span></a>
</div>
</div>
