---
source: 5dc1f0ab66
---

# Genel tablo

Ayrıntılara girmeden önce, işte her şey tek bir sayfada. Bu bölümden yalnızca bir sayfa okuyacaksan, bu olsun.

## Bir çekirdek ve etrafında modüller

```
                    ┌───────────────────────────────────────────────┐
                    │                    sb-core                    │
                    │  accounts · characters · money · items        │
                    │  jobs & gangs data · permissions · database   │
                    │  events · callbacks · commands · focus        │
                    └───────────────────────┬───────────────────────┘
                                            │  the public API
      ┌──────────┬───────────┬──────────┬───┴──────┬───────────┬──────────┬──────────┐
   sb-ui    sb-login   sb-characters  sb-school  sb-spells   sb-jobs  sb-gringotts  ...
                                                                              your resources
```

Veriler ve kurallar `sb-core`'a aittir. [Hata kutusu](/core/error-box) dışında hiçbir şey çizmez ve kendi başına neredeyse hiç oynanış eklemez. Ekranlar, okul, maaşlar, banka ve ekip araçlarının her biri kendi resource'unda yaşar ve hepsi sana verilen API'nin aynısı üzerine kuruludur.

Bu bir slogan değil, zorunlu tutuluyor: repoda, herhangi bir modül başka bir modülün kodunu import ederse başarısız olan bir test var. Birbirleriyle konuşabilmelerinin tek yolu, senin konuşabildiğin yol.

## Çekirdek nelerden sorumlu

| Konu | Kısaca | Devamı |
| --- | --- | --- |
| Hesaplar | Her oyuncuya kalıcı bir Spell-Box kimliği, bu ziyaret için bir oturum numarası ve (istersen) şifre ve PIN'li bir giriş. | [Hesaplar ve kimlikler](/core/accounts) |
| Karakterler | Hesap başına birkaç tane. Her biri bir `citizenId`, bir hayat evresi, bir okul sicili, bir meslek, para, eşyalar ve bir görünüş. | [Karakterler](/core/characters) |
| Para | Galleon, Sickle ve Knut, tam Knut olarak saklanır ve her hareketin kaydı tutulur. | [Para](/core/money) |
| Eşyalar | Eşya listesi, slotlar, üst üste binme ve bir eşya kullanıldığında ne olduğu. | [Eşyalar](/core/items) |
| Meslekler ve çeteler | Listeler, rütbeleri ve kimin hangisine girebileceğinin kuralları. | [Meslekler ve çeteler](/core/jobs-and-gangs) |
| İzinler | İzin kalıplarından oluşan, hesaplara verilen roller. | [İzinler](/core/permissions) |
| İletişim | Ortak bir olay veri yolu, istemciden sunucuya callback'ler, sunucudan istemciye push'lar, sohbet ve konsol komutları. | [Olaylar ve callback'ler](/core/events-and-callbacks) |
| Girdi | Fare ve klavyenin hangi ekranda olacağına tek bir yönetici karar verir. | [Odak yöneticisi](/core/focus-manager) |
| Depolama | Connection pool, toplu kayıtlar ve resource başına migration'larla MySQL. | [Veritabanı](/core/database) |

## Bir oyuncunun sistem içindeki yolculuğu

Bir oyuncuyu girişten oynamaya kadar takip etmek, parçaların işi birbirine nasıl devrettiğini gösterir:

1. **Bağlanır.** `sb-core` ona bir oturum numarası verir ve Spell-Box hesabını bulur (ya da oluşturur).
2. **Kapı.** Giriş açıksa `sb-login` tam ekran girişi gösterir. Tüm kontroller `sb-core`'da yapılır; modül yalnızca sayfadır.
3. **`account:connected` tetiklenir.** Giriş yapmıştır. `sb-characters` bunu duyar ve karakter seçimini gösterir.
4. **Bir karakter seçer ya da oluşturur.** `sb-characters`, `sb.characters.select(...)` ya da `create(...)` çağırır. Yeni bir karakterde önce oluşturma hook'ları çalışır; `sb-school` karakteri binasına ayırıp birinci sınıf derslerine kaydettiği yer de burasıdır.
5. **`player:loaded` tetiklenir.** Karakter oyundadır. `sb-ui` HUD'u çizer, `sb-spells` büyü kilitlerini uygular ve sıra senin resource'larına gelir.
6. **Oynar.** Her değişiklik oyuncu üzerindeki bir metottan geçer (`player.money.add`, `player.setJob`, ...). Metot değişikliği doğrular, istemcisiyle senkronize eder ve bir olay tetikler.
7. **Ayrılır ya da `/logout` yazar.** Karakter kaydedilir ve `player:unloaded` tetiklenir.

Oyundaki karakterler ayrıca her dakika tek bir toplu kayıtla saklanır, yani bir çökme sana en kötü ihtimalle bir dakikaya mal olur.

## Sunucu ve istemci

Her resource'un bir sunucu betiği (sunucunun Node.js'inde çalışır), bir istemci betiği (oyuncunun oyununda çalışır) ve web sayfaları (arayüz) olabilir. Spell-Box aralarındaki trafiği bilerek dar tutar:

- **Sunucudan istemciye** trafik tek bir kanaldan geçer. `player.push('my:event', data)` çağırırsın ve istemcide `getSpellBoxClient().on('my:event', ...)` ile dinlersin.
- **İstemciden sunucuya** trafik, hız sınırı olan ve doğrulanan callback'lerden geçer: `callbacks.trigger('my:thing', input)`.
- **Karakterin verileri** kendi istemcisiyle otomatik senkronize edilir, yani istemci kodu doğrudan `getPlayerData()` okuyabilir.

Hepsinin arkasındaki kural: **sunucu karar verir, istemci gösterir.** Fiyatlar, miktarlar ve izinler her zaman sunucuda hesaplanır.

## Baştan bilmeye değer bir tuzak

ArcaneMP, resource'lar arasında geçen değerleri *kopyalar*. Karşı tarafa yalnızca bir nesnenin kendi özellikleri geçer, yani sınıf metotları ve getter'lar öbür tarafta yoktur ve kopyanı değiştirmek orijinali değiştirmez.

Spell-Box buna göre kurulduğu için çoğu zaman fark etmezsin bile. Ama birkaç API çağrısının değiştirdiğin şeyi **geri döndürmeni** istemesinin sebebi bu:

```ts
player.updateSchool((school) => { school.year = 3; return school; });
```

`sb.database.db`'nin *senin* resource'unun içinde yaşayan bir sorgu oluşturucu olmasının sebebi de bu. Daha fazlası [Veritabanı](/core/database) sayfasında.
