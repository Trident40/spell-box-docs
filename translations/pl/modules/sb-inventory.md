---
source: f9ae81db8f
---

# sb-inventory

<div class="api-meta"><span class="tag server">Serwer</span><span class="tag client">Klient</span></div>

Twoja torba, twoja garderoba i każdy kufer i skrzynia w świecie, wszystko na jednym ekranie. Naciśnij **I** (zmienisz to w ustawieniach sterowania, w sekcji z nazwą twojego serwera) albo wpisz `/inventory`. Ekwipunek samej gry jest zablokowany, więc I otwiera nasz.

<figure>
  <img src="/img/satchel.jpg" alt="Torba, Zwierciadło i kufer szkolny" loading="lazy">
  <figcaption>Torba, Zwierciadło i kufer szkolny z boku.</figcaption>
</figure>

Ekran ma trzy części:

- **Torba** po lewej. 40 miejsc, pasek wagi, twoja sakiewka, pole wyszukiwania i zakładki do filtrowania według rodzaju (jedzenie, eliksiry, książki, ubrania...).
- **Zwierciadło** pośrodku. Lustro na żywo z twoją postacią i gniazdem na każdą rzecz, którą możesz założyć: kapelusz, twarz, szyja, rękawiczki, szata, strój i różdżka. Przeciągnij zwierciadło, żeby obrócić postać, i przełączaj między całością, talią a twarzą.
- **Panel boczny** po prawej. Cokolwiek jest obok ciebie: kufer, wspólna skrzynia albo rzeczy, które ktoś zostawił na ziemi. Upuść coś na puste miejsce, żeby to tam zostawić.

Pod lustrem jest **pasek skrótów**: pierwsze pięć miejsc w torbie, domyślnie pod klawiszami **5 6 7 8 9** (od 1 do 4 rzucają już twoje zaklęcia). Stuknij klawisz, żeby użyć tego, co jest w danym miejscu, bez otwierania czegokolwiek.

## Przenoszenie rzeczy

| Zrób to | I |
| --- | --- |
| Przeciągnij | Przenieś, połącz w stos albo zamień miejscami. Działa między torbą, gniazdami, schowkiem i ziemią. |
| Shift + przeciągnięcie | Przenieś połowę stosu. |
| Ctrl + klik | Szybko przenieś na drugą stronę (torba ↔ schowek albo załóż). |
| Podwójny klik | Użyj, załóż, zdejmij albo podnieś. |
| Prawy klik | Wszystko inne: użyj, załóż, podziel, daj, upuść albo zniszcz na zawsze (*Evanesco*). |
| Klawisz paska (5-9) | Przy otwartej torbie wskaż przedmiot, aby przypisać go do pola. W innym miejscu użyjesz przypisanego przedmiotu. |
| `/` lub Ctrl + F | Szukaj po nazwie, rodzaju i opisie. Esc czyści pole. |

**Uporządkuj** obok wyszukiwarki łączy zgodne stosy i sortuje torbę według rodzaju i nazwy, bez zmian na pasku skrótów. Panel boczny ma **Weź wszystko** (wszystko, co się zmieści, nawet część zbyt ciężkiego stosu) i **Uporządkuj**. W kufrach i skrzyniach **Odłóż pasujące** dokłada pasujące przedmioty z torby do istniejących stosów.

Podczas przeciągania pasek wagi pokazuje wynik („Zmieści się jeszcze 2 kg” lub na czerwono „Za ciężkie o 300 g”). Niepasujące pola i przeciążone miejsca docelowe czerwienieją przed upuszczeniem. Przy dzieleniu lub przekazywaniu wybierz ilość przyciskami **1**, **Połowa** i **Wszystko**.

Każdy, kto ogląda tę samą skrzynię lub przedmioty na ziemi, widzi zmiany na bieżąco. Otrzymane rzeczy od razu pojawiają się w otwartej torbie.

<figure>
  <img src="/img/satchel-menu.jpg" alt="Prawy klik na pelerynie w torbie" loading="lazy">
  <figcaption>Kliknij cokolwiek prawym, żeby zobaczyć pełną listę.</figcaption>
</figure>

Wszystko jest sprawdzane na serwerze. Strona tylko pyta, a decyduje sb-core. Nic się nie duplikuje, choćby ktoś klikał nie wiadomo jak szybko, a dawanie zabiera przedmiot z twojej torby, zanim trafi do cudzej (jeśli tamta osoba ma pełne kieszenie, przedmiot od razu wraca).

Ktoś związany zaklęciem Incarcerous ([sb-auror](/modules/sb-auror)) może zajrzeć do swojej torby, ale nie może niczego przenieść, użyć, upuścić, dać ani założyć, dopóki go nie rozwiążą. Twoje własne zasoby mogą sprawdzić to samo przez `player.metadata.get('restrained')`.

## Ubrania to teraz przedmioty

