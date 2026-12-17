---
source: d53a0e2bbe
---

# Diller

Spell-Box kutudan çıktığı haliyle 12 dil konuşur:

| Kod | Dil | | Kod | Dil |
| --- | --- | --- | --- | --- |
| `en` | English | | `hu` | Magyar |
| `de` | Deutsch | | `pl` | Polski |
| `nl` | Nederlands | | `pt` | Português (Brasil) |
| `es` | Español | | `th` | ภาษาไทย |
| `fr` | Français | | `tr` | Türkçe |
| `it` | Italiano | | `no` | Norsk (bokmål) |

Her oyuncu Spell-Box'ı kendi dilinde görür: sohbet satırları, menüler, giriş ekranı, çanta, HUD, üçüncü göz, hepsi. Yan yana duran iki kişi farklı dillerde okuyor olabilir ve bu tamamen normal.

::: tip Çeviriler topluluk taslaklarıdır
Kaynak İngilizce. Diğer on bir dil, ana dili konuşanların [Discord](https://discord.gg/tkCjNeGZY6) üzerinde cilaladığı ilk taslaklar. Kendi dilinde tuhaf okunan bir şey varsa bize orada söyle ya da kendin düzelt (bkz. [Çeviriye yardım](#helping-translate)).
:::

## Bir oyuncunun dili nasıl seçilir

Bu sırayla:

1. **Kendi seçtiği.** Giriş ekranında bir dil düğmesi, oyunda da `/language` var. Seçimi Spell-Box hesabına kaydedilir, yani hangi bilgisayara geçerse geçsin onunla gelir.
2. **Sisteminin kullandığı.** Yepyeni bir oyuncu, sunucu sunuyorsa kendi sistem dilini alır (`language.detect`).
3. **Sunucunun varsayılanı** (`language.default`).

Bir oyuncu dil değiştirdiğinde karakteriyle ilgili hiçbir şey değişmez. Değişen yalnızca gördüğüdür.

## Kurulum

Hepsi `core.json` içinde `language` altında:

```json
"language": {
  "default": "en",
  "available": ["en", "de", "nl", "es", "fr", "it", "hu", "pl", "pt", "th", "tr", "no"],
  "detect": true,
  "choose": true
}
```

| Ayar | Varsayılan | Ne yapar |
| --- | --- | --- |
| `language.default` | `"en"` | Sunucunun dili. Herkes kendi dilini seçene kadar bunu görür; konsolda üretilen metinler de bunu kullanır. |
| `language.available` | on ikisi de | Oyuncuların seçebileceği diller. Topluluğunun gerçekten kullandıklarına indir. Boş bir liste, Spell-Box'ın getirdiği her dil demektir. |
| `language.detect` | `true` | Yeni oyuncuları, listede varsa kendi sistemlerinin diliyle başlatır. |
| `language.choose` | `true` | Oyuncuların seçmesine izin verir (giriş ekranındaki seçici ve `/language`). Kapatırsan herkes `language.default`'u görür. |

Örneğin sadece Almanca bir sunucu:

```json
"language": { "default": "de", "available": ["de"], "choose": false }
```

## Herhangi bir satırı değiştirmek

Bir resource'un ifadelerini değiştirmek için onu asla düzenlemek zorunda değilsin. `sb-core/config/locales/` içinde dilin adını taşıyan bir dosya oluştur ve içine yalnızca farklı olmasını istediğin satırları koy:

```
sb-core/config/locales/en.json
```

```json
{
  "jobs.payday": "Payday! {amount} just landed in your vault. Don't spend it all at Honeydukes.",
  "school.bell.curfew": "Curfew! Back to {place} before Filch finds you."
}
```

Senin satırların hazır gelenlere üstün gelir ve güncellemelerden sağ çıkar. Orijinal satırdaki `{placeholders}`'ı koru, çünkü onlar gerçek değerlerle doldurulur. Anahtarlar her resource'un `locales/en.json` dosyasında (`sb-jobs/locales/en.json` ve diğerleri).

### Bizim getirmediğimiz bir dil

Aynı numara: her satırı Galce olan bir `config/locales/cy.json` ekle (başlangıç noktası olarak İngilizce dosyaları kopyala), `language.available` içine `"cy"` koy ve seçici adını gösterebilsin diye `"core.language.name": "Cymraeg"` satırını ekle.

### Config'inden gelen adlar

Eşyalar, meslekler, rütbeler, dersler ve yerler config dosyalarından gelir. Spell-Box'ın getirdikleri çevrilmiştir, **adlarını değiştirmediğin sürece**. Seherbaz Ofisi'nin adını "Kara Büyücü Avcıları" yaparsan her dil senin verdiğin adı tam yazdığın gibi gösterir. Adını değiştirdiğin bir şeyin de çevrilmesini istiyorsan, anahtarını `config/locales/<code>.json` dosyana ekle (örneğin `de.json` içinde `"core.job.auror": "Dunkelzauberer-Jäger"`).

## İngilizce kalanlar

Ekip ve konsol araçları (`sb-admin` ekip menüsü ve web paneli, konsol komutları, yalnızca ekibe açık sorgular) İngilizce kalır. Bunlar sunucu ekibi için ve desteği basit tutuyor. Bir oyuncunun okuduğu her şey çevrilir, bir ekip işleminin ona gönderdiği bildirimler de dahil.

Komut adları da her dilde aynı kalır (`/timetable` her yerde `/timetable`), böylece diğer sunuculardan gelen rehberler ve yardımlar yine işe yarar.

## Çeviriye yardım

Çevirmenler her resource'un `locales/` klasöründe, dil başına bir JSON dosyasıyla çalışır. Repoda kuralları (yer tutucular, çoğullar, lore terimleri) anlatan bir rehber, `TRANSLATING.md`, ve iki yardımcı komut var:

```sh
pnpm i18n check        # every language against English: missing, extra or broken lines
pnpm i18n todo de      # what's left to translate in one language
```

Kendi resource'ların için bkz. [API'de çeviriler](/api/i18n).
