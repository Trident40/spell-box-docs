---
source: 0003582e1d
---

# sb-ui

<div class="api-meta"><span class="tag client">İstemci</span><span class="tag">Sunucu</span></div>

Oynarken gördüğün her şey: HUD, bildirimler, yan menü, metin girişi ve ilerleme çubuğu. Spell-Box'ın gece mavisi ve altın görünümünde tek bir web görünümü. `sb-core` ona ne göstereceğini söyler, o da cevapları geri gönderir. Sunucu tarafı sadece `config/hud.json` dosyasını okur ve her oyuncunun HUD'una iletir.

<figure>
  <img src="/img/hud.jpg" alt="Bir öğrencideki Spell-Box HUD'u: konum, saat, isim kartı, kese, devam eden ders, can ve nefes" loading="lazy">
  <figcaption>Tılsım dersine giden üçüncü sınıf bir öğrenci.</figcaption>
</figure>

## HUD

**Sağ üst**

- **Nerede ve ne zaman.** Hogwarts Şatosu (ve hangi kat), Hogsmeade ya da Yaylalar, oyunun mini haritasından okunur. Yanında, oyunun saatini [`sb-school`](/modules/sb-school#the-school-day) yönetiyorsa şato saati durur, gündüz güneşle, gece ayla.
- **İsim kartı.** Bina arması (Spell-Box'ın kendi arma çizimleri, [`crests`](#config) ile değiştirilebilir), ad, oturum numarası (insanların komutlara yazdığı numara), sonra bina ve sınıf, yetişkinlerde ise meslek ve bir **Görevde** etiketi.
- **Kese.** Galleon, Sickle ve Knut. Gelen para parıldar ve "+ 3S" olarak süzülüp gider; giden para da aynısını kırmızıyla yapar. Yetişkinlerin altında Gringotts kasaları da görünür.
- **Takipçi.** Diğer resource'ların ekranda geri sayımla tuttuğu satırlar. `sb-school` oraya devam eden dersi, sonra öğle yemeğini, serbest zamanı ve yat saatini koyar. Seninki de koyabilir, bkz. [aşağısı](#putting-things-on-the-tracker).

**Alt orta**, oyunun mini haritasından uzakta

- **Can**, doğrudan oyundan. Bir darbe, bir an sonra eriyen soluk bir iz bırakır, iyileşme parlar, ve dörtte bir ya da altına inince kalp atar ve ekranın kenarları kırmızı nabız gibi atar.
- **Nefes** (dayanıklılık). Spell-Box'ın kendisine ait: koşmak, zıplamak ve kaçınmak onu harcar, durduğunda geri gelir. Tamamen tükettiğinde **nefes nefese** kalırsın ve yaklaşık üçte biri geri gelene kadar koşamazsın. Doluyken kendini gizler.
- **Süpürge ve binek.** Uçarken süpürgenin hız göstergesi, binerken de Hipogrif'inin ya da Thestral'ının canı.
- Göstergelerin altında küçük bir Spell-Box işareti, ya da sunucunun adı.

<figure>
  <img src="/img/hud-adult.jpg" alt="Görevdeki bir Seherbazda HUD, süpürgeyle uçarken" loading="lazy">
  <figcaption>Devriyedeki bir Seherbaz, süpürgede.</figcaption>
</figure>

Yere düşmek ekranı karartır ve ayağa kalkana kadar **Ağır yaralı** gösterir. Oyunun duraklatma menüsü açıkken, karakter ekranı görünürken ve başka bir resource'un ekranı açıkken (çanta, bir dükkân: ekranı `createManagedView` ile alan her şey) HUD'un tamamı kaybolur, ve ekranın yüksekliğine göre ölçeklenir.

<figure>
  <img src="/img/hud-low.jpg" alt="Düşük can, nefes nefese, bir Thestral'a binerken" loading="lazy">
  <figcaption>Canı az ve nefesi tükenmiş, bir Thestral'ın üzerinde.</figcaption>
</figure>

## Config

`config/hud.json`, ilk başlatmada varsayılanlarla yazılır. Her ayar [config başvurusunda](/reference/config#hud-json).

```json
{
  "health": { "show": true, "numbers": true, "lowAt": 25 },
  "stamina": { "enabled": true, "max": 100, "sprintPerSecond": 12, "jumpCost": 6, "dodgeCost": 10, "regenPerSecond": 18, "regenDelay": 1.2, "windedBelow": 30 },
  "mounts": true,
  "location": true,
  "clock": true,
  "tracker": true,
  "session": true,
  "brand": { "show": true, "text": "" },
  "scale": 1,
  "vitals": "bottom-centre",
  "crests": "crests/{house}.webp",
  "hideGameHud": []
}
```

Bilmeye değer birkaç tanesi:

- Sunucunun adı `brand.text`'e yazılır.
- `stamina.enabled: false` nefes göstergesini kaldırır ve koşmayı oyuna geri verir.
- Oyuncuların mini haritayı kapatıyorsa, `vitals: "bottom-left"` göstergeleri köşeye taşır.
- `crests` bina armalarının nereden geldiğidir, içinde `{house}` olur. Varsayılan olarak sb-ui'ın `dist/ui/crests/` klasöründe gelen dört arma kullanılır (karakter seçimi ve oluşturma da aynı çizimleri kullanır). Kendi dosyalarını üzerlerine koy ya da bir adrese yönlendir. Bir resim yüklenmezse çizilmiş bir kalkan görünür.
- `hideGameHud` oynarken oyunun kendi HUD'unun parçalarını gizler. Bir karakter yüklendiğinde istemci konsolu oyunun bildiği adları listeler.

## Nasıl kullanılır

Çoğu zaman `sb-ui`'ı hiç çağırmazsın. Sunucudan oyuncuyu çağırırsın, onu çizen de `sb-ui`'dır:

```ts
player.notify('The owl post has arrived.', 'info');

const pick = await player.ui.menu('Honeydukes', [
  { label: 'Sugar Quill', description: '3 Sickles', value: 'sugar_quill' },
  { label: 'Chocolate Frog', description: '5 Sickles', value: 'chocolate_frog' },
], 'Sweets for every occasion');

const name = await player.ui.input('Name your owl', 'Name', 'Hedwig');
const done = await player.ui.progress('Wrapping it up...', 3000);
```

İstemci kodundan doğrudan export'unu kullan:

```ts
import { getSpellBoxUi } from '@spellbox/sdk';

getSpellBoxUi()?.notify('Sweets!', 'success');
```

Export'taki her şey [UI API sayfasında](/api/ui).

### Takipçiye bir şeyler koymak

```ts
player.ui.track('honeydukes:shift', {
  title: 'Shift at Honeydukes',
  detail: 'Restock the shelves',
  icon: 'briefcase',
  endsInMs: 20 * 60_000,
});

player.ui.track('honeydukes:shift', null); // take it off
```

Aynı anahtar, aynı satır: tekrar göndermek onu değiştirir. `startsInMs` ile önce başlangıca, sonra bitişe geri sayar ve bittikten kısa bir süre sonra kaybolur. Simge, Spell-Box'ın [glifleri](/build/glyphs) arasından herhangi biri olabilir, adıyla (`bell`, `book`, `goblet`, `hourglass`, `case`, `potion`...); bilmediği bir ad yıldız gösterir. Aynı anda en fazla dört satır görünür.

## Parçalar

| Parça | Ne için |
| --- | --- |
| HUD | Kim olduğun, kesen, canın, nefesin, nerede olduğun, saat ve neyin devam ettiği. Kendini günceller. |
| Bildirimler | Üç çeşit bildirim: `info`, `success` ve `error`. |
| Menü | Başlıklı bir liste. Oyuncu birini seçer ya da kapatır. |
| Giriş | Etiketli tek satırlık metin. |
| İlerleme çubuğu | Oyuncunun iptal edebileceği zamanlı bir çubuk. |

## Kendine göre yapmak

Görünüşünü değiştirebilir ya da tamamen atıp kendininkini yazabilirsin. Değiştirirsen, diğer her şey çalışmaya devam etsin diye `ui` export'unu (`notify`, `menu`, `input`, `progress`, `cancelProgress`, `track`) koru ve `sb-core`'un istemcisinden gelen şu mesajları dinle:

| Mesaj | Ne yapmalı |
| --- | --- |
| `notify` | Bir bildirim göster: `{ message, kind }`. |
| `ui` | Sunucu bir menü, giriş ya da ilerleme çubuğu bekliyor. `getSpellBoxClient().respond(id, value)` ile cevap ver. |
| `characters` | Karakter seçimi açık, HUD'unu gizle. |
| `hud:track` | Bir takipçi satırı: `{ key, title, detail?, icon?, startsInMs?, endsInMs? }`, ya da `{ key, off: true }`. |
| `hud:clock` | Oyunun saati: `{ minute, perSecond }`, gece yarısından sonraki dakikalar ve gerçek saniye başına oyun dakikası. |
| `sb-ui:hud` | sb-ui'ın kendi config'i ve oyuncunun oturum numarası. |

Oyuncunun verileri `getSpellBoxClient().onPlayerData(...)` üzerinden gelir.

```ts
const client = getSpellBoxClient();

client.on('notify', ({ message, kind }) => showToast(message, kind));
client.on('ui', async (request) => {
  // request is { id, kind: 'menu' | 'input' | 'progress', ...whatever that kind needs }
  const answer = await drawIt(request);
  client.respond(request.id, answer);
});
client.onPlayerData((data) => drawHud(data));
```

Girdinin düzgün yönetilmesi için görünümünü [`createManagedView`](/build/client-and-ui) ile yap.