Strony Ekwipunku i Wyposażenia samej gry są wyszarzone (`blockGameMenus`), więc torba to jedyny sposób, żeby się ubrać. Szaty, kapelusze, szaliki, wszystko to są prawdziwe przedmioty: możesz je nosić przy sobie, wymieniać, sprzedawać, gubić.

Gdy postać pierwszy raz gra z tym zasobem, wszystko, co ma na sobie, zamienia się w przedmioty i zostaje na niej założone (`takeWornClothes`), więc nikt nie loguje się nago. Potem to, co nosisz, to dokładnie to, co jest w twoich gniazdach, i nic więcej. Jeśli gra zmieni ci ubranie za naszymi plecami, wracasz do swojego.

Noszone ubrania są domyślnie **tylko na wygląd** (`gearStats: false`): żadnej dodatkowej obrony ani cech od ładnego kapelusza. Przestaw na `true`, jeśli chcesz z powrotem statystyki wyposażenia z gry.

### wardrobe.json

`config/wardrobe.json` to lista rzeczy, które można założyć. Jest zapisywany przy pierwszym starcie serwera, z zestawem startowym (szaty szkolne, szaliki domów, kilka kapeluszy, okulary, rękawice do Zielarstwa i tak dalej). Każdy wpis wskazuje na GearID z gry:

```json
{
  "robe_traditional": { "label": "Traditional School Robe", "slot": "back", "id": "Back_001", "weight": 900 },
  "scarf_house": { "label": "Striped House Scarf", "slot": "neck", "id": "Neck_001", "weight": 200 }
}
```

Gniazda to `head`, `face`, `neck`, `hands`, `back` (szaty i peleryny), `outfit` (mundurek albo strój pod spodem) i `wand` (*styl* różdżki).

Nie znasz id? Załóż rzecz w grze i wpisz `/wardrobe worn` albo szukaj przez `/gearids scarf`. Potem `/wardrobe add neck Neck_014 Woollen Scarf` sam dopisze ją do pliku.

Gra czasem dokleja coś na końcu id (`/wardrobe worn` może pokazać `Outfit_002_Basic`). To ta sama rzecz co `Outfit_002` i obie pisownie działają wszędzie. Wszystko, co ktoś nosi, a czego jeszcze nie ma w pliku, dopisuje się samo, z właściwą nazwą z gry („Common Victorian Garb”), więc rzadko będziesz musiał sam coś nazywać.

Możesz też dać dowolnemu przedmiotowi w `items.json` z sb-core pole `gear` (`{ "slot": "head", "id": "Head_015" }`), a stanie się możliwy do założenia. Rzeczy do noszenia nie łączą się w stosy.

## Schowki i ziemia

Stań tam, gdzie chcesz mieć schowek, i wpisz:

```
/stash add gryffindor_trunks 30 personal Your school trunk house=gryffindor stage=student
/stash add ministry_chest 50 shared Evidence locker job=auror
/stash add flat_wardrobe 40 personal Wardrobe stage=adult
```

`personal` znaczy, że każdy dostaje w tym miejscu własny prywatny kufer. `shared` to jedna skrzynia, do której każdy może sięgnąć. `job=` i `house=` zamykają ją dla danej pracy albo domu, a `stage=student` albo `stage=adult` dla uczniów albo dla tych, którzy opuścili już Hogwart (więc kufry w dormitoriach zostają w szkole, a dorosłe schowki są dla dorosłych). Łącz je, jak chcesz. Nazwa to to, co wpiszesz na końcu, nic nie jest do niej dodawane. `/stash list` pokazuje schowki, `/stash remove <id>` usuwa jeden (zawartość jest zachowywana, więc postawienie go z powrotem z tym samym id przywraca wszystko).

Schowki są w bazie (`sb_stashes` i `sb_stash_items`). Pierwsza zmiana w kufrze zapisuje się od razu, następne razem po około 750 ms, żeby każde pole nie wymagało osobnego zapisu. Przy zatrzymaniu zasób zapisuje wszystko, co czeka. Przy wylogowaniu zapisuje twoje kufry i zwalnia pamięć. Rzeczy na ziemi znikają po `ground.minutes` minutach bez dotykania lub przy restarcie serwera.

## Obrazki przedmiotów {#item-pictures}

Dla każdego przedmiotu torba próbuje, w tej kolejności:

1. `images/<item>.png` w folderze tego zasobu (wrzuć tam własne, są ignorowane przez git)
2. `image` przedmiotu z `items.json`. `cdn:items/drinks/wy_bottle_of_butterbeer.webp` znaczy „z CDN-u z ikonami”
3. dla ubrań pasujący obrazek z CDN-u z ikonami, wybrany po GearID, płci i domu
4. nasza własna mała ikonka konturowa dla danego gniazda albo rodzaju przedmiotu

