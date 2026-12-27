---
source: 71355b862c
---

# Czym jest Spell-Box?

Spell-Box to framework do roleplayu dla [ArcaneMP](https://github.com/arcane-mp), moda multiplayer do Hogwarts Legacy. Wrzucasz go do folderu `resources` swojego serwera i masz podstawę porządnego serwera RP: konta, postacie, pieniądze, przedmioty, prace, szkołę, bank i API, na którym zbudujesz resztę serwera.

Chciałem czegoś, co naprawdę *czuć* jak Hogwart. Dlatego w Spell-Box każda postać zaczyna jako uczeń. Przechodzisz Ceremonię Przydziału, chodzisz na lekcje, uczysz się zaklęć, zaliczając zajęcia, zdobywasz (albo tracisz...) punkty dla swojego domu i zdajesz SUM-y i OWUTEM-y. Po ukończeniu szkoły zostawiasz Hogwart za sobą i zaczyna się dorosłe życie: praca, pensja, skrytka u Gringotta.

A wyniki egzaminów idą za tobą. Chcesz zostać aurorem? Lepiej miej przyzwoite OWUTEM-y z Obrony, Zaklęć, Eliksirów i Transmutacji.

## Co jest w pudełku

- **Własne konta.** Każdy gracz dostaje stały identyfikator Spell-Box (np. `SB-7KQ2MX`) i, jeśli chcesz, pełnoekranowe logowanie z hasłem i PIN-em przed wyborem postaci. Stracisz komputer, a postacie dalej masz.
- **Postacie.** Kilka na konto, każda z własnym wyglądem, tworzona w kreatorze postaci na żywo.
- **Życie w szkole.** Przydział, dzień w szkole, który toczy się sam, złota ścieżka na każdą lekcję, lekcje uczące zaklęć, punkty domów, Puchar Domów, egzaminy i ukończenie szkoły. Wszystkie siedem lat mieści się w dzień lub dwa gry.
- **Dorosłe życie.** Prace ze stopniami, pensją i służbą, tablica ofert pracy, szefowie prowadzący swoje miejsca pracy, gangi, skrytka u Gringotta i przedmioty w torbie.
- **Poziomy.** Każda postać wspina się od 1 do 100 przez prawdziwą grę (czas AFK się nie liczy), z momentem awansu, na który warto czekać.
- **Prawdziwe czarodziejskie pieniądze.** Galeony, sykle i knuty (17 sykli to galeon, 29 knutów to sykl). Wszystko zapisane w knutach, żeby nic dziwnie się nie zaokrąglało, a każdy ruch pieniędzy jest logowany.
- **Mówi językiem twoich graczy.** Angielski, niemiecki, niderlandzki, hiszpański, francuski, włoski, węgierski, polski, portugalski, tajski, turecki i norweski, do wyboru przez każdego gracza. Zobacz [Języki](/core/languages).
- **API dla twórców, które naprawdę polubisz.** Weź gracza, daj mu pieniądze, ustaw pracę, nasłuchuj eventów. Wszystko otypowane.
- **Zrobione dla dużych serwerów.** MySQL / MariaDB z pulą połączeń, zapisami w paczkach i porządnymi migracjami. 300 postaci zapisuje się w dużo mniej niż jedną dziesiątą sekundy na zwykłym MariaDB.

## To zestaw zasobów, a nie jedna wielka bryła

Jest rdzeń, który trzyma ważne rzeczy, a wszystko inne to osobny zasób na nim postawiony. Nie podoba ci się ekran postaci? Podmień `sb-characters`. Prowadzisz serwer tylko dla dorosłych? Po prostu pomiń `sb-school`. Chcesz własny system prac? Wywal `sb-jobs` i napisz swój na tym samym API.

| Zasób | Co robi |
| --- | --- |
| [`sb-core`](/modules/sb-core) | Serce całości: konta, postacie, pieniądze, przedmioty, dane prac, uprawnienia, baza danych i API. Wszystko inne go potrzebuje. |
| [`sb-ui`](/modules/sb-ui) | HUD (zdrowie, oddech, sakiewka, lokalizacja, zegar i trwająca lekcja), powiadomienia, menu, wpisywanie tekstu i pasek postępu. |
| [`sb-login`](/modules/sb-login) | Pełnoekranowy ekran logowania, rejestracji i PIN-u. |
| [`sb-characters`](/modules/sb-characters) | Wybór postaci i kreator przy lustrze. |
| [`sb-school`](/modules/sb-school) | Hogwart: Przydział, lekcje, egzaminy, punkty domów i ukończenie szkoły. |
| [`sb-spells`](/modules/sb-spells) | Które zaklęcia zna każda postać i blokowanie tych, których nie zna. |
| [`sb-jobs`](/modules/sb-jobs) | Służba i pensje, tablica ofert pracy Ministerstwa i szefowie prowadzący swoje miejsca pracy. |
| [`sb-gringotts`](/modules/sb-gringotts) | Bank: wpłaty, wypłaty, przelewy między skrytkami, wyciągi. |
| [`sb-inventory`](/modules/sb-inventory) | Torba (**I**): przedmioty, noszone ubrania, pasek skrótów, kufry, skrzynie i ziemia. |
| [`sb-leveling`](/modules/sb-leveling) | Poziomy od 1 do 100, zdobywane czasem faktycznie spędzonym na grze. |
| [`sb-billboards`](/modules/sb-billboards) | Szyldy, plakaty, ogłoszenia i tablice na żywo w dowolnym miejscu świata, stawiane przez administrację. |
| [`sb-shops`](/modules/sb-shops) | Lady sklepowe: sklepy Ministerstwa, sklepy prowadzone przez pracę i lokale, które gracze kupują z aktem własności i prowadzą sami, z kasą, pracownikami i listą „skupujemy”. |
| [`sb-3rdeye`](/modules/sb-3rdeye) | Przytrzymaj lewy Alt i spójrz na kogoś lub coś, żeby zobaczyć, co możesz z tym zrobić: przedstawić się, pokazać dokumenty, dać monety lub przedmioty, zaproponować pracę, dać punkty domu. |
| [`sb-auror`](/modules/sb-auror) | Aurorzy i Magiczny Patrol Porządku Publicznego: Incarcerous, prowadzenie pod rękę, przeszukania, różdżki, cele, Azkaban, grzywny, nakazy, kartoteki i listy gończe, wszystko z Biura Aurorów. |
| [`sb-admin`](/modules/sb-admin) | Menu administracji (F7) i panel webowy: bany, ostrzeżenia, zgłoszenia, podgląd, noclip, konsola na żywo i role administracji. |

Żaden nie grzebie w kodzie innego. Rozmawiają z `sb-core` tylko przez publiczne API i eventy, a to dokładnie to samo API, które dostają twoje własne zasoby.

## Jak czytać tę dokumentację

Zależy, kim jesteś:

- **Prowadzisz serwer.** Zacznij od [Instalacji](/guide/installation), potem [Pierwsza godzina na serwerze](/guide/first-hour). [Dokumentacja configu](/reference/config) i [komendy](/reference/commands) to dwie strony, do których będziesz ciągle wracać.
- **Chcesz wiedzieć, jak to działa.** [Ogólny obraz](/core/overview) i reszta tej sekcji przechodzą przez rdzeń kawałek po kawałku.
- **Budujesz zasób.** Idź prosto do [Twój pierwszy zasób](/build/your-first-resource). [Sekcja API](/api/) to pełna lista wszystkiego, co możesz wywołać.

::: tip Czego potrzebujesz
Serwera ArcaneMP w wersji 1.18.2 lub nowszej, Node 22.5 lub nowszego do skryptów serwera oraz MySQL 8+ lub MariaDB 10.6+. To wszystko.
:::
