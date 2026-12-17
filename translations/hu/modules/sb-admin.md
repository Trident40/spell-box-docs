---
source: 2b2b577cec
---

# sb-admin

<div class="api-meta"><span class="tag server">Szerver</span><span class="tag client">Kliens</span><span class="tag staff">Stáb</span></div>

Minden, amire a stábodnak szüksége van, két helyen: egy menü a játékban (**F7**) és egy webes panel a böngésződben. Kitiltások, figyelmeztetések, kirúgások, jegyzetek, játékosbejelentések, karakterek szerkesztése (évfolyam, ház, vizsgák, munka, név és még sok más), megfigyelés, noclip, élő konzol, stábszerepek és szerver-újraindítások. Minden egyetlen előzménybe kerül játékosonként, így aki a következő műszakban van, látja, mi történt előtte.

## A stábmenü

Nyomd meg az **F7**-et, vagy írd be az `/admin` parancsot. Bal oldalon megnyílik egy panel hat füllel:

| Fül | Mi van rajta |
| --- | --- |
| **Main** | Kapcsolók a noclip, a láthatatlanság, az isten mód és a fejek fölötti munkamenet-számok számára. Gyógyítsd magad, teleportálj a térképjelölődhöz, másold ki a pozíciódat. |
| **Players** | Mindenki, aki online van, a pingjével és a munkájával. Kattints valakire, hogy megnyisd a kártyáját. |
| **Reports** | Amit a játékosok a `/report` paranccsal küldtek. Vedd magadra, hogy a csapat többi tagja tudja, hogy te intézed, aztán zárd le egy megjegyzéssel. A játékos értesítést kap. |
| **History** | Minden kitiltás, figyelmeztetés, kirúgás, jegyzet és karakterszerkesztés, kereshetően. Van szűrő a még érvényes kitiltásokra. |
| **Log** | Amit a stáb többi tagja csinált, élőben. |
| **Server** | Közlemények, ütemezett újraindítások, játékidő és időjárás. |

