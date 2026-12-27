---
source: 5e14fec721
---

# sb-login

<div class="api-meta"><span class="tag client">İstemci</span></div>

Şato kapısı. Oyuncu Spell-Box hesabına girene kadar oyunun üzerinde duran tam ekran bir giriş sayfası; sonra işi karakter seçimine devreder. Bilerek tamamen opaktır: içeri girene kadar dünya yok, HUD yok, isim etiketleri yok, sesli sohbet yok.

<figure>
  <img src="/img/login-welcome.jpg" alt="Spell-Box karşılama ekranı" loading="lazy">
  <figcaption>Yeni bir oyuncunun gördüğü ilk şey.</figcaption>
</figure>

## Oyuncular ne görür

- **İlk ziyaret:** "Kabul Defteri". Bir hesap adı ve şifre seç, sonra bir PIN (iki kez yazılır).
- **Aynı bilgisayardan dönüş.** Adın ve PIN tuş takımı görünür. Fareyle veya sayı tuşlarıyla girebilir, PIN’i yapıştırabilirsin.
- **Yeni bir bilgisayarda:** ad ve şifreyle giriş. O bilgisayar hatırlanır.
- **PIN'i unuttun mu:** şifre, sonra yeni bir PIN.
- **Ekip hesabını sıfırladıysa ya da girişi yeni açtıysan:** hesaplarını ve karakterlerini korurlar, sadece bir şifre ve PIN seçerler.
- **Dil:** bir dil seçici (küçük dünya simgesi) tüm ekranı (ve Spell-Box'ın geri kalanını) başka bir dile çevirir. Seçimleri hesaba kaydedilir. Bkz. [Diller](/core/languages).

Yanlış girişte kart titrer ve hesap kilitlenmeden önce kaç deneme kaldığını gösterir. Hatalar ilgili kutunun altında görünür (geçersiz ad, kısa parola, uyuşmayan parolalar). Onay kutusu Caps Lock açıksa uyarır. PIN adımında sb-core adı reddederse tüm bilgiler korunarak ilk adıma dönersin.

PIN için sayıları, Backspace ve Delete tuşlarını kullan (Delete tümünü temizler). Enter gönderir, Tab kutular ve bağlantılar arasında geçer, Escape bir adım geri gider. Birkaç hatadan sonra kısa bir geri sayım normal oyuncuların sunucunun yavaşlama uyarısına takılmasını önler. Alt köşede oturum numaran ve Spell-Box kimliğin bulunur. Ayrıca *Sunucudan ayrıl* bağlantısı var.

Sayfanın boyutu eskisinin yarısından küçük ve artık arma görsellerini içermiyor. Bu sayede oyun yüklenirken giriş hızla açılıyor.

<figure>
  <img src="/img/login-register.jpg" alt="Kabul Defteri" loading="lazy">
  <figcaption>Kabul Defteri.</figcaption>
</figure>

## Config

Bu modülde config yok. Kurallar (PIN uzunluğu, kilitler, yeni oyuncuların kayıt olup olamayacağı) `sb-core`'un [`core.json` dosyasında `accounts` altında](/reference/config#accounts) durur, her şeyi kapatan anahtar da öyle.

`accounts.login` kapalıyken oyuncular girerken kapıyı bir an görür ve sonra doğrudan içeri geçer.

Hesapların nasıl çalıştığı ve nasıl güvende tutulduğu [hesaplar sayfasında](/core/accounts).

## Üzerine inşa etmek

`sb-login` yalnızca sayfadır. Tüm kontroller `sb-core`'da yapılır, yani güvenlik açısından önemli hiçbir şeye dokunmadan bu resource'u kendi görünüşünle değiştirebilirsin.

`sb-core`, istemciye `login` push'lar:

```ts
{
  screen: 'welcome' | 'pin' | 'setup' | 'done',
  username, spellboxId, sessionId,
  pin: { min, max }, passwordMin, allowRegistration,
}
```

Sayfan sunucuya `spellbox:auth` göndererek cevap verir:

```ts
{ id, action: 'register' | 'signin' | 'pin' | 'forgot' | 'setup', username?, password?, pin? }
```

`sb-core` de `spellbox:authr` üzerinden yanıtlar:

```ts
{ id, ok, error?, field?, retryAfter? }
```

`error` oyuncuya hazır mesajı içerir, `field` kutuyu belirtir. İsteğe bağlı `retryAfter` sonraki denemeye kadar kaç saniye geri sayılacağını bildirir.

Sayfa, kendi istemci betiğine gönderdiği her `auth` isteğini `rid` ile numaralandırabilir. Karşılık gelen `authResult` aynı `rid` değerini döndürür, böylece geç gelen yanıtlar karışmaz. Betik aynı anda tek istek gönderir. Beklerken gelen ikinci isteğe boş hata döner.

::: tip Oyunu başlatmadan bir ekrana bak
`dist/ui/index.html?screen=pin` dosyasını normal bir tarayıcıda aç. Ekranlar şunlar: `welcome`, `register`, `signin`, `pin`, `forgot`, `setup`, `choosepin` ve `opening`.
:::

Kendininkini yazarsan, görünümünü [`createManagedView`](/build/client-and-ui) ile bir `'gate'` yap ki bir karakter yüklendiği anda girdiyi kaybetsin.
