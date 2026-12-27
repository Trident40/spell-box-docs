---
source: a242a9b1f7
---

# Güncelleme

Spell-Box'ı güncellemek çoğunlukla "derlenmiş dosyaları değiştir ve yeniden başlat" demektir.

## Kısa hali

Yeni sürümler [GitHub Releases](https://github.com/Trident40/spell-box/releases) sayfasına çıkar ve [Spell-Box Discord](https://discord.gg/tkCjNeGZY6) sunucusunda duyurulur.

1. Sunucuyu durdur.
2. Veritabanının yedeğini al. (Bunu zaten yapıyor olmalısın. `mysqldump spellbox > backup.sql` saniyeler sürer.)
3. Her `sb-*` klasöründe `dist/` klasörünü ve `package.json` dosyasını yeni sürümün `resources` klasöründekilerle değiştir. Her seferinde her klasörde ikisini de değiştir, çünkü `package.json` kaynağın betiklerini ve sayfalarını da sunucuya bildirir.
4. **`config/` klasörlerini koru.** Üzerlerine kopyalama.
5. Sunucuyu başlat.

## Sürümler

Spell-Box'ın tek bir sürüm numarası var ve bir sürümdeki her `sb-*` resource'u bunu kendi `package.json`'unda taşır. `sb-core` başladığında yazdırdığı ilk şey bu sürümdür:

```
[sb-core] Spell-Box 0.2.28 starting on ArcaneMP 1.18.2
```

`sb-core`'un yanındaki herhangi bir `sb-*` klasörü farklı sürümdeyse, hemen ardından bunu söyler:

```
[sb-core] these resources aren't Spell-Box 0.2.28: sb-school (0.2.27). Update every sb-* folder from the same release (dist/ and package.json) so they match.
```

Bu bir uyarı, hata değil, ve sunucu çalışmaya devam eder. Neredeyse her zaman güncelleme sırasında bir klasörün atlandığı anlamına gelir. O resource'un `dist/` ve `package.json` dosyalarını sürümden kopyala ve yeniden başlat.

## Config'ime ne olur?

Hiçbir şey. Spell-Box bir config dosyası var olduktan sonra onun üzerine asla yazmaz, yani ayarların her güncellemeden sağ çıkar.

Yeni ayarlar, henüz dosyanda olmasalar bile varsayılanlarını otomatik olarak alır. Birini değiştirmek istersen dosyana elle ekle. [Config başvurusu](/reference/config) her zaman her alanı listeler.

## Veritabanıma ne olur?

`sb-core` ve modüller başlarken kendi migration'larını çalıştırır. Her migration tam olarak bir kez çalışır ve veritabanında kaydı tutulur, yani yeni bir sürüm sadece eksik olanı uygular ve devam eder. Sıfırlama yok, elle çalıştıracağın bir şey yok.

## Sadece resource'u değil, sunucuyu yeniden başlat

Güncellemeden sonra tüm sunucuyu yeniden başlat ve oyuncular yeniden bağlansın. İnsanlar bağlıyken tek tek resource'ları yeniden başlatmak, istemcilerinin eski betikleri çalıştırmaya devam etmesine yol açabilir.

## Bir modüle sayfa eklendiğinde

Bazen yalnızca sunucuda çalışan bir modüle istemci betiği ve kendi sayfası eklenir. 0.2.35 sürümünde sb-gringotts ve sb-jobs böyle oldu. Ek işlem gerekmez. Yeni dosyalar `dist/` içinde ve yeni `package.json` dosyasında listeleniyor. Yalnızca `dist/` klasörünü kopyalayıp eski `package.json` dosyasını tutarsan sunucu sayfayı yüklemez. `/gringotts` veya `/job` kullandığında ekranda hiçbir şey görünmez, uyarı da çıkmaz.

Bu sayfalar için `sb-ui` gerekli, çalışır durumda bırak.

## Bir sürümdeki yeni resource'lar

Bir sürüm yeni bir `sb-*` klasörü eklerse, klasörün tamamını kopyala. Temiz kurulumdaki gibi, ilk çalıştığında kendi `config/` klasörünü yazar.
