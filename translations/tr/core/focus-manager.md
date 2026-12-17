---
source: 29f588f251
---

# Odak yöneticisi

Çekirdeğin, fare ve klavyenin hangi ekranda olacağına karar veren kısmı burası. Hiç kendi web görünümünü yapmayacaksan bu sayfayı atlayabilirsin. Yapacaksan önce bunu oku. Seni berbat bir öğleden sonradan kurtarır.

## Çözdüğü sorun

ArcaneMP her resource'un bir web görünümüne odaklanmasına izin verir; bu da o sayfaya imleci ve klavyeyi verir. Odağı almak kolay, geri vermeyi unutmak ise çok kolay. Tek bir kod yolunda kaçırılan tek bir "unfocus" ve oyuncu ekranda bir imleçle, kıpırdamayan bir karakterle şatonun ortasında durur.

On beş resource'un hepsi ekran açarken "herkes lütfen unfocus etmeyi unutmasın" bir plan değil. Bu yüzden Spell-Box'ta kimse hiçbir şeye kendisi odaklanmaz. Her ekran tek bir yöneticiye sorar ve yönetici girdiyi her zaman geri alır.

## Kurallar

**Aynı anda girdi tek bir görünümdedir.** İki ekran açıksa `zIndex` değeri yüksek olan girdiyi alır. O kapanınca diğeri girdiyi geri alır.

**Girdi her zaman oyuna geri döner.** Son ekran kapandığında her Spell-Box görünümünün odağı kaldırılır, sonra oyun kaçırmış olabilir diye sonraki birkaç saniye içinde birkaç kez daha.

**Oyundaki bir karakter, oyun öncesi bir ekrana üstün gelir.** Giriş ve karakter seçimi birer "kapı"dır. Bir karakter yüklendiği anda her kapı girdiyi kaybeder, kendini kapatmayı unutmuş olsa bile.

**Kapandıktan sonra hâlâ girdi alan bir sayfa yakalanır.** Sayfalar aldıkları tuş ve tıklamaları bildirir. Kapanmış bir sayfa hâlâ bunları alıyorsa odağı yeniden kaldırılır. Bu devam ederse görünüm atılır ve sıfırdan yeniden oluşturulur.

**Kontrol kilidi yok.** Spell-Box asla `Game.lockControls` çağırmaz. Odaktaki bir görünüm girdiye zaten sahiptir ve kilit, geride unutulabilecek bir şey daha demektir.

## Kapılar ve ekranlar

Girdi üzerindeki her talep iki türden biridir:

| Tür | Ne için | Özelliği |
| --- | --- | --- |
| `'gate'` | Yalnızca bir karakter oyuna girmeden önce var olan şeyler: bir giriş, bir karakter seçimi. | Bir karakter yüklendiğinde otomatik olarak geri alınır. |
| `'screen'` | Bir oyuncunun oynarken açtığı her şey: bir menü, çanta, senin dükkânın. | Sen geri verene kadar tutulur. |

## Kullanımı: `createManagedView`

Yöneticiyle doğrudan konuşmazsın. Görünümünü `Web.createView` yerine SDK'daki `createManagedView` ile yaparsın ve konuşmayı o senin yerine yürütür.

```ts
import { createManagedView, getSpellBoxClient } from '@spellbox/sdk';

const view = createManagedView(getSpellBoxClient(), {
  resource: 'honeydukes',
  name: 'shop',
  zIndex: 30,
  url: 'fw://resources/honeydukes/dist/ui/index.html',
  onRevoked: () => view.emit('close'),   // the manager took input back, so close your screen
});

view.on('buy', ({ item }) => { /* from the page, payload already parsed */ });
view.emit('stock', stock);               // to the page, held until the page says 'ready'

view.take('screen', 'sweet shop');       // the mouse and keyboard are yours
view.give();                             // ...and back to the game. Calling it twice is fine.
```

Bütün dans bu: açarken `take`, kapatırken `give`.

::: danger Yapmaman gereken iki şey
`Web.focusView`'ı kendin çağırma ve `Game.lockControls`'ı çağırma. İkisi de yöneticinin etrafından dolaşır ve imleçlerin takılıp kalmasının tam olarak sebebi onlardır.
:::

Sayfa tarafı dahil tam bir anlatım [İstemci betikleri ve web görünümleri](/build/client-and-ui) sayfasında.

## Sayfanın yapması gerekenler

İki küçük şey:

1. Yüklendiğinde bir kez `ready` gönder. O zamana kadar `emit` ettiğin her şey sıraya alınır.
2. `@spellbox/ui-kit`'teki `send` ve `on`'u kullan. Kit, yöneticinin güvendiği bildirimleri sessizce yapar: sayfa bir tuş ya da tıklama aldığında bunu söyler ve ekranın kapandığı söylendiğinde odaktaki metin kutusunu bırakır.

```ts
import { on, send } from '@spellbox/ui-kit';

on('stock', (stock) => render(stock));
send('ready');
```

## Bir imleç gerçekten takılırsa: `sbcheck`

Sunucu konsoluna `sbcheck` yaz (ya da oturum numarası 3 olan oyuncu için `sbcheck 3`). Oyuncunun oyununa sorar ve bulduğunu sade bir dille yazdırır:

```
Input: HELD. honeydukes/shop holds the mouse and keyboard (screen: sweet shop).
Movement keys last reached the game: 42s ago | Control lock: no | Chat open: no
  sb-ui/hud (view 1): closed, visible, last key/click never
  honeydukes/shop (view 4): HAS INPUT, visible, last key/click 3s ago
```

Bu sana girdinin hangi resource'ta olduğunu ve nedenini hemen söyler. Oyuncular aynı rapor için sohbete `/sbcheck` yazabilir; hata bildirimleri için çok kullanışlı.

Her şey yolundaysa bunu söyler:

```
Input: Spell-Box holds nothing. No screen is open, no page has the keyboard, no control lock.
```

Bir kontrol kilidi bildirirse, o kilit Spell-Box dışındaki bir resource'a aittir.

İstemciler kendilerini de gözetler. Bir karakter yüklendiğinde birkaç saniye sonra hâlâ girdiyi tutan bir şey varsa, istemci bunu sunucuya bildirir ve kimse sormadan konsolunda bir uyarı belirir.

## Düşük seviyeli API

Alışılmadık bir şey yazıyorsan ve `createManagedView` uymuyorsa, yöneticinin kendisi `getSpellBoxClient().focus` altında: `register`, `claim`, `release`, `stray`, `unregister` ve `report`. [Yönetilen görünümler ve odak](/api/views-and-focus#the-focus-manager) sayfasında belgelenmiş. On seferin dokuzunda istediğin şey yönetilen görünümdür.
