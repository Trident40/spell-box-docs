---
source: de94a3c320
---

# Bir şey bozuldu

Her zamanki şüpheliler ve her biri için ne yapacağın.

## sb-core MySQL'e giriş yapamadığını söylüyor

Yeni kurulumda bu normaldir, [kurulumun 3. adımına](/guide/installation#_3-start-once-it-s-meant-to-complain) bak. İleti MySQL kodunu ve genellikle ne anlama geldiğini gösterir.

| Kod | Olası neden |
| --- | --- |
| `ER_ACCESS_DENIED_ERROR` | Kullanıcı adı veya parola yanlış ya da bu kullanıcının bu bilgisayardan bağlanma izni yok. |
| `ER_BAD_DB_ERROR` | Veritabanı henüz yok. Önce oluştur. |
| `ER_DBACCESS_DENIED_ERROR` | Kullanıcı var ancak bu veritabanına erişemiyor. Bu veritabanı için `GRANT ALL` yetkisi ver. |
| `ECONNREFUSED` | Bu adres ve bağlantı noktasında dinleyen hizmet yok. MySQL çalışıyor mu? |
| `ENOTFOUND` | Ana bilgisayar adı çözümlenemiyor. `host` değerinde yazım hatası olup olmadığını kontrol et. |
| `ETIMEDOUT` | Bağlantı zaman aşımına uğradı. Güvenlik duvarını ve ana bilgisayar adresini kontrol et. |

Yanlış parola, eksik veritabanı veya hatalı ana bilgisayar adı gibi kalıcı hatalarda sistem yeniden denemeden durur. Diğer durumlarda `database.mysql` bloğunu şu dosyada kontrol et: `sb-core/config/core.json`.

- Şifre doğru mu? Varsayılan `change-me` sadece yer tutucu.
- MySQL başka bir makinede mi? O zaman kullanıcıya sadece `localhost`'tan değil, oyun sunucusunun adresinden de izin verilmeli.
- Aynı bilgilerle komut satırından bağlanabiliyor musun? `mysql -u spellbox -p spellbox`

## "config/whatever.json is invalid"

Spell-Box başlarken her config dosyasını kontrol eder ve bozuk biriyle açılmayı reddeder. Bu bilerek yapıldı: başlangıçta net bir mesaj, üç saat sonra çıkan tuhaf bir hatadan iyidir. Mesaj dosyayı ve tam alanı söyler:

```
config/core.json is invalid:
  - characters.maxCharacters: Too big: expected number to be <=10
```

O alanı düzelt ve tekrar başlat. Dosyanın "is not valid JSON" olduğunu söylüyorsa muhtemelen sonda fazladan bir virgül ya da eksik bir tırnak var.

## Başka bir resource sb-core'un çalışmadığını söylüyor

Kontrol edilecek üç şey:

1. Klasörün adı tam olarak `sb-core`.
2. `sb-core`'un kendisi başladı. Konsolda yukarı kaydır, kendi hatası bunun üstünde olacak.
3. *Senin* resource'unsa, `sb-core` onun `resourceDependencies` listesinde. Bkz. [İlk resource'un](/build/your-first-resource#_1-set-up).

## "These resources aren't Spell-Box x.y.z"

`sb-core` farklı bir sürümden bir `sb-*` klasörü buldu. Sürümleri karıştırmak tuhaf hatalara yol açabilir, çünkü resource'lar birbirlerinin en yeni özelliklerini bekler. O resource'un `dist/` ve `package.json` dosyalarını `sb-core`'un olduğu sürümdekilerle değiştir ve yeniden başlat. Bkz. [Güncelleme](/guide/updating#versions).

## Bir oyuncunun köşesinde kırmızı bir kutu çıktı

Bu [hata kutusu](/core/error-box): bir betik çöktü ve Spell-Box ona bunu söylüyor. **F10**'a basmasını, hataya tıklamasını ve sana yapıştırmasını iste. Raporda `S-Q4XH2P` ya da `C-7K2M9Q` gibi bir referans var; hatanın tamamı ve stack için sunucu konsoluna `sberrors S-Q4XH2P` yaz.

Hiçbir şey bozulmadan bir tane görmek mi istiyorsun? `/testerror`.

## Bir oyuncunun imleci ekranda takılı kaldı

**Sunucu konsoluna** şunu yaz:

```
sbcheck
```

Ya da sadece 3 numaralı oturumdaki oyuncu için `sbcheck 3`. Oyununa fareyi ve klavyeyi neyin tuttuğunu sorar ve cevabı sade bir dille yazdırır: hangi ekran açık, kapanmış bir sayfada hâlâ odakta bir metin kutusu var mı, ve bir resource kontrol kilidi tutuyor mu. Oyuncular aynı rapor için sohbete `/sbcheck` yazabilir.

Spell-Box'ın kendi ekranlarının hepsi, girdiyi her zaman geri veren [odak yöneticisinden](/core/focus-manager) geçer. Rapor bir kontrol kilidi tutulduğunu söylüyorsa, bu sunucundaki başka bir resource'tur, çünkü Spell-Box asla kilit almaz.

## Bir oyuncu PIN'ini ya da şifresini unuttu

PIN'i unuttuysa bunu kendisi çözebilir. PIN ekranında bir *PIN'ini mi unuttun?* bağlantısı var ve şifresiyle yenisini belirler.

İkisini de unuttuysa ya da kilitlendiyse:

```
sbaccount unlock <who>
sbaccount reset <who>
```

`unlock` kilidi kaldırır. `reset` şifreyi ve PIN'i siler ve hesaba zaten bağlı bir bilgisayardan bir sonraki girişinde yenilerini seçer. Daha fazlası [hesaplar sayfasında](/core/accounts#staff-tools).

## Bir ekip komutu iznim olmadığını söylüyor

`/id` yaz ve Spell-Box kimliğinin `permissions.owners` içindekiyle eşleştiğini ya da sana verilen rolün komutun istediği izni gerçekten içerdiğini kontrol et. [İzinler başvurusu](/reference/permissions) hangi komutun neye ihtiyaç duyduğunu listeler.

## Bir komut "Pick a character first" diyor

Çoğu komut oyunda bir karakter ister. Karakter ekranında çalışanlar [komutlar sayfasında](/reference/commands) işaretlidir.

## Hâlâ takıldın mı?

En son hatalar için konsola `sberrors` yaz. Sonra `core.json`'da `"logLevel": "debug"` ayarla, yeniden başlat ve sorun olurken `sb-core`'un ne yazdırdığını oku. Ardından o log, ArcaneMP sürümün ve ne yaptığınla bir issue aç ya da [Spell-Box Discord](https://discord.gg/tkCjNeGZY6) sunucusuna getir.