Obrazki pochodzą z **[hogwarts-icons](https://github.com/denizwp/hogwarts-icons) autorstwa [denizwp](https://github.com/denizwp)**. Ogromne dzięki za zebranie ich i za zgodę na użycie. Są wczytywane prosto z ich CDN-u, gdy torba się otwiera, i nic nie jest kopiowane do tego repo. Ustaw `icons.cdn` na `""`, jeśli wolisz ich nie używać (albo skieruj go na własny mirror).

## Config

`config/inventory.json`:

| Ustawienie | Domyślnie | Co robi |
| --- | --- | --- |
| `maxWeight` | `25000` | Ile postać może unieść, w gramach. `0` znaczy bez limitu. Noszone ubrania się nie liczą. |
| `hotbar` | `5` | Ile pierwszych miejsc w torbie tworzy pasek skrótów (od 0 do 10). |
| `gearStats` | `false` | `false`: ubrania są tylko na wygląd. `true`: zachowują statystyki i cechy z gry. |
| `blockGameMenus` | `true` | Wyszarza strony Ekwipunku i Wyposażenia samej gry. |
| `mirrorLight` | `1.8` | Jak jasno twoja postać jest oświetlona w Zwierciadle. `1` to studyjne światło samej gry. |
| `takeWornClothes` | `true` | Przy pierwszym wczytaniu postaci zamienia to, co ma na sobie, w przedmioty. |
| `giveReach` | `400` | Jak blisko trzeba być, żeby coś komuś przekazać, w cm. |
| `stashReach` | `250` | Domyślny zasięg schowków stawianych przez `/stash`, w cm. |
| `icons.cdn` | `"https://cdn.tools.deniz.cyou/icons/"` | Skąd wczytują się obrazki przedmiotów. `""` to wyłącza. |
| `ground.enabled` | `true` | Pozwala upuszczać rzeczy na ziemię. |
| `ground.reach` | `250` | Jak blisko musi być stos, żeby go widzieć, w cm. |
| `ground.minutes` | `30` | Po tym czasie nieruszane stosy znikają. |
| `ground.slots` | `30` | Ile mieści się w jednym stosie. |

## Komendy

| Komenda | Kto | Co robi |
| --- | --- | --- |
| `/inventory` | wszyscy | Otwiera torbę (I też). |
| `/give <id> <slot> [count]` | wszyscy | Przekazuje coś komuś w pobliżu. |
| `/stash add\|remove\|list` | `admin.stashes` | Stawia, usuwa i wypisuje kufry i skrzynie. |
| `/gearids [filter]` | `admin.items` | Identyfikatory ubrań z gry. |
| `/wardrobe add <slot> <GearID> <label>` | `admin.items` | Sprawia, że coś da się założyć. |
| `/wardrobe worn` | `admin.items` | To, co masz teraz na sobie, jako GearID. |
| `/wardrobe check` | `admin.items` | Zakłada ci ponownie ubrania z torby i mówi na czacie dokładnie, czego gra odmówiła. |

## Dla twórców

Wszystko, co dodasz przez `player.items.add` albo `sb.items.define`, samo pojawia się w torbie. Ruchy na poziomie miejsc też są na graczu: `player.items.at(slot)`, `take(slot, count)`, `put(item, slot)` i `move(from, to, count)` (zobacz [API gracza](/api/player#items)).

Jeśli potrzebujesz samej torby, eksportuje to:

```ts
const inv = Imports('sb-inventory');

inv.equipment(player);              // { back: 'robe_traditional', neck: 'scarf_house' }
inv.equip(player, 12);              // put on what's in satchel slot 12
inv.unequip(player, 'head');        // back into the satchel
inv.weight(player);                 // grams

// A stash your resource opens itself, like a Gringotts vault or a shop's back room
inv.defineStash({ id: 'vault_713', label: 'Vault 713', personal: true, slots: 20 });
await inv.openStash(player, 'vault_713');
inv.closeStash(player, 'vault_713'); // when they walk away from the counter

inv.refresh(player);                // your resource changed their satchel: show it if it's open
await inv.flush();                  // write every trunk that's waiting to be saved
```

`refresh(player)` odświeża otwartą torbę, gdy twój zasób zmienia jej zawartość w sposób dla niej niewidoczny. `flush()` zapisuje oczekujące zmiany, zanim samodzielnie odczytasz `sb_stash_items`.

### Tworzenie własnego ekranu torby

Strona korzysta z wywołań `sb-inventory:open`, `move`, `quick`, `use`, `unequip`, `give`, `drop`, `destroy`, `side`, `sort`, `takeAll`, `stow`, `close`. Otwarcie z `{ diff: true }` zwraca po każdej czynności tylko zmiany (`delta`). Dopóki ekran jest otwarty, serwer wysyła też `inventory:delta` przy zmianach we wspólnej skrzyni lub wpływie pieniędzy. Bez tej opcji starsze ekrany nadal otrzymują pełny `view`. Przy zamknięciu wyślij `close`, aby zatrzymać aktualizacje.
