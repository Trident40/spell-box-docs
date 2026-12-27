---
source: 94c77328bb
---

# Veritabanı

Spell-Box MySQL'e ya da MariaDB'ye kaydeder. Onu boş bir veritabanına yönlendirirsin, gerisini o halleder.

## Sunucular için MySQL, kurcalamak için SQLite

| Sürücü | Ne için kullan |
| --- | --- |
| `mysql` | Canlı sunucular. MySQL 8+ ya da MariaDB 10.6+. Varsayılan bu. |
| `sqlite` | Kendi bilgisayarında göz atmak ve resource geliştirmek. Tek bir dosya, veritabanı sunucusu yok. |

MySQL bir connection pool üzerinden çalışır. Varsayılan 20 bağlantı birkaç yüz oyuncuyu rahatça karşılar; bunun epey üstündeysen `database.mysql.connectionLimit` değerini artır.

Kurulum [kurulum rehberinde](/guide/installation#_2-make-a-database), ayarlar [config başvurusunda](/reference/config#database).

## Ne zaman kaydedilir

- **Her dakika**, oyundaki ve değişmiş her karakter tek bir toplu kayıtla saklanır.
- **Bir karakter oyundan çıktığında** (bağlantısı koptuğunda ya da `/logout` yaptığında) o anda kaydedilir.
- **Sunucu durduğunda** tüm karakterler kaydedilir. sb-core, veritabanı bağlantısını kapatmadan önce süren yazma işlemlerinin bitmesini bekler.
- **Para hareketleri anında günlüğe yazılır** ve karakter kaydından ayrı tutulur. Peş peşe gelen satırlar tek işlemde topluca eklenir.

Toplu kayıt işlemi hızlandırır. Her işlemde en fazla 50 karakter kaydedilir, aynı anda üç işlem yürür. Her karakter için yalnızca değişen sütunlar gönderilir. Değişiklik yoksa sorgu da yoktur. Dakikada bir yapılan kayıt yavaşlarsa konsol seni uyarır.

Konsolda `spellbox save` ile hemen kayıt yapabilir, kaç karakterin ne kadar sürede kaydedildiğini görebilirsin. Kodda `await player.save()` kullan. `spellbox stats` kayıt ve para günlüğü kuyruklarının durumunu gösterir.

### Çıkıp hemen geri girmek

Kayıt sırasında karakter kilitlenir. Karakter seçimi (`characters.select`) ve çevrimdışı birine ödeme (`money.addOffline`) kayıt bitene kadar, genellikle birkaç milisaniye bekler. Böylece hemen geri girdiğinde eski bir kopya yüklenmez ve çıkış kaydı ödemenin üzerine yazmaz.

## Yavaş sorgular

Bir sorgu `database.slowQueryMs` değerini (varsayılan 1000 ms) aşarsa konsol süreyi ve sorgunun başlangıcını gösteren bir uyarı verir. Diğer mesajların kaybolmaması için 10 saniyede en fazla bir uyarı ve atlanan uyarıların sayısını görürsün. Uyarıyı kapatmak için değeri `0` yap.

```
[sb-core] slow query: 1840 ms for select * from `sb_money_log` where ... (and 3 more slow ones since the last warning)
```

## Migration'lar

Spell-Box'ı kurmak ya da güncellemek için asla elle SQL çalıştırmazsın. Çekirdek ve her modül kendi migration'larını taşır: her biri tam olarak bir kez çalışan küçük, numaralı adımlar.

Her sahibin migration'ları veritabanında ayrı ayrı takip edilir, böylece `sb-school`, `sb-core` bunu bilmeden ya da umursamadan bir tablo ekleyebilir. Senin resource'un da öyle.

Bir geçiş başarısız olursa konsol geçişin adını ve veritabanı hatasını gösterir. Sonraki geçişler bekler. Sorunu giderip sunucuyu yeniden başlattığında kaldığı yerden devam eder.

## Tablolar

Meraklılar ve veritabanı üzerinden rapor yazan herkes için:

| Tablo | Sahibi | İçeriği |
| --- | --- | --- |
| `sb_users` | sb-core | Spell-Box hesapları: kimlik, hesap adı, şifre ve PIN hash'leri, kilitler. |
| `sb_user_devices` | sb-core | Hangi bilgisayarların hangi hesaba bağlı olduğu. |
| `sb_characters` | sb-core | Her karakter: adlar, evre, okul sicili, meslek, para, eşyalar, metadata, görünüş. |
| `sb_money_log` | sb-core | Şimdiye kadar hareket etmiş her para, bir sebeple. |
| `sb_account_roles` | sb-core | Hangi hesabın hangi ekip rolüne sahip olduğu. |
| `sb_character_spawns` | sb-characters | Her karakterin açık dünyada en son durduğu yer, [uyanmak](/modules/sb-characters#waking-up) için. |
| `sb_house_points` | sb-school | Bu dönemin bina puanları. |
| `sb_house_cup` | sb-school | Geçmiş Binalar Kupası sonuçları. |
| `sb_migrations_*` | herkes | Sahip başına hangi migration'ların çalıştığı. |

::: warning Oku, yazma
Paneller ve raporlar için bu tabloları dilediğin kadar sorgula. Ama karakterleri `UPDATE` ile değil, API üzerinden değiştir. Oyundaki bir karakter bellekte yaşar ve bir sonraki kayıt senin yazdığın her şeyin üzerine yazar.
:::

## Resource'undan veritabanını kullanmak

Resource'un aynı veritabanını `sb.database` üzerinden alır. `db` bir [Kysely](https://kysely.dev) sorgu oluşturucusudur, yani sorgular tiplidir ve MySQL ile SQLite'ta aynı şekilde çalışır.

Tablolarını bir migration ile oluştur:

```ts
await sb.database.migrate('honeydukes', {
  '0001_stock': {
    async up(db) {
      await db.schema.createTable('honeydukes_stock')
        .addColumn('item', 'varchar(48)', (c) => c.primaryKey())
        .addColumn('count', 'integer', (c) => c.notNull())
        .execute();
    },
  },
});
```

Sonra sorgula:

```ts
const rows = await sb.database.db
  .selectFrom('honeydukes_stock')
  .selectAll()
  .where('count', '>', 0)
  .execute();
```

Pratik kurallarıyla birlikte düzgün bir rehber [Kendi tabloların](/build/database) sayfasında.

### `db` neden senin resource'una ait

Hatırla, ArcaneMP değerleri resource'lar arasında kopyalar ve sınıf metotları bu yolculuktan sağ çıkmaz. Bir Kysely örneği baştan sona metottur, yani çekirdeğin kendi örneği senin resource'una boş bir kabuk olarak ulaşırdı.

Bu yüzden SDK, `waitForSpellBox()` çağırdığında *senin resource'unun içinde* bir Kysely örneği oluşturur ve bu örnek SQL'ini ortak pool'da çalıştırılmak üzere `sb-core`'a gönderir. Normal bir sorgu oluşturucu, tüm sunucu için tek bir connection pool elde edersin ve bunu bir daha düşünmek zorunda kalmazsın.
