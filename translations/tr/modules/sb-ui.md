---
source: 10e220210e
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

- **Yer ve zaman.** Mini harita Hogwarts Şatosu'nu ve katını, Hogsmeade'i veya Yaylaları gösterir. Oyun zamanını [`sb-school`](/modules/sb-school#the-school-day) yönetiyorsa yanında şato saatini görürsün. Güneş ve ay simgeleri şafakta ve alacakaranlıkta yer değiştirir.
- **İsim kartı.** Bina arması (Spell-Box'ın kendi arma çizimleri, [`crests`](#config) ile değiştirilebilir), ad, oturum numarası (insanların komutlara yazdığı numara), sonra bina ve sınıf, yetişkinlerde ise meslek ve bir **Görevde** etiketi.
- **Kese.** Galleon, Sickle ve Knut. Para gelince sayaç artar ve fark “+ 3S” gibi yukarı süzülür. Harcamada sayaç azalır ve fark kırmızı görünür. Yetişkinler altta Gringotts kasalarını görür.
- **Takip.** Diğer kaynaklar geri sayımlı satırlar gösterir. `sb-school` dersi, öğle yemeğini, serbest zamanı ve sokağa çıkma yasağını gösterir. Satırlar kayarak girip çıkar. Kendin eklemek için [aşağıya](#putting-things-on-the-tracker) bak.

**Alt orta**, oyunun mini haritasından uzakta

- **Can**, doğrudan oyundan. Bir darbe, bir an sonra eriyen soluk bir iz bırakır, iyileşme parlar, ve dörtte bir ya da altına inince kalp atar ve ekranın kenarları kırmızı nabız gibi atar.
- **Nefes** (dayanıklılık). Spell-Box'ın kendisine ait: koşmak, zıplamak ve kaçınmak onu harcar, durduğunda geri gelir. Tamamen tükettiğinde **nefes nefese** kalırsın ve yaklaşık üçte biri geri gelene kadar koşamazsın. Doluyken kendini gizler.
- **Süpürge ve binek.** Uçarken süpürgenin hız göstergesi, binerken de Hipogrif'inin ya da Thestral'ının canı.
- Göstergelerin altında küçük bir Spell-Box işareti, ya da sunucunun adı.

<figure>
  <img src="/img/hud-adult.jpg" alt="Görevdeki bir Seherbazda HUD, süpürgeyle uçarken" loading="lazy">
  <figcaption>Devriyedeki bir Seherbaz, süpürgede.</figcaption>
</figure>

Yere düştüğünde ekran kararır ve kalkana kadar **Ağır yaralı** görünür. Kart soluklaşır, sadece can kalır. Nefes, süpürge ve binek göstergeleri gizlenir. Duraklatma menüsünde, karakter ekranında veya çanta ve dükkân gibi `createManagedView` kullanan ekranlarda HUD kaybolur. Yan menü isim kartını yana iter, metin kutusu HUD'u karartır. Ölçek ekran yüksekliğine, dar ekranlarda genişliğe de bağlıdır.

Yayaysan, canın ve nefesin tamsa ve kese ile takipte değişiklik yoksa göstergelerle kart `fadeWhenIdle` saniye sonra soluklaşır. Bir şey değişince hemen geri gelir.

İlerleme çubuğu göstergelerin üstündedir ve binerken onlarla birlikte yükselir. Aynı bildirim hâlâ görünürken tekrarlanırsa üzerinde sayaç belirir (×3).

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
  "hideGameHud": [],
  "fadeWhenIdle": 12
}
```

Bilmeye değer birkaç tanesi:

- Sunucunun adı `brand.text`'e yazılır.
- `stamina.enabled: false` nefes göstergesini kaldırır ve koşmayı oyuna geri verir.
- Oyuncuların mini haritayı kapatıyorsa, `vitals: "bottom-left"` göstergeleri köşeye taşır.
- `crests` bina armalarının nereden geldiğidir, içinde `{house}` olur. Varsayılan olarak sb-ui'ın `dist/ui/crests/` klasöründe gelen dört arma kullanılır (karakter seçimi ve oluşturma da aynı çizimleri kullanır). Kendi dosyalarını üzerlerine koy ya da bir adrese yönlendir. Bir resim yüklenmezse çizilmiş bir kalkan görünür.
- `hideGameHud` oynarken oyunun kendi HUD'unun parçalarını gizler. Bir karakter yüklendiğinde istemci konsolu oyunun bildiği adları listeler.
- `fadeWhenIdle` kartla göstergelerin kaç saniye sonra soluklaşacağını belirler (0-600). `0` ile hep tam parlaklıkta kalırlar.

### Yükü azaltma

HUD koşarken, nefes toplarken, binekte veya darbe aldıktan hemen sonra oyunu saniyede on kez okur. Diğer zamanlarda beş kez, duraklatmada daha da az okur. Nefes, okumalar arasında geçen gerçek zamana göre azalıp dolar ve kare hızından etkilenmez.

Sayfaya yalnızca değişiklikler gönderilir ve mevcut öğeler güncellenir. Animasyonlar sadece konumu ve saydamlığı değiştirir. Kartın arkasında bulanıklık yoktur. Sayfa yeniden oluşturulursa göstergeler, ayarlar ve takip hemen geri gelir.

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
| Bildirimler | Dört tür bulunur: `info`, `success`, `warning` (veya `warn`) ve `error`. Görünen bildirim tekrarlanırsa ×2, ×3 olarak sayılır. |
| Menü | Başlıklı liste. Fare, oklar, Home/End ve Enter ile seçim yap veya kapat. |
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
