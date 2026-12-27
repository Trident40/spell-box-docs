---
source: 5e14fec721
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
- **Visszatérés ugyanarról a gépről.** A neved és egy számbillentyűzet jelenik meg. A PIN-kódot egérrel, számbillentyűkkel vagy beillesztéssel adhatod meg.
- **Új gépről:** belép a nevével és a jelszavával. Az a gép onnantól meg van jegyezve.
- **Elfelejtett PIN-kód:** jelszó, aztán egy új PIN-kód.
- **A stáb visszaállította a fiókját, vagy épp most kapcsoltad be a belépést:** megtartja a fiókját és a karaktereit, és csak egy jelszót és PIN-kódot választ.
- **Nyelv:** egy nyelvválasztó (a kis földgömb) az egész képernyőt (és a Spell-Box többi részét is) átváltja egy másik nyelvre. A választás a fiókra mentődik. Lásd: [Nyelvek](/core/languages).

Hibánál megremeg a kártya, és jelzi, hány próbálkozás maradt a fiók zárolásáig. A hiba a megfelelő mező alatt látszik (tiltott név, rövid vagy eltérő jelszó). A megerősítő mező figyelmeztet a Caps Lockra. Ha az sb-core a PIN-kódnál elutasítja a nevet, minden adatod megmarad az első lépésre visszatérve.

A PIN-kódhoz használd a számokat, a Backspace-t és a Delete-et (mindent töröl). Az Enter elküldi, a Tab mezők és hivatkozások között vált, az Escape visszalép. Néhány hiba után rövid visszaszámlálás választja el a próbákat, így rendes használatnál elkerülöd a szerver lassításra intő üzenetét. Alul a sarokban van a munkamenetszám és a Spell-Box-azonosító. A *Kilépés a szerverről* linket is megtalálod.

Az oldal mérete a korábbi felénél is kisebb, és már nem tartalmazza a címereket, így gyorsan megjelenik a játék betöltése közben.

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
{ id, ok, error?, field?, retryAfter? }
```

Az `error` a játékosnak szóló üzenet, a `field` a mezőt jelöli. Az opcionális `retryAfter` másodpercben adja meg a következő próbáig tartó visszaszámlálást.

Az oldal minden `auth` kérést `rid` értékkel számozhat a saját kliensszkriptje felé. A hozzá tartozó `authResult` ugyanazt a `rid` értéket hozza vissza, így felismerhetők a késő válaszok. A szkript egyszerre egy kérést küld. Várakozás közben a második üres hibát kap.

::: tip Nézz meg egy képernyőt a játék elindítása nélkül
Nyisd meg a `dist/ui/index.html?screen=pin` fájlt egy sima böngészőben. A képernyők: `welcome`, `register`, `signin`, `pin`, `forgot`, `setup`, `choosepin` és `opening`.
:::

Ha sajátot írsz, a nézete legyen `'gate'` a [`createManagedView`](/build/client-and-ui) segítségével, hogy abban a pillanatban elveszítse a bevitelt, amikor egy karakter betöltődik.
