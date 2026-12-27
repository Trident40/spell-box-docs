---
source: 6ec718063b
---

# Kurulum

Yaklaşık on dakika sürer, çoğu da veritabanı oluşturmakla geçer. Sunucuda derlenecek bir şey ya da çalıştırılacak bir `npm install` yok: her resource hazır derlenmiş gelir, MySQL sürücüsü de `sb-core`'un içine gömülüdür.

## Neye ihtiyacın var

- 1.18.2 veya daha yeni sürümde **bir ArcaneMP sunucusu** (1.20.0 ile denetlendi).
- Sunucu betiklerini çalıştıran makinede **Node 22.5 veya daha yenisi**. (Node 22 en düşük sürüm; Node'un yerleşik `node:sqlite` modülünü kullanan SQLite seçeneğini istiyorsan 22.5+.)
- **MySQL 8+ veya MariaDB 10.6+.**

## 1. Resource'ları yerleştir

En son `spell-box-x.y.z.zip` dosyasını [GitHub Releases](https://github.com/Trident40/spell-box/releases) sayfasından indir (yeni sürümler [Spell-Box Discord](https://discord.gg/tkCjNeGZY6) sunucusunda da duyurulur). Aç ve içindeki `resources` klasöründen her `sb-*` klasörünü sunucunun `resources` klasörüne kopyala; böylece elinde zaten olanların yanında `resources/sb-core`, `resources/sb-ui` ve diğerleri olur.

```
resources/
  sb-core/          required, everything else needs it
  sb-ui/
  sb-login/
  sb-characters/
  sb-school/
  sb-spells/
  sb-jobs/
  sb-gringotts/
  sb-inventory/
  sb-leveling/
  sb-billboards/
  sb-shops/
  sb-3rdeye/
  sb-auror/
  sb-admin/
```

::: warning Klasörlerin adını değiştirme
Modüller ilk başlatılan `sb-core` kaynağını adıyla bulur. Adını değiştirirsen hiçbir modül onu bulamaz. Aynısı `sb-ui` için de geçerli. `sb-jobs`, `sb-gringotts` ve `sb-shops` ondan sonra başlar ve onsuz başlayamaz.
:::

On beşinin hepsini çalıştırmak zorunda değilsin. Sadece `sb-core` zorunlu. Her birini dışarıda bırakırsan ne olacağını [modüller](/modules/) sayfasında görebilirsin.

Zip'te ayrıca bir `sdk` ve bir `examples` klasörü var. Bunlar kendi resource'larını yapmak için (bkz. [İlk resource'un](/build/your-first-resource)); sunucunun bunlara ihtiyacı yok.

Zaten karakter ekranı ya da HUD çizen başka bir şey çalıştırıyorsan, önce onu kaldır ki ikisi ekran için kavga etmesin.

## 2. Bir veritabanı oluştur

MySQL'e root olarak gir ve çalıştır:

```sql
CREATE DATABASE spellbox CHARACTER SET utf8mb4;
CREATE USER 'spellbox'@'localhost' IDENTIFIED BY 'something-long-and-random';
GRANT ALL ON spellbox.* TO 'spellbox'@'localhost';
```

MySQL başka bir makinedeyse, iki satırda da `localhost` yerine oyun sunucusunun IP'sini (ya da `%`) yaz.

Hepsi bu. Tablo oluşturmuyorsun: `sb-core` onları oluşturur ve kendi kendine güncel tutar.

## 3. Bir kez başlat (şikâyet edecek, öyle olması gerekiyor)

Sunucuyu başlat. Her resource ilk çalıştığında varsayılanlarla dolu kendi `config/` klasörünü yazar. Ardından `sb-core` MySQL'e giriş yapamadığını söyleyecek, çünkü yeni config'teki şifre hâlâ `change-me`. Bu beklenen bir durum. Sunucuyu durdur.

## 4. Veritabanı bilgilerini gir

`resources/sb-core/config/core.json` dosyasını aç ve bilgilerini `database.mysql` bloğuna yaz:

```json
{
  "database": {
    "driver": "mysql",
    "mysql": {
      "host": "127.0.0.1",
      "port": 3306,
      "user": "spellbox",
      "password": "something-long-and-random",
      "database": "spellbox",
      "connectionLimit": 20
    }
  }
}
```

Şimdilik geri kalan her şeyi olduğu gibi bırak. Bu dosyanın tam turu [config başvurusunda](/reference/config#core-json) var.

## 5. Şimdi gerçekten başlat

Sunucuyu yeniden başlat. Konsolda `sb-core`'un bağlandığını, migration'larını çalıştırdığını ve diğer `sb-*` resource'larının ardından açıldığını göreceksin. Ayakta olduğunu kontrol etmek için sunucu konsolunda bu ikisini dene:

```
spellbox players
spellbox save
```

## 6. Kendini sahip yap

Sunucuya gir ve giriş ekranında hesabını oluştur. Sonra sohbete şunu yaz:

```
/id
```

Oturum numaranı ve Spell-Box kimliğini gösterir (`SB-7KQ2MX` gibi görünür). Şimdi **sunucu konsolunda**:

```
sbadmin role add SB-7KQ2MX owner
```

Daha kolaysa orada kimlik yerine hesap adını da kullanabilirsin. Ya da config'te durmasını tercih ediyorsan, kimliği `core.json`'a yaz ve yeniden başlat:

```json
"permissions": { "owners": ["SB-7KQ2MX"] }
```

Sohbete `/help` yaz, artık sahip olduğun tüm komutları görürsün. Ekip menüsü için **F7**'ye bas.

### Web paneli

sb-admin ayrıca tarayıcında açtığın bir ekip paneli de çalıştırır. Tek kullanımlık bir giriş bağlantısı için oyunda `/panel` yaz. Başka bir bilgisayardan erişmek için makinende TCP **40125** portunu aç (ya da `sb-admin/config/admin.json` içindeki `web.port`'u değiştir). Daha fazlası [sb-admin sayfasında](/modules/sb-admin#the-web-panel).

İşte kurdun. Sırada ne ayarlayacağın için [Sunucundaki ilk saat](/guide/first-hour) sayfasına geç.

## Sadece göz mü atacaksın? SQLite kullan

Sadece kendi makinende kurcalamak istiyorsan MySQL'i tamamen atlayabilirsin. İlk başlatmadan sonra `core.json`'da şunu ayarla:

```json
"database": { "driver": "sqlite" }
```

Veriler `resources/sb-core/spellbox.db` dosyasına gider. Bir şeyleri denemek ve resource geliştirmek için harika. Ama üzerine oyuncu koyma, aynı anda birkaç yüz kişiyi kaldıran MySQL'dir.
