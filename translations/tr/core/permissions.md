---
source: 177fbc0c41
---

# İzinler

Kimin neyi yapmasına izin var. Bunlar roller; roller izin listeleridir ve roller hesaplara verilir.

## Nasıl bir araya gelir

```
an account (SB-7KQ2MX)  ──holds──▶  roles (professor)  ──grant──▶  permissions (school.teach)
```

İzinler bir karaktere değil, **hesaba** aittir. Bir profesör hangi karakterde olursa olsun profesördür ve ekip komutları karakter ekranından da çalışır.

## İzinler sadece adlardır

Bir izin, `school.teach` ya da `admin.money` gibi noktalı bir addır. Bir komut hangisine ihtiyaç duyduğunu söyler ve işin hepsi bu.

Roller verdikleri izinleri listeler, iki joker karakterle:

| Kalıp | Eşleşir |
| --- | --- |
| `school.teach` | Tam olarak o. |
| `school.*` | `school.` ile başlayan her şey. |
| `*` | Her şey. |

## Hazır gelen roller

`core.json` içinde:

```json
"permissions": {
  "roles": {
    "owner": ["*"],
    "admin": ["admin.*", "school.*"],
    "headmaster": ["school.*"],
    "professor": ["school.teach", "school.points", "school.exam"],
    "prefect": ["school.points"],
    "moderator": ["admin.panel", "admin.players", "admin.kick", "admin.warn", "admin.dm", "admin.spectate", "admin.teleport", "admin.freeze", "admin.heal", "admin.reports", "admin.notes", "admin.history", "admin.noclip", "admin.ids"]
  },
  "owners": []
}
```

İstediğin gibi değiştir ya da kendininkileri ekle. Yalnızca ceza verebilen bir kütüphaneci, bir Quidditch hakemi, admin'in yetkilerinin yarısına sahip bir "deneme moderatörü" rolü:

```json
"groundskeeper": ["school.points", "creatures.feed"]
```

Yerleşik modüllerin kontrol ettiği her izin [izinler başvurusunda](/reference/permissions) listeleniyor.

## Rol dağıtmak

Sunucu konsolundan (bunun için `sb-admin`'in çalışıyor olması gerekir):

```
sbadmin role add <who> professor
sbadmin role remove <who> professor
```

`<who>` bir Spell-Box kimliği, bir hesap adı ya da çevrimiçi birinin oturum numarasıdır. Roller veritabanında saklanır, yani kalıcıdır.

### Sahipler

`permissions.owners` içindeki her şey, veritabanı ne derse desin her zaman `owner` rolüne sahiptir. Kendini bir gün dışarıda bırakırsan geri dönüş yolun bu:

```json
"owners": ["SB-7KQ2MX"]
```

## Ekip rolleri ve okul rolleri farklı şeylerdir

Bu insanların kafasını karıştırıyor, o yüzden net olmakta fayda var.

- Bir **rol** (bu sayfa) bir hesaba aittir ve komutların kilidini açar. `professor` bir roldür.
- Bir **okul rolü** bir *öğrenci karakterine* aittir ve onun okul sicilinde durur. `prefect`, `head_student` ve `quidditch_captain` okul rolleridir ve `/schoolrole` ile verilir.

Bir sınıf başkanı, birkaç puan almasına izin verilen bir öğrencidir. Bu bir okul rolüdür ve [`sb-school` sayfasında](/modules/sb-school#prefects) anlatılıyor.

## Kendi kodunda

Bir komutu bir izin adı vererek koru. Spell-Box bunu handler'ın daha çalışmadan kontrol eder:

```ts
sb.commands.register('feedhippogriff', { help: '/feedhippogriff', permission: 'creatures.feed' }, (player, args, source) => {
  // only accounts with creatures.feed get here
});
```

Başka her yerde elle kontrol et:

```ts
if (!sb.permissions.has(source, 'creatures.feed')) return;
```

Rolleri koddan ver ya da geri al:

```ts
await sb.permissions.grant('SB-7KQ2MX', 'professor', 'the headmaster');  // false if the role doesn't exist
await sb.permissions.revoke('SB-7KQ2MX', 'professor');
```

::: tip Kendi izin adlarını uydur
İzinleri hiçbir yere kaydetmezsin. Ön ek olarak resource'unun adını taşıyan bir ad seç (`creatures.feed`), kodunda kontrol et ve sunucu sahiplerine onu hangi rollere eklemeleri gerektiğini söyle. `*` sahibi olan herkeste zaten var.
:::

Küçük bir şey: `permission` içeren komutlar oyunda bir karakter gerektirmez, yani handler'da `player` `undefined` olabilir. Kimin sorduğunu bulmak için `source` argümanını kullan.
