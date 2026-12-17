---
source: 8f4b31fad1
---

# Fiókok és Spell-Box azonosítók

A Spell-Boxban háromféle azonosító van, és megéri tisztán látni a különbséget, mert a rossz használata a klasszikus hiba.

| Azonosító | Így néz ki | Kié | Meddig él |
| --- | --- | --- | --- |
| **Spell-Box azonosító** | `SB-7KQ2MX` | A játékos fiókjáé | Örökké |
| **Munkamenet-szám** | `3` | Egy éppen online játékosé | Amíg ki nem lép |
| **Polgári azonosító** | `AB12CD34` | Egy karakteré | Örökké |

Egy fióknak több karaktere van. Egy csatlakozott játékosnak egy munkamenet-száma. Ennyi az egész.

## A Spell-Box azonosító

Minden játékosnak van egy Spell-Box fiókja egy állandó azonosítóval, például `SB-7KQ2MX`. A karakterek, a szerepek és minden más ehhez az azonosítóhoz kötődik.

A stáb ezzel hivatkozik egy olyan játékosra, aki épp nincs fent, és a saját erőforrásaidnak is ezt kell használniuk mindenre, ami a *személyhez* tartozik, nem pedig az egyik karakteréhez:

```ts
const account = sb.accounts.get(source);
account?.spellboxId;   // "SB-7KQ2MX"
account?.username;     // "nimbus2000", when the login screen is on
account?.sessionId;    // 3
account?.signedIn;     // true once they're past the login screen

player.data.accountId; // the same Spell-Box id, straight off a character
```

## Munkamenet-számok

Mindenki, aki online, kap egy rövid számot is: 1-et az első játékos, 2-t a következő, és így tovább. Ha valaki kilép, a száma felszabadul, és újra kiosztják.

Ezt a számot írja be a stáb a parancsokba, mert senki sem akar egy jelenet közepén `SB-7KQ2MX`-et gépelni:

```
/givemoney 3 purse 5g
/points 12 +5 lovely wand work
```

Bármelyik játékos megnézheti a sajátját a `/id` paranccsal. A játékost váró parancsok elfogadják a munkamenet-számot és a Spell-Box azonosítót is, a saját kódodban pedig a `sb.findPlayer(...)` elvégzi neked ezt a keresést (polgári azonosítót is elfogad):

```ts
const target = sb.findPlayer(args[0]);     // "3", "SB-7KQ2MX" or a citizen id -> their character
if (!target) return say('Nobody in play matches that.');
```

Ha nem a karakter kell, hanem a kapcsolat (mondjuk valaki még a belépőképernyőn van), a `sb.accounts.resolve(...)` visszaadja a `source` értékét.

::: warning Soha ne tárolj munkamenet-számot
Tíz perc múlva már valaki mást jelent. Karakterhez a polgári azonosítót tárold, fiókhoz a Spell-Box azonosítót.
:::

## A belépőképernyő

Az ArcaneMP már igazolja, melyik kulcsfájllal csatlakozott egy játékos, és ezt a hálózaton keresztül nem lehet meghamisítani. De ez attól még csak egy fájl a gépén. Ha valaki lemásolja, ő lesz te. Ha elveszted, a karaktereid is elvesznek.

Ezért ha az `accounts.login` be van kapcsolva (alapból be van), a játékosok a karakterválasztás előtt egy teljes képernyős belépésen mennek át. Ez a képernyő a [`sb-login`](/modules/sb-login) modul.

- **Első látogatás:** választasz egy fióknevet, egy jelszót és egy PIN-kódot.
- **Minden további látogatás:** csak a PIN-kód. A szerver már ismeri a gépet.
- **Új gép vagy elveszett kulcsfájl:** belépsz a neveddel és a jelszavaddal, és onnantól az a gép is meg van jegyezve.
- **Elfelejtett PIN-kód:** a jelszóval újat állítasz be.

<figure>
  <img src="/img/login-pin.jpg" alt="A PIN-képernyő" loading="lazy">
  <figcaption>Visszatérés egy olyan gépről, amit a szerver ismer: csak a PIN-kód kell.</figcaption>
</figure>

### Hogyan marad biztonságban

- A jelszavak és PIN-kódok sózott scrypt hashként tárolódnak, soha nem szövegként. Senki, akinek hozzáférése van az adatbázishoz, nem tudja kiolvasni őket, te sem.
- A hibás próbálkozások `lockMinutes` időre zárolják a fiókot. Minden további zárolás duplázódik, legfeljebb egy napig, amíg nem jön egy sikeres belépés.
- Az a gép is kizárást kap, amelyik sok különböző névvel próbálkozik.
- Aki nem hagyja abba, azt kirúgja a szerver.
- A könnyű PIN-kódokat, mint az `1234` vagy a `0000`, a rendszer elutasítja.
- Egy fiókkal egyszerre csak egy kapcsolat lehet.
- Amíg nem jelentkezett be, a játékos semmit nem lát a játékból: se világot, se HUD-ot, se névtáblákat, se hangot.

Minden szám (PIN-hossz, próbálkozások, zárolási idő) a [`core.json` `accounts` részében](/reference/config#accounts) található.

### Kikapcsolás

Állítsd az `accounts.login` értékét `false`-ra, és a játékosok egyenesen a karakterválasztásra kerülnek. Spell-Box azonosítót így is kapnak, az ArcaneMP-fiókjukhoz kötve, így semmi más nem változik.

Később bármikor visszakapcsolhatod, semmi sem vész el. A meglévő játékosok egyszerűen választanak egy nevet, jelszót és PIN-kódot, amikor legközelebb csatlakoznak.

## Stábeszközök

A szerverkonzolból, vagy a játékban `/sbaccount ...` formában az `admin.accounts` jogosultsággal:

| Parancs | Mit csinál |
| --- | --- |
| `sbaccount info <who>` | Online van-e, zárolva van-e, és hány gép van a fiókhoz kötve. |
| `sbaccount unlock <who>` | Feloldja a zárolást. |
| `sbaccount reset <who>` | Törli a jelszót és a PIN-kódot. Amikor legközelebb egy olyan gépről csatlakozik, ami már a fiókhoz van kötve, újakat választ. |
| `sbaccount unlink <who>` | Elfelejti a fiókhoz kötött összes gépet, arra az esetre, ha valaki más megszerezte a kulcsfájlját. Legközelebb a nevével és a jelszavával lép be. |

A `<who>` lehet Spell-Box azonosító, fióknév, ArcaneMP-fiókazonosító vagy munkamenet-szám.

## A saját kódodban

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

A teljes lista a [szerver API oldalán](/api/server#accounts) található.
