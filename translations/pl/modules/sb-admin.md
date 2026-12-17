---
source: 2b2b577cec
---

# sb-admin

<div class="api-meta"><span class="tag server">Serwer</span><span class="tag client">Klient</span><span class="tag staff">Administracja</span></div>

Wszystko, czego potrzebuje twoja administracja, w dwóch miejscach: menu w grze (**F7**) i panel webowy w przeglądarce. Bany, ostrzeżenia, kicki, notatki, zgłoszenia graczy, edycja postaci (rok szkolny, dom, egzaminy, praca, imię i nie tylko), podgląd, noclip, konsola na żywo, role administracji i restarty serwera. Wszystko ląduje w jednej historii na gracza, więc kto ma następną zmianę, widzi, co działo się wcześniej.

## Menu administracji

Naciśnij **F7** albo wpisz `/admin`. Po lewej otwiera się panel z sześcioma zakładkami (strona administracji jest po angielsku, więc nazwy zostawiam w oryginale):

| Zakładka | Co na niej jest |
| --- | --- |
| **Main** | Przełączniki noclipa, niewidzialności, trybu boga i numerów sesji nad głowami. Wylecz się, teleportuj do znacznika na mapie, skopiuj swoją pozycję. |
| **Players** | Wszyscy online z pingiem i pracą. Kliknij kogoś, żeby otworzyć jego kartę. |
| **Reports** | To, co gracze wysłali przez `/report`. Weź zgłoszenie, żeby reszta zespołu wiedziała, że się tym zajmujesz, a potem zamknij je z notatką. Gracz dostaje informację. |
| **History** | Każdy ban, ostrzeżenie, kick, notatka i edycja postaci, z wyszukiwaniem. Jest filtr na bany, które wciąż obowiązują. |
| **Log** | Co robi reszta administracji, na żywo. |
| **Server** | Ogłoszenia, zaplanowane restarty, czas gry i pogoda. |

