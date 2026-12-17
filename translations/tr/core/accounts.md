---
source: 8f4b31fad1
---

# Hesaplar ve Spell-Box kimlikleri

Spell-Box'ta üç tür kimlik var ve bunları iyi oturtmakta fayda var, çünkü yanlış olanı kullanmak klasik hatadır.

| Kimlik | Örnek | Neye ait | Ne kadar sürer |
| --- | --- | --- | --- |
| **Spell-Box kimliği** | `SB-7KQ2MX` | Oyuncunun hesabı | Sonsuza dek |
| **Oturum numarası** | `3` | Şu an çevrimiçi olan bir oyuncu | Ayrılana kadar |
| **Vatandaş kimliği** | `AB12CD34` | Tek bir karakter | Sonsuza dek |

Bir hesabın birkaç karakteri olur. Bağlı bir oyuncunun tek bir oturum numarası olur. Bu kadar basit.

## Spell-Box kimliği

Her oyuncunun `SB-7KQ2MX` gibi kalıcı bir kimliği olan bir Spell-Box hesabı vardır. Karakterler, roller ve diğer her şey bu kimliğe bağlıdır.

Ekip çevrimiçi olmayan bir oyuncudan bahsederken bunu kullanır. Senin resource'ların da karakterlerden birine değil, *kişiye* ait olan her şey için bunu kullanmalı:

```ts
const account = sb.accounts.get(source);
account?.spellboxId;   // "SB-7KQ2MX"
account?.username;     // "nimbus2000", when the login screen is on
account?.sessionId;    // 3
account?.signedIn;     // true once they're past the login screen

player.data.accountId; // the same Spell-Box id, straight off a character
```

## Oturum numaraları

Çevrimiçi olan herkes ayrıca kısa bir numara alır: ilk giren oyuncu 1, sonraki 2 ve böyle devam eder. Biri ayrıldığında numarası boşa çıkar ve yeniden kullanılır.

Ekibin komutlara yazdığı numara budur, çünkü kimse bir sahnenin ortasında `SB-7KQ2MX` yazmak istemez:

```
/givemoney 3 purse 5g
/points 12 +5 lovely wand work
```

Her oyuncu kendininkini `/id` ile görebilir. Oyuncu alan komutlar ya oturum numarasını ya da Spell-Box kimliğini kabul eder. Kendi kodunda bu aramayı `sb.findPlayer(...)` senin yerine yapar (vatandaş kimliğini de kabul eder):

```ts
const target = sb.findPlayer(args[0]);     // "3", "SB-7KQ2MX" or a citizen id -> their character
if (!target) return say('Nobody in play matches that.');
```

Karakter yerine bağlantıya ihtiyacın varsa (örneğin hâlâ giriş ekranında olan biri), `sb.accounts.resolve(...)` sana onun `source` değerini verir.

::: warning Oturum numarasını asla saklama
On dakika sonra başka biri demektir. Bir karakter için vatandaş kimliğini, bir hesap için Spell-Box kimliğini sakla.
:::

## Giriş ekranı

ArcaneMP, bir oyuncunun hangi anahtar dosyasıyla girdiğini zaten kanıtlar ve bu ağ üzerinden taklit edilemez. Ama yine de bilgisayarında duran bir dosyadır. Kopyalayan sen olur. Kaybeden karakterlerini kaybeder.

Bu yüzden `accounts.login` açıkken (varsayılan olarak açık), oyuncular karakter seçiminden önce tam ekran bir girişten geçer. O ekran [`sb-login`](/modules/sb-login) modülüdür.

- **İlk ziyaret:** bir hesap adı, bir şifre ve bir PIN seç.
- **Sonraki her ziyaret:** sadece PIN. Sunucu bilgisayarı zaten tanır.
- **Yeni bir bilgisayar ya da kayıp bir anahtar dosyası:** ad ve şifreyle giriş yap, o bilgisayar bundan sonra hatırlanır.
- **PIN'i unuttun mu:** şifre yenisini belirler.

<figure>
  <img src="/img/login-pin.jpg" alt="PIN ekranı" loading="lazy">
  <figcaption>Sunucunun tanıdığı bir bilgisayardan dönüş: sadece PIN.</figcaption>
</figure>

### Nasıl güvende tutulur

- Şifreler ve PIN'ler asla düz metin olarak değil, tuzlanmış scrypt hash'leri olarak saklanır. Veritabanına erişimi olan hiç kimse, sen dahil, onları okuyamaz.
- Yanlış denemeler hesabı `lockMinutes` süresince kilitler. Ondan sonraki her kilit, başarılı bir giriş olana kadar bir güne kadar ikiye katlanır.
- Bir sürü farklı adı deneyen tek bir bilgisayar da kilitlenir.
- Israr eden herkes sunucudan atılır.
- `1234` ve `0000` gibi kolay PIN'ler reddedilir.
- Aynı anda hesap başına tek bağlantı.
- Giriş yapana kadar oyuncu oyundan hiçbir şey görmez: dünya yok, HUD yok, isim etiketleri yok, ses yok.

Tüm sayılar (PIN uzunluğu, deneme sayısı, kilit süresi) [`core.json` içinde `accounts` altında](/reference/config#accounts).

### Kapatmak

`accounts.login` değerini `false` yap, oyuncular doğrudan karakter seçimine gider. Yine de ArcaneMP hesaplarına bağlı bir Spell-Box kimliği alırlar, yani başka hiçbir şey değişmez.

Hiçbir şey kaybetmeden sonradan açabilirsin. Mevcut oyuncular bir sonraki girişlerinde sadece bir ad, şifre ve PIN seçer.

## Ekip araçları

Sunucu konsolundan ya da `admin.accounts` izniyle oyunda `/sbaccount ...` olarak:

| Komut | Ne yapar |
| --- | --- |
| `sbaccount info <who>` | Çevrimiçi mi değil mi, kilitli mi değil mi ve kaç bilgisayar bağlı. |
| `sbaccount unlock <who>` | Bir kilidi kaldırır. |
| `sbaccount reset <who>` | Şifreyi ve PIN'i siler. Hesaba zaten bağlı bir bilgisayardan bir sonraki girişlerinde yenilerini seçerler. |
| `sbaccount unlink <who>` | Hesaba bağlı tüm bilgisayarları unutur; başka biri anahtar dosyasını ele geçirdiğinde işe yarar. Bir sonraki sefer ad ve şifreyle giriş yaparlar. |

`<who>` bir Spell-Box kimliği, bir hesap adı, bir ArcaneMP hesap kimliği ya da bir oturum numarası olabilir.

## Kendi kodunda

```ts
// Everyone signed in, with or without a character yet
for (const source of sb.getConnected()) { /* ... */ }

// Find an account from whatever staff typed, online or not
const id = await sb.accounts.find('nimbus2000');   // -> "SB-7KQ2MX" or undefined

// React to people arriving and leaving
sb.on('account:connected', (source, accountId) => { /* signed in, no character yet */ });
sb.on('account:disconnected', (source, accountId) => { /* gone */ });

// Is the login screen on for this server?
sb.accounts.loginEnabled;
```

Tam liste [sunucu API sayfasında](/api/server#accounts).