A játékoskártya a menü mellett jelenik meg. Fent vannak a gombok: üzenet, odamenés, idehozás, visszaküldés, megfigyelés, lefagyasztás és gyógyítás, aztán minden, ami [a karakter szerkesztéséhez](#editing-a-character) kell, végül figyelmeztetés, kirúgás, kitiltás és jegyzet. Alattuk a részletei (Spell-Box azonosító, ping, pálya, karakter, pénz, iskolai nyilvántartás, szint, varázslatok, IP és pozíció) és a teljes előzménye.

A gombok csak azt mutatják, amit a szereped megenged. Egy moderátor például nem látja a Ban gombot.

### Mit lát a játékos

- A **figyelmeztetés** nem csak egy chatsor. Egy doboz jelenik meg a képernyője közepén, pár másodpercig ki kell várnia (`warns.holdSeconds`), és rá kell kattintania az *Értem* gombra. Ha offline volt, a következő csatlakozáskor várja őt. Az előzményekben látszik, hogy látta-e már.
- A **lefagyasztás** megállítja a mozgását, és egy kis sávot tesz a képernyője tetejére, hogy tudja, miért.
- A **közlemények** és a **stábüzenetek** a képernyő tetején jelennek meg, és a chatbe is bekerülnek.
- A **kirúgás** és a **kitiltás** az indokot a játék lecsatlakozási képernyőjén mutatja. A kitiltás az azonosítóját, a lejáratát és a fellebbezési linkedet is mutatja, ha beállítottál ilyet.

Mindez le van fordítva a játékos [nyelvére](/core/languages). A stáboldal angol.

### Megfigyelés

A kamerád a játékos mögött siklik, bárhova megy. A **Backspace** (vagy újra a `/spectate`) leállítja, és visszatesz oda, ahol voltál. Megfigyelés közben senki sem lát téged.

### Noclip

**F8** vagy `/noclip`. Repülj át a falakon:

| Gomb | Mit csinál |
| --- | --- |
| W A S D | Mozgás arra, amerre a kamera néz |
| Szóköz | Fel |
| Ctrl | Le |
| Shift | Gyors |
| Alt | Lassú |

Amíg be van kapcsolva, senki más nem lát, senki sem ütközik beléd, és semmi sem sebez meg. Kapcsold ki, és a talajra kerülsz, ott, ahol épp vagy.

Az F7 és az F8 átállítható a játék Controls menüjében (a szervered neve alatt).

## A webes panel

A webes panel magában az sb-adminban fut. Semmi mást nem kell telepíteni.

**Belépés:** írd be a `/panel` parancsot a játékban. Kapsz egy egyszer használatos linket a chatbe (és a vágólapodra). Nyisd meg a böngésződben, és bent vagy, nincs jelszó, amire vigyázni kell. A legelső alkalommal, mielőtt bárkinek szerepe lenne, írd be inkább a `sbadmin web` parancsot a szerverkonzolba. Ez egy teljes hozzáférésű kódot ad.

**Elérhetővé tétel:** a **40125**-ös porton figyel. Nyisd meg azt a portot a gépeden (TCP), vagy tedd egy reverse proxy mögé, és állítsd be a `web.publicUrl` értékét, hogy a linkek a jó címre mutassanak.

| Oldal | Mi van rajta |
| --- | --- |
| **Dashboard** | Online játékosok, egy 24 órás játékosgrafikon, a csúcs, memória, CPU, nyitott bejelentések, érvényes kitiltások és a legutóbbi stábműveletek. |
| **Players** | Mindenki, aki online van. Kattints valakire ugyanazért a kártyáért, mint a játékban. A keresés offline fiókokat is talál, így kitilthatsz vagy jegyzetet írhatsz olyanról is, aki nincs fent. |
| **Reports** | Ugyanaz, mint a játékban, élő jelvénnyel az oldalsávban. |
| **History** | Minden kitiltás, figyelmeztetés, kirúgás, jegyzet és karakterszerkesztés. |
| **Live console** | A szervernapló, ahogy történik, és egy mező konzolparancsok futtatásához (az `admin.console` kell hozzá). |
| **Staff activity** | Ki mit csinált, a játékból, a panelről vagy a konzolból. |
| **Staff roles** | Kinek milyen szerepe van. Szerepek kiosztása és elvétele (az `admin.roles` kell hozzá). |
| **Server** | Közlemény, újraindítás pár perc múlva, mindenki kirúgása, játékidő és időjárás. |

Egy munkamenet `web.sessionHours` ideig tart (12). A panel 15 másodpercenként ellenőrzi, hogy az illetőnek még megvan-e az `admin.panel` jogosultsága, így ha elveszed valakinek a szerepét, azonnal kikerül. A belépési kísérletek IP-nként rate limitelve vannak. Az IP-címeket és a hardverazonosítókat csak az `admin.ban` jogosultsággal rendelkezők látják.

## Egy karakter szerkesztése

Nyisd meg valakinek a kártyáját, és a közepe teljesen a karakteréről szól. Bárkin működik, akinek van játékban lévő karaktere, az F7 menüből vagy a webes panelről.

| Csoport | Gombok | Jogosultság |
| --- | --- | --- |
| **Character** | Name & details (kereszt- és vezetéknév, boszorkány vagy varázsló, születési dátum, nemzetiség). A karakterválasztás elmenti őket, és visszaküldi a játékost a karakterlistájához. | `admin.character` |
| **Hogwarts** | Year (1-től 7-ig), House (vagy beosztatlan), Graduate / Back to Hogwarts, Exams (bármelyik RBF vagy RAVASZ beállítása vagy törlése), House points, School role (prefektus, iskolaelső, kviddicskapitány vagy egy általad beírt szerep) | `admin.school` |
| **Magic** | Spells (egy varázslat megtanítása vagy elvétele), Level (szint beállítása, vagy XP adása, elvétele) | `admin.spells`, `admin.level` |
| **Work** | Job (bármelyik munka a `jobs.json`-ból, bármelyik rangon), Remove job, On/Off duty, Group (akkor jelenik meg, ha beállítottál bandákat) | `admin.jobs` |
| **Money & items** | Money (adás, elvétel, vagy egy számla beállítása egy összegre), Item (adás vagy elvétel) | `admin.money`, `admin.items` |

Ezek stábfelülírások, így az iskola és a munkák szabályai nem állnak az utadba. Egy másodévest áttehetsz hatodévbe, beírhatsz egy RAVASZ-t valakinek, aki sosem tette le, visszaküldhetsz egy végzettet az iskolába, vagy aurort csinálhatsz egy elsőévesből. Pár dolog azért továbbra is érvényes: a munka rangjának léteznie kell, a nevekre ugyanazok a szabályok vonatkoznak, mint a karakterszerkesztőben, és házpontot csak beosztott diákok kaphatnak (ezek beleszámítanak a Házkupába).

Mit csinálnak az egyes változtatások a háttérben:

- A **Year** áthelyezi az óráit az új évfolyam tantárgyaira, és újraindítja a következő évfolyamig hátralévő órák számlálását. Egy végzettnél csak a nyilvántartása utolsó évfolyamát változtatja meg.
- A **Graduate** véget vet az óráinak és az iskolai szerepeinek, ugyanúgy, mintha az sb-schoolon keresztül végzett volna. A **Back to Hogwarts** újra diákká teszi, a nyilvántartásában szereplő évfolyamon. A munkája és a pénze marad, ahogy van.
- A **House** a Beosztáson megy át, így minden, ami a `player:sorted` eseményre figyel, értesül róla. A szerzett pontjai a régi házánál maradnak.
- A **Remove job** visszateszi az alapértelmezett munkára (`jobs.default` a core.json-ban, alapból `unemployed`).
- **Szint beállításakor** elmaradnak a szintlépési jutalmak. Az XP adása a szokásos módon lejátssza a szintlépést.

A legtöbb változtatásnál a játékos egy kis értesítést kap a képernyőn („Egy stábtag áttett a 4. évfolyamba”), a saját nyelvén. A varázslatok, a házpontok és az XP magukban is szólnak neki.

Minden változtatás kétszer kerül feljegyzésre. Élőben megjelenik a **Log** fülön, és a játékos nyilvántartásába is bekerül **edit** néven, egy `E-` azonosítóval, ami leírja, mi volt előtte és utána (`year 2 → 6`, `Unemployed → Auror · Head Auror`). Ez azt jelenti, hogy újraindítás után is megmarad, ott van a kártyáján a figyelmeztetései és a kitiltásai mellett, és a History fülön csak a szerkesztésekre is lehet szűrni.

## Kitiltások

```
/ban 4 3d Duping Galleons through the satchel
/ban SB-7KQ2MX perm Hacking
/unban B-7KQ2MX Appeal accepted
```

Az időtartamok: `30m`, `6h`, `3d`, `2w`, `1mo` vagy `perm`. Offline játékost is kitilthatsz a Spell-Box azonosítója alapján, a chatből vagy a webes panel keresőjéből.

Minden kitiltás, figyelmeztetés, kirúgás, jegyzet és karakterszerkesztés kap egy rövid azonosítót: `B-` a kitiltásoknak, `W-` a figyelmeztetéseknek, `K-` a kirúgásoknak, `N-` a jegyzeteknek, `E-` a szerkesztéseknek. A játékosok ezt idézik, amikor fellebbeznek, és az `/unban` is ezt várja.

A kitiltás a Spell-Box fiókhoz tapad. Ha a `bans.matchHardware` be van kapcsolva (ez az alapértelmezés), a gép hardverazonosítójához is, így egy friss fiókkal sem lehet megkerülni. Ha egy kitiltott játékos új fiókkal jelenik meg, az a fiók is bekerül a kitiltásba. A `bans.matchIp` ugyanezt csinálja az IP-címekkel. Ez alapból ki van kapcsolva, mert az emberek közös lakásokon, egyetemi hálózatokon és mobilszolgáltatókon osztoznak.

A szerver tulajdonosát senki más nem rúghatja ki, nem tilthatja ki és nem fagyaszthatja le.

## Bejelentések

Bármelyik játékos beírhatja:

```
/report someone is flying a broom through the library
/report 4 keeps casting Depulso at people in Hogsmeade
```

Ha az elején egy szám áll, az megnevezi azt a játékost. Az online stáb azonnal megkapja mindkét panelen. Ha senki sincs fent, elmentődik, és a Reports fülön vár. Van várakozási idő (`reports.cooldownSeconds`), hogy senki se tudja elárasztani.

## Újraindítások

A `/restartin 15` (vagy a Server fül) visszaszámlál, és a `restarts.warnAt` beállításban megadott perceknél mindenkit figyelmeztet a képernyőn. Nullánál mindenki mentésre kerül, és ha a `restarts.exit` be van kapcsolva, a szerverfolyamat leáll, hogy a hostod vagy a folyamatkezelőd újraindítsa. A `/restartin cancel` lefújja.

Napi újraindításokhoz írj időpontokat a `restarts.times` beállításba, például `["06:00", "18:00"]` (a szerver órája szerint).

## Szerepek

A szerepek az sb-core `core.json` fájljában vannak ([Jogosultságok](/core/permissions)). Alapból:

- Az `owner` és az `admin` itt mindent megtehet.
- A `moderator` a mindennapi dolgokat fedi le: a menü, játékosok, kirúgás, figyelmeztetés, jegyzetek, előzmények, bejelentések, üzenetek, megfigyelés, lefagyasztás, teleport, gyógyítás, noclip és azonosítók. Kitiltás, pénz, tárgyak, karakterszerkesztés és szervervezérlés nélkül.

Minden jogosultság, amit az sb-admin használ, megtalálható a [jogosultságok oldalán](/reference/permissions).

## Parancsok

Az `<id>` a játékos munkamenet-száma (a `/id` paranccsal látja). A legtöbb parancs Spell-Box azonosítót is elfogad. Az összegeket így írd: `5g 3s`.

| Parancs | Jogosultság |
| --- | --- |
| `/admin` | `admin.panel` |
| `/panel` | `admin.web` |
| `/kick <id> <reason>` | `admin.kick` |
| `/warn <id> <reason>` | `admin.warn` |
| `/ban <id> <time> <reason>` | `admin.ban` |
| `/unban <ban id> [reason]` | `admin.ban` |
| `/note <id> <text>` | `admin.notes` |
| `/dm <id> <message>` | `admin.dm` |
| `/announce <message>` | `admin.announce` |
| `/goto <id>`, `/bring <id>`, `/sendback <id>` | `admin.teleport` |
| `/tp <x> <y> <z>`, `/tpm` (a térképjelölőd) | `admin.teleport` |
| `/spectate [id]` | `admin.spectate` |
| `/freeze <id>` | `admin.freeze` |
| `/heal [id]` | `admin.heal` |
| `/invisible`, `/god` | `admin.ghost` |
| `/ids` | `admin.ids` |
| `/settime <hour> [minute]`, `/setweather <name>` | `admin.world` |
| `/restartin <minutes> [reason]`, `/restartin cancel` | `admin.server` |
| `/givemoney <id> purse\|gringotts <amount>` | `admin.money` |
| `/takemoney <id> purse\|gringotts <amount>` | `admin.money` |
| `/setmoney <id> purse\|gringotts <amount>` | `admin.money` |
| `/giveitem <id> <item> [count]` | `admin.items` |
| `/takeitem <id> <item> [count]` | `admin.items` |
| `/setyear <id> <1-7>` | `admin.school` |
| `/sethouse <id> <house or none>` | `admin.school` |
| `/setstage <id> student\|graduate` | `admin.school` |
| `/setexam <id> owl\|newt <subject> <O\|E\|A\|P\|D\|T\|none>` | `admin.school` |
| `/removejob <id>` | `admin.jobs` |
| `/setname <id> <first name> <last name>` | `admin.character` |
| `/charselect <id>` | `admin.character` |
| `/getloc [note]` | `admin.getloc` |
| `/noclip` | `admin.noclip` |
| `/report [id] <what happened>` | mindenki |

A stáb által adott, elvett vagy beállított pénz admin juttatásként, elvonásként vagy beállításként kerül a pénznaplóba, így könnyű megkülönböztetni attól, amit a játékosok kerestek.

Ha a chatből akarsz munkát, csoportot vagy szintet beállítani, a `/setjob`, a `/setgang` (sb-jobs), valamint a `/setlevel` és a `/givexp` (sb-leveling) továbbra is megvan. A chatből kiadott `/setjob` ellenőrzi a munka követelményeit, a játékoskártya nem.

Ha az sb-school viszi az iskolai napot, egy `/settime` után a következő ütemnél az órája visszaveszi az időt.

### `/getloc`

Kiírja, hol állsz és merre nézel, pontosan úgy, ahogy a Spell-Box configok egy helyet várnak:

```json
"position": { "x": 1200, "y": -340, "z": 85 }, "yaw": 90
```

Azonnal a vágólapodra kerül, és a szerverkonzolba is, a megjegyzéseddel együtt, ha adtál meg ilyet. Így körbejárhatsz és megjelölhetsz helyeket (`/getloc owlery door`, `/getloc three broomsticks bar`), és később kimásolhatod őket a naplóból.

## Szerverkonzol

```
sbadmin players
sbadmin kick <who> <reason>
sbadmin warn <who> <reason>
sbadmin ban <who> <time> <reason>
sbadmin unban <ban id>
sbadmin bans
sbadmin announce <text>
sbadmin restart <minutes>|cancel
sbadmin web
sbadmin role add <who> <role>
sbadmin role remove <who> <role>
```

A `<who>` lehet Spell-Box azonosító, fióknév vagy munkamenet-szám.

## Config

A `config/admin.json` a szerver első indításakor íródik meg. Minden beállítás megtalálható a [config oldalon](/reference/config#sb-admin).

## A saját erőforrásaidhoz

Egy anticheat, egy Discord-bot vagy bármi más kitilthat, figyelmeztethet és olvashatja az előzményeket az [admin API](/api/admin) segítségével. Minden stábművelet kiváltja az [`admin:action`](/reference/events#admin) eseményt is, és minden bejelentés kiváltja az `admin:report` eseményt.

## Hol találod a többi stábparancsot

A stábparancsok annál a modulnál vannak, amelyikhez tartoznak, így csak azokat kapod meg, amik ahhoz kellenek, amit futtatsz:

| Mihez | Hol keresd |
| --- | --- |
| Fiókok: feloldás, visszaállítás, leválasztás | [sb-core](/modules/sb-core#commands) |
| Iskola: órák, pontok, vizsgák, beosztás | [sb-school](/modules/sb-school#commands) |
| Varázslatok: megtanítás és elfelejtetés | [sb-spells](/modules/sb-spells#commands) |
| Munkák és bandák: `/setjob`, `/setgang` | [sb-jobs](/modules/sb-jobs#commands) |
| A karakterképernyő: `/creatorspot` | [sb-characters](/modules/sb-characters#commands) |

Vagy nézd meg mindet egy oldalon: [Parancsok](/reference/commands).
