---
source: 949093c7b4
---

# sb-login

<div class="api-meta"><span class="tag client">Kliens</span></div>

A kastélykapu. Egy teljes képernyős bejelentkezési oldal, ami a játék fölött marad, amíg a játékos be nem lép a Spell-Box fiókjába, aztán átadja a stafétát a karakterválasztásnak. Szándékosan teljesen átlátszatlan: se világ, se HUD, se névtáblák, se hangcsevegés, amíg be nem léptél.

<figure>
  <img src="/img/login-welcome.jpg" alt="A Spell-Box üdvözlőképernyője" loading="lazy">
  <figcaption>Az első dolog, amit egy új játékos lát.</figcaption>
</figure>

## Mit látnak a játékosok

- **Első látogatás:** „A Felvételi Könyv”. Választ egy fióknevet és egy jelszót, aztán egy PIN-kódot (kétszer beírva).
- **Visszatérés ugyanarról a gépről:** a neve és egy PIN-billentyűzet. Egérrel vagy számbillentyűkkel, mindkettő működik.
- **Új gépről:** belép a nevével és a jelszavával. Az a gép onnantól meg van jegyezve.
- **Elfelejtett PIN-kód:** jelszó, aztán egy új PIN-kód.
- **A stáb visszaállította a fiókját, vagy épp most kapcsoltad be a belépést:** megtartja a fiókját és a karaktereit, és csak egy jelszót és PIN-kódot választ.
- **Nyelv:** egy nyelvválasztó (a kis földgömb) az egész képernyőt (és a Spell-Box többi részét is) átváltja egy másik nyelvre. A választás a fiókra mentődik. Lásd: [Nyelvek](/core/languages).

Rossz válasznál a kártya megremeg, és kiírja, hány próbálkozás van még hátra, mielőtt a fiók zárolódik. A munkamenet-száma és a Spell-Box azonosítója az alsó sarokban látszik, és van egy *Kilépés a szerverről* link is.

<figure>
  <img src="/img/login-register.jpg" alt="A Felvételi Könyv" loading="lazy">
  <figcaption>A Felvételi Könyv.</figcaption>
</figure>

## Config

Ennek a modulnak nincs configja. A szabályok (PIN-hossz, zárolások, regisztrálhatnak-e egyáltalán új játékosok) a `sb-core` [`core.json` fájljának `accounts` részében](/reference/config#accounts) vannak, és ott van az a kapcsoló is, amivel az egészet kikapcsolhatod.

Ha az `accounts.login` ki van kapcsolva, a játékosok csatlakozáskor egy pillanatra látják a kaput, aztán egyenesen belépnek.

Hogy hogyan működnek a fiókok, és hogyan maradnak biztonságban, az a [fiókok oldalán](/core/accounts) olvasható.

## Építkezés rá

A `sb-login` csak az oldal. Minden ellenőrzés a `sb-core`-ban történik, így ezt az erőforrást lecserélheted a saját kinézetedre anélkül, hogy bármihez hozzányúlnál, ami a biztonság szempontjából számít.

A `sb-core` egy `login` pusht küld a kliensnek:

```ts
{
  screen: 'welcome' | 'pin' | 'setup' | 'done',
  username, spellboxId, sessionId,
  pin: { min, max }, passwordMin, allowRegistration,
}
```

Az oldalad úgy válaszol, hogy `spellbox:auth` üzenetet küld a szervernek:

```ts
{ id, action: 'register' | 'signin' | 'pin' | 'forgot' | 'setup', username?, password?, pin? }
```

A `sb-core` pedig a `spellbox:authr` csatornán válaszol:

```ts
{ id, ok, error?, field? }
```

Az `error` már a játékosnak van megírva, a `field` pedig megmondja, melyik mezőről van szó.

::: tip Nézz meg egy képernyőt a játék elindítása nélkül
Nyisd meg a `dist/ui/index.html?screen=pin` fájlt egy sima böngészőben. A képernyők: `welcome`, `register`, `signin`, `pin`, `forgot`, `setup`, `choosepin` és `opening`.
:::

Ha sajátot írsz, a nézete legyen `'gate'` a [`createManagedView`](/build/client-and-ui) segítségével, hogy abban a pillanatban elveszítse a bevitelt, amikor egy karakter betöltődik.