Karta gracza stoi obok menu. Na górze są przyciski: wiadomość, idź do, przyciągnij, odeślij z powrotem, podgląd, zamrożenie i leczenie, potem wszystko do [edycji postaci](#editing-a-character), a dalej ostrzeżenie, kick, ban i notatka. Pod spodem są jego dane (identyfikator Spell-Box, ping, mapa, postać, pieniądze, historia szkolna, poziom, zaklęcia, IP i pozycja) i cała jego historia.

Przyciski pokazują się tylko dla tego, na co pozwala twoja rola. Moderator nie widzi na przykład bana.

### Co widzi gracz

- **Ostrzeżenia** to nie tylko linijka na czacie. Na środku ekranu pojawia się okienko, które gracz musi przeczytać przez kilka sekund (`warns.holdSeconds`) i kliknąć *Rozumiem*. Jeśli był offline, ostrzeżenie czeka na niego przy następnym wejściu. Historia pokazuje, czy je widział.
- **Zamrożenie** blokuje ruch i wyświetla mały pasek na górze ekranu, żeby gracz wiedział, o co chodzi.
- **Ogłoszenia** i **wiadomości od administracji** wjeżdżają na górę ekranu i trafiają na czat.
- **Kicki** i **bany** pokazują powód na ekranie rozłączenia gry. Ban pokazuje też swoje id, kiedy się kończy i twój link do odwołań, jeśli go ustawisz.

Wszystko to jest tłumaczone na [język](/core/languages) gracza. Strona administracji jest po angielsku.

### Podgląd

Twoja kamera płynie za graczem, gdziekolwiek pójdzie. **Backspace** (albo ponownie `/spectate`) kończy podgląd i odstawia cię tam, gdzie byłeś. Podczas podglądu nikt cię nie widzi.

### Noclip

**F8** albo `/noclip`. Lataj przez ściany:

| Klawisz | Co robi |
| --- | --- |
| W A S D | Ruch w kierunku, w którym patrzy kamera |
| Spacja | W górę |
| Ctrl | W dół |
| Shift | Szybko |
| Alt | Wolno |

Gdy jest włączony, nikt cię nie widzi, nikt na ciebie nie wpada i nic cię nie rani. Wyłącz go, a zostaniesz postawiony na ziemi pod miejscem, w którym jesteś.

F7 i F8 można zmienić w ustawieniach sterowania gry (pod nazwą twojego serwera).

## Panel webowy

Panel webowy działa w samym sb-admin. Nie trzeba niczego więcej instalować.

**Logowanie:** wpisz `/panel` w grze. Dostajesz jednorazowy link na czacie (i w schowku). Otwórz go w przeglądarce i jesteś w środku, bez haseł do pilnowania. Za pierwszym razem, zanim ktokolwiek ma rolę, wpisz zamiast tego `sbadmin web` w konsoli serwera. To daje kod z pełnym dostępem.

**Udostępnianie:** panel nasłuchuje na porcie **40125**. Otwórz ten port na swojej maszynie (TCP) albo postaw go za reverse proxy i ustaw `web.publicUrl`, żeby linki wskazywały właściwy adres.

| Strona | Co na niej jest |
| --- | --- |
| **Dashboard** | Gracze online, wykres graczy z 24 godzin, szczyt, pamięć, CPU, otwarte zgłoszenia, obowiązujące bany i ostatnie akcje administracji. |
| **Players** | Wszyscy online. Kliknij kogoś, żeby zobaczyć tę samą kartę co w grze. Wyszukiwanie znajduje też konta offline, więc możesz zbanować albo dodać notatkę komuś, kogo nie ma. |
| **Reports** | To samo co w grze, z odznaką na żywo w pasku bocznym. |
| **History** | Każdy ban, ostrzeżenie, kick, notatka i edycja postaci. |
| **Live console** | Log serwera na bieżąco i pole do wpisywania komend konsoli (wymaga `admin.console`). |
| **Staff activity** | Kto co zrobił, z gry, z panelu albo z konsoli. |
| **Staff roles** | Kto ma jaką rolę. Rozdawaj role albo je odbieraj (wymaga `admin.roles`). |
| **Server** | Ogłoszenie, restart za kilka minut, wyrzucenie wszystkich, czas gry i pogoda. |

Sesja trwa `web.sessionHours` (12). Co 15 sekund panel sprawdza, czy dana osoba wciąż ma `admin.panel`, więc odbierz komuś rolę, a od razu wylatuje. Próby logowania mają limit na IP. Adresy IP i identyfikatory sprzętu widzą tylko osoby z `admin.ban`.

## Edycja postaci

Otwórz czyjąś kartę, a jej środek jest cały o postaci. Działa na każdym, kto ma postać w grze, z menu F7 albo z panelu webowego.

| Grupa | Przyciski | Uprawnienie |
| --- | --- | --- |
| **Character** | Imię i dane (imię i nazwisko, czarownica czy czarodziej, data urodzenia, narodowość). Wybór postaci je zapisuje i odsyła gracza do listy postaci. | `admin.character` |
| **Hogwarts** | Rok (od 1 do 7), Dom (albo bez przydziału), Absolutorium / Powrót do Hogwartu, Egzaminy (ustaw albo wyczyść dowolny SUM lub OWUTEM), Punkty domu, Rola w szkole (prefekt, prefekt naczelny, kapitan drużyny quidditcha albo dowolna wpisana) | `admin.school` |
| **Magic** | Zaklęcia (naucz jednego albo odbierz), Poziom (ustaw poziom albo daj lub odbierz PD) | `admin.spells`, `admin.level` |
| **Work** | Praca (dowolna praca z `jobs.json`, dowolny stopień), Usuń pracę, Na służbie / Po służbie, Grupa (pokazuje się, gdy masz ustawione gangi) | `admin.jobs` |
| **Money & items** | Pieniądze (daj, odbierz albo ustaw kwotę na koncie), Przedmiot (daj albo odbierz) | `admin.money`, `admin.items` |

To nadpisania administracyjne, więc zasady szkoły i prac nie stają na drodze. Możesz przenieść drugoroczniaka na szósty rok, wpisać OWUTEM komuś, kto nigdy do niego nie podchodził, odesłać absolwenta z powrotem do szkoły albo zrobić z pierwszoroczniaka aurora. Kilka rzeczy dalej obowiązuje: stopień pracy musi istnieć, imiona podlegają tym samym zasadom co w kreatorze postaci, a punkty domu idą tylko do uczniów po Przydziale (liczą się do Pucharu Domów).

Co każda zmiana robi pod spodem:

- **Rok** przenosi zajęcia na przedmioty z nowego roku i zaczyna od nowa liczenie zajęć do następnego roku. U absolwenta zmienia tylko ostatni rok zapisany w jego historii.
- **Absolutorium** kończy zajęcia i role szkolne, tak samo jak opuszczenie szkoły przez sb-school. **Powrót do Hogwartu** z powrotem robi z postaci ucznia na roku zapisanym w historii. Praca i pieniądze zostają bez zmian.
- **Dom** przechodzi przez Przydział, więc wszystko, co nasłuchuje `player:sorted`, się o tym dowie. Zdobyte punkty zostają przy starym domu.
- **Usuń pracę** przywraca domyślną pracę (`jobs.default` w core.json, od razu po instalacji `unemployed`).
- **Ustawienie poziomu** pomija nagrody za awans. Dawanie PD odtwarza awans normalnie.

Przy większości zmian gracz dostaje małą notkę na ekranie („Członek ekipy przeniósł cię na rok 4.”), w swoim języku. Zaklęcia, punkty domu i PD same już o sobie informują.

Każda zmiana jest zapisywana dwa razy. Pojawia się na żywo w zakładce **Log** i jest zapisywana w historii gracza jako **edycja** z id `E-`, z informacją, co było przed i po (`year 2 → 6`, `Unemployed → Auror · Head Auror`). Dzięki temu zostaje po restarcie, widać ją na karcie obok ostrzeżeń i banów, a zakładka History może filtrować same edycje.

## Bany

```
/ban 4 3d Duping Galleons through the satchel
/ban SB-7KQ2MX perm Hacking
/unban B-7KQ2MX Appeal accepted
```

Czasy to `30m`, `6h`, `3d`, `2w`, `1mo` albo `perm`. Możesz zbanować kogoś, kto jest offline, po jego identyfikatorze Spell-Box, z czatu albo z wyszukiwania w panelu webowym.

Każdy ban, ostrzeżenie, kick, notatka i edycja postaci dostaje krótkie id: `B-` dla banów, `W-` ostrzeżeń, `K-` kicków, `N-` notatek, `E-` edycji. Gracze podają je w odwołaniach, a `/unban` je przyjmuje.

Bany przyklejają się do konta Spell-Box. Przy włączonym `bans.matchHardware` (domyślnie) przyklejają się też do identyfikatora sprzętu komputera, więc nowe konto ich nie obejdzie. Jeśli zbanowany gracz pojawi się na nowym koncie, to konto zostaje dodane do bana. `bans.matchIp` robi to samo z adresami IP. Domyślnie jest wyłączone, bo ludzie dzielą mieszkania, sieci uczelniane i operatorów komórkowych.

Właściciela serwera nikt inny nie może wyrzucić, zbanować ani zamrozić.

## Zgłoszenia

Każdy gracz może wpisać:

```
/report someone is flying a broom through the library
/report 4 keeps casting Depulso at people in Hogsmeade
```

Liczba na początku wskazuje tego gracza. Administracja online dostaje zgłoszenie od razu w obu panelach. Jeśli nikogo nie ma, jest zapisywane i czeka w zakładce Reports. Jest cooldown (`reports.cooldownSeconds`), żeby nikt nie spamował.

## Restarty

`/restartin 15` (albo zakładka Server) odlicza i ostrzega wszystkich na ekranie w minutach z `restarts.warnAt`. Przy zerze wszyscy są zapisywani, a przy włączonym `restarts.exit` proces serwera się zatrzymuje, więc twój hosting albo menedżer procesów podnosi go z powrotem. `/restartin cancel` odwołuje restart.

Do codziennych restartów wpisz godziny w `restarts.times`, na przykład `["06:00", "18:00"]` (według zegara serwera).

## Role

Role siedzą w `core.json` z sb-core ([Uprawnienia](/core/permissions)). Od razu po instalacji:

- `owner` i `admin` mogą tu wszystko.
- `moderator` obejmuje codzienną robotę: menu, graczy, kicki, ostrzeżenia, notatki, historię, zgłoszenia, wiadomości, podgląd, zamrażanie, teleport, leczenie, noclip i id. Bez banów, pieniędzy, przedmiotów, edycji postaci i sterowania serwerem.

Każde uprawnienie, którego używa sb-admin, jest na [stronie uprawnień](/reference/permissions).

## Komendy

`<id>` to numer sesji gracza (widzi go przez `/id`). Większość komend przyjmuje też identyfikator Spell-Box. Kwoty zapisuje się jak `5g 3s`.

| Komenda | Uprawnienie |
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
| `/tp <x> <y> <z>`, `/tpm` (twój znacznik na mapie) | `admin.teleport` |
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
| `/report [id] <what happened>` | wszyscy |

Pieniądze dane, odebrane albo ustawione przez administrację trafiają do logu pieniędzy oznaczone jako przyznanie, odebranie albo ustawienie przez admina, więc łatwo je odróżnić od tego, co gracze zarobili.

Do ustawiania pracy, grupy albo poziomu z czatu dalej są `/setjob`, `/setgang` (sb-jobs) oraz `/setlevel`, `/givexp` (sb-leveling). `/setjob` z czatu sprawdza wymagania pracy, karta gracza nie.

Jeśli sb-school prowadzi dzień w szkole, jego zegar przy następnym tyknięciu po `/settime` z powrotem przejmuje czas.

### `/getloc`

Wypisuje, gdzie stoisz i w którą stronę patrzysz, w formacie, w jakim configi Spell-Box przyjmują miejsce:

```json
"position": { "x": 1200, "y": -340, "z": 85 }, "yaw": 90
```

Od razu trafia do schowka, a do tego do konsoli serwera, z twoją notatką, jeśli ją podałeś. Możesz więc chodzić i zaznaczać miejsca (`/getloc owlery door`, `/getloc three broomsticks bar`), a potem skopiować je z logu.

## Konsola serwera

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

`<who>` to identyfikator Spell-Box, nazwa konta albo numer sesji.

## Config

`config/admin.json` jest zapisywany przy pierwszym starcie serwera. Każde ustawienie jest na [stronie configu](/reference/config#sb-admin).

## Dla twoich własnych zasobów

Anticheat, bot na Discordzie albo cokolwiek innego może banować, ostrzegać i czytać historię przez [API administracji](/api/admin). Każda akcja administracji wywołuje też [`admin:action`](/reference/events#admin), a każde zgłoszenie `admin:report`.

## Gdzie są pozostałe komendy administracji

Komendy administracji siedzą w module, do którego należą, więc dostajesz tylko te dla tego, co uruchamiasz:

| Do czego | Gdzie szukać |
| --- | --- |
| Konta: odblokowanie, reset, odłączenie | [sb-core](/modules/sb-core#commands) |
| Szkoła: zajęcia, punkty, egzaminy, Przydział | [sb-school](/modules/sb-school#commands) |
| Zaklęcia: nauczanie i zapominanie | [sb-spells](/modules/sb-spells#commands) |
| Prace i gangi: `/setjob`, `/setgang` | [sb-jobs](/modules/sb-jobs#commands) |
| Ekran postaci: `/creatorspot` | [sb-characters](/modules/sb-characters#commands) |

Albo zobacz je wszystkie na jednej stronie: [Komendy](/reference/commands).
