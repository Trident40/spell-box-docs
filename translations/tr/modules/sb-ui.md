---
source: 124a6b6adf
---

# sb-ui

<div class="api-meta"><span class="tag client">İstemci</span><span class="tag">Sunucu</span></div>

Oynarken gördüğün her şey: HUD, bildirimler, yan menü, metin girişi ve ilerleme çubuğu. Spell-Box'ın gece mavisi ve altın görünümünde tek bir web görünümü. `sb-core` ona ne göstereceğini söyler, o da cevapları geri gönderir. Sunucu her oyuncuya kendi HUD ayarlarını gönderir ve yakınlarda konuşanların listesini filtreler.

<figure>
  <img src="/img/hud.jpg" alt="Bir öğrencideki Spell-Box HUD'u: konum, saat, isim kartı, kese, devam eden ders, can ve nefes" loading="lazy">
  <figcaption>Tılsım dersine giden üçüncü sınıf bir öğrenci.</figcaption>
</figure>

## HUD

**Sağ üst**

- **Yer ve zaman.** Mini harita Hogwarts Şatosu'nu ve katını, Hogsmeade'i veya Yaylaları gösterir. Oyun zamanını [`sb-school`](/modules/sb-school#the-school-day) yönetiyorsa yanında şato saatini görürsün. Güneş ve ay simgeleri şafakta ve alacakaranlıkta yer değiştirir.
- **İsim kartı.** Önce ad ve oturum numarası (komutlarda kullandığın numara) görünür. Altında tek bir sade satırda öğrencilerin binası ve sınıfı (“Ravenclaw · 3. Sınıf”), yetişkinlerin ise mesleği ve **Görevde** etiketi yer alır. Armayı geri mi istiyorsun? [`house.style`](#the-house-line) ayarıyla satırın yanına küçük bir arma ekleyebilirsin.
- **Kese.** Galleon, Sickle ve Knut. Para gelince sayaç artar ve fark “+ 3S” gibi yukarı süzülür. Harcamada sayaç azalır ve fark kırmızı görünür. Yetişkinler altta Gringotts kasalarını görür.
- **Takip.** Diğer kaynaklar geri sayımlı satırlar gösterir. `sb-school` dersi, öğle yemeğini, serbest zamanı ve sokağa çıkma yasağını gösterir. Satırlar kayarak girip çıkar. Kendin eklemek için [aşağıya](#putting-things-on-the-tracker) bak.

**Alt orta**, oyunun mini haritasından uzakta

- **Büyülerin.** Yuvalara yerleştirdiğin dört büyü, can çubuğunun üzerinde küçük bir sıra halinde görünür. Yanında büyü setinin numarası (I ile IV arası) yer alır. Bir büyü bekleme süresindeyken simgesi soluklaşır ve altındaki ince çizgi yeniden dolar. Bu sıra, oyunun [varsayılan olarak gizlenen](#the-game-s-own-hud) baklava biçimli büyü göstergesinin yerini alır.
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

## Sesli sohbet

Konuştuğunda karakterinin isim kartının altında altın renkli bir ses dalgası belirir. Oyun sesinin menzilini bildiriyorsa Fısıltı, Normal ses veya Bağırma etiketini de görürsün. Alttaki listede en yakından başlayarak çevrende konuşan en fazla dört kişi görünür. Listede yalnızca seninle aynı bölgede ve aynı sanal dünyada olan, menzil içinde kalan ve sesini duyabildiğin karakterler yer alır. Susturduğun kişiler listede görünmez.

Eski bir `config/hud.json` dosyası kullansan bile her iki ayar da varsayılan olarak açıktır. İsimleri gizlemek için `voice.nearby` değerini `false` yap. Göstergenin tamamını gizlemek için `voice.show` değerini `false` yap. Bu ayarlar yalnızca HUD'u etkiler.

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
  "house": { "style": "text" },
  "spells": "auto",
  "voice": { "show": true, "nearby": true },
  "hideGameHud": { "health": true, "spells": true, "groups": [], "useGameSettings": false },
  "fadeWhenIdle": 12
}
```

Bilmeye değer birkaç tanesi:

- Sunucunun adı `brand.text`'e yazılır.
- `stamina.enabled: false` nefes göstergesini kaldırır ve koşmayı oyuna geri verir.
- Oyuncuların mini haritayı kapatıyorsa, `vitals: "bottom-left"` göstergeleri köşeye taşır.
- `house.style` öğrencinin binasının nasıl görüneceğini belirler. Seçenekler `"text"`, `"crest"` ve `"off"`. Ayrıntılar için [bina satırına](#the-house-line) bak.
- `crests`, `house.style: "crest"` ayarında bina armalarının nereden yükleneceğini belirler. Yolda `{house}` bulunmalı. Varsayılan olarak sb-ui ile gelen `dist/ui/crests/` klasöründeki dört arma kullanılır. Karakter seçiminde ve oluştururken de aynı görseller görünür. Dosyaların yerine kendininkileri koyabilir veya bir web adresi verebilirsin. Görsel yüklenemezse bir kalkan çizimi görünür.
- `hideGameHud` oyunun kendi can çubuğunu ve baklava biçimli büyü göstergesini gizler çünkü bunların yerini bizimkiler alır. Ayrıntılar için [oyunun kendi HUD'una](#the-game-s-own-hud) bak.
- `spells` bizim büyü sıramızı denetler. `"auto"` seçeneğinde oyunun kendi büyü göstergesi gizliyken sıra görünür. `true` ile her zaman görünür, `false` ile her zaman gizlenir.
- `fadeWhenIdle` kartla göstergelerin kaç saniye sonra soluklaşacağını belirler (0-600). `0` ile hep tam parlaklıkta kalırlar.

### Bina satırı

Deneme yapan oyuncular isim kartındaki büyük armayı fazla gösterişli buldu. Artık bina, adın altında tek satırda görünüyor.

| `house.style` | Öğrencinin gördüğü |
| --- | --- |
| `"text"` (varsayılan) | `Ravenclaw · Year 3` ve kartın kenarı boyunca bina renginde ince bir şerit. |
| `"crest"` | Aynı satır ve yanında küçük bir arma. |
| `"off"` | Yalnızca `Year 3` görünür, bina bilgisi yer almaz. |

Seçme Töreni öncesinde `Year 1 · awaiting the Sorting` yazar. Yetişkinler okuldan ayrılmıştır. Hangi stili seçersen seç, bu satırda meslekleri (veya “İş arıyor”) görünür, binaları görünmez.

<figure>
  <img src="/img/hud-house.png" alt="İsim kartında binanın yazıyla ve yanında küçük bir armayla gösterimi" loading="lazy">
  <figcaption>Solda “text”, sağda “crest”.</figcaption>
</figure>

### Oyunun kendi HUD'u

Bizim göstergelerimiz ve büyü sıramız oyunun can çubuğunun ve baklava biçimli büyü göstergesinin yerini aldığı için bu ikisi varsayılan olarak gizlenir.

```json
"hideGameHud": { "health": true, "spells": true, "groups": [], "useGameSettings": false }
```

- `health` ve `spells` ayrı ayrı açılıp kapatılır. `spells` seçeneğini kapatırsan oyunun büyü göstergesi geri gelir. `"spells": "auto"` ayarında bizim sıra da gizlenir, böylece iki göstergeyi birden görmezsin.
- `groups` ile başka grupları da gizleyebilirsin. Adlarını oyundakiyle birebir aynı yaz.
- `useGameSettings` varsayılan olarak kapalı bir yedek yöntemdir. Ayrıntıları aşağıda bulabilirsin.

Oyun HUD'u adlandırılmış gruplar halinde çizer ve hangi grupların bulunduğunu kendisi belirler. sb-ui bu listeyi oyundan ister, adları can çubuğuna ve büyü göstergesine karşılık gelen grupları gizler. Adı düşmanın can çubuğunu, büyü dersini, araç çarkını veya mini haritayı çağrıştıran gruplara dokunmaz. sb-ui grupları geçici olarak gizler, oyuncunun HUD ayarlarını değiştirmez. Oyuncunun bağlantısı kesildiğinde oyun bu gizlemeyi kaldırır.

Karakter yüklenirken istemci konsolu hangi grupların bulunduğunu ve hangilerinin gizlendiğini gösterir.

```
[sb-ui] the game's HUD groups: Minimap, PlayerHealth, SpellLoadout, ... Hidden: PlayerHealth, SpellLoadout.
```

Listede can çubuğuna veya büyülere benzeyen bir ad yoksa aynı satırda bu da belirtilir. Listeden doğru adları seçip `groups` alanına ekle. Oyunda gerçekten bunlara ait bir grup yoksa `"useGameSettings": true` ayarı oyuncunun kendi HUD seçeneklerini kullanarak bu öğeleri kapatır ve karakter oyundan çıkınca eski ayarları geri getirir. Oyun seçenekleri değişmiş halde kaydedebileceğinden bu yöntem varsayılan olarak kapalıdır.

::: tip 0.2.36 veya daha eski bir sürümden güncelleme
`hud.json` dosyanda `"hideGameHud": []` yazar. Bu boş liste eski varsayılan değerdi. Artık yeni varsayılan ayarı uygular ve oyunun can çubuğuyla büyü göstergesini gizler. Listeye kendin grup adları eklediysen yine yalnızca o gruplar gizlenir. Oyunun HUD'unu olduğu gibi korumak için `"hideGameHud": { "health": false, "spells": false }` ayarını kullan.
:::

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
