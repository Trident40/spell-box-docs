---
source: 6717b21bf6
---

# sb-characters

<div class="api-meta"><span class="tag server">Serwer</span><span class="tag client">Klient</span></div>

Wybór i tworzenie postaci. Kiedy ktoś wchodzi na serwer (albo wpisze `/logout`), dostaje pełnoekranową stronę ze swoimi postaciami w formie kart. Może wybrać jedną, usunąć jedną (pyta dwa razy) albo stworzyć nową w czterech krokach: kim jest, jak wygląda, Ceremonia Przydziału i list z Hogwartu. Albo list z Ministerstwa, jeśli twój serwer pozwala dorosłym postaciom pominąć szkołę.

<figure>
  <img src="/img/character-select.jpg" alt="Wybór postaci" loading="lazy">
  <figcaption>Wybór postaci.</figcaption>
</figure>

## Lustro

Krok z wyglądem zamienia środek ekranu w stojące lustro i kieruje kamerę gry na postać gracza, więc każdy wybór od razu widać na niej na żywo. Przeciągnij (albo przytrzymaj `Q` / `E`), żeby ją obrócić, przewiń kółkiem, żeby przejść od całej sylwetki do zbliżenia twarzy, albo kliknij *Zaskocz mnie*.

<figure>
  <img src="/img/looking-glass.jpg" alt="Lustro, wybór fryzury" loading="lazy">
  <figcaption>Wybieranie włosów przed lustrem.</figcaption>
</figure>

To, co da się zmienić, pochodzi z kreatora samej gry, więc nowe opcje pojawiają się same, gdy ArcaneMP je doda:

- **Sylwetka**: ciało i początkowy preset
- **Twarz**, **Cera**, **Oczy**, **Brwi**, **Znamiona**
- **Włosy**: fryzura i kolor, z presetów gry albo dowolny kolor, jaki chcesz
- **Zarost** i **Okulary**
- **Głos**: głos pierwszy lub drugi i wysokość, z przykładową kwestią
- **Ostatnie szlify**: wszystko inne, co oferuje gra

Gotowy wygląd jest wysyłany razem z nową postacią i zapisywany przez `sb-core`. Zobacz [wygląd](/core/characters#looks), żeby dowiedzieć się, jak jest przechowywany i jak go później zmienić.

## Przydział i list

<figure>
  <img src="/img/sorting.jpg" alt="Krok Przydziału" loading="lazy">
  <figcaption>Ceremonia Przydziału.</figcaption>
</figure>

To, co pokazuje krok Przydziału, zależy od `sorting` w [`school.json`](/reference/config#school-json): decyzja Tiary, wybór jednego z czterech domów albo informacja, że profesor przydzieli gracza osobiście. Potem przychodzi list i gracz jest w środku.

<figure>
  <img src="/img/letter.jpg" alt="List z Hogwartu" loading="lazy">
  <figcaption>Z przyjemnością informujemy...</figcaption>
</figure>

## Sceneria

Kiedy ktoś wybiera lub tworzy postać, zostaje przeniesiony w jakieś ładne miejsce: domyślnie do pierwszego Płomienia Fiuu w Dolinie Hogwartu, który zna gra (Zamek Falbarton, potem kilka innych), o złotej godzinie. Gdy wybierze postać, trafia tam, gdzie zdecydował się [obudzić](#waking-up).

Chcesz własne miejsce? Idź tam dowolną postacią i wpisz `/creatorspot` (wymaga uprawnienia `admin.creator`, które mają admini). Zapisuje dokładne miejsce i kierunek, w którym patrzysz, do `config/creator.json`.

## Budzenie się

Po wybraniu postaci gracze decydują, gdzie się obudzą.

<figure>
  <img src="/img/wake-up.jpg" alt="Wybór miejsca, w którym się obudzisz" loading="lazy">
  <figcaption>Gdzie chcesz się obudzić?</figcaption>
</figure>

- **Tam, gdzie skończyłeś.** Spell-Box pamięta, gdzie każda postać była w otwartym świecie. Notuje jej pozycję co kilka sekund, a zapisuje co minutę i przy wyjściu z gry. Lochy i inne mapy nie są zapamiętywane, więc ktoś, kto wyloguje się w środku jednej z nich, budzi się tam, gdzie ostatnio był na zewnątrz.
- **Twój pokój wspólny**, dla uczniów, którzy przeszli już Przydział.
- **Dowolne miejsce, które ustawisz**: Płomień Fiuu po nazwie albo dokładne miejsce. Od razu po instalacji jest to Hogsmeade dla wszystkich i Wielka Sala dla uczniów.

Jeśli jest tylko jeden wybór, ten ekran jest pomijany. Ktoś trzymany w celi albo w Azkabanie przez [sb-auror](/modules/sb-auror) też go pomija, bo wraca do swojej celi. Miejsce z Płomieniem Fiuu pokazuje się tylko wtedy, gdy gra gracza potrafi znaleźć ten Płomień Fiuu na swojej mapie.

Z czatu `/play <slot>` budzi postać tam, gdzie skończyła, a `/play <slot> <where>` wybiera inne miejsce po jego id: `last`, `common_room` albo jedno z twoich, które nie jest Płomieniem Fiuu.

### Ustawianie miejsc

Idź w dane miejsce i wpisz `/spawnspot add <id> <name>`, na przykład `/spawnspot add leaky_cauldron The Leaky Cauldron`. Zapisuje to miejsce i kierunek, w którym patrzysz, do `config/spawns.json`. `/spawnspot list` je pokazuje, a `/spawnspot remove <id>` usuwa jedno z nich. Wymaga uprawnienia `admin.spawns`, które mają admini.

Miejsce można zarezerwować dla uczniów albo absolwentów, dla określonych prac (miejsce w Biurze Aurorów dla `auror`) albo dla kont z danym uprawnieniem. Wszystko jest w [`spawns.json`](/reference/config#spawns-json).

Ostatnie lokalizacje są trzymane w osobnej tabeli, `sb_character_spawns`, jeden wiersz na postać.

## Ustawianie kamery

Lustro stoi na środku ekranu, a kamera kadruje w nim postać. Jeśli za kamerą jest ściana, kamera sama się przysuwa i poszerza obiektyw.

Jeśli twoja postać wygląda nie tak, otwórz kreator w grze i naciśnij `F7`. Przesuwaj suwaki, aż postać ładnie stanie w lustrze, zarówno dla *Cała sylwetka*, jak i *Zbliżenie*, potem kliknij *Kopiuj do creator.json* i wklej wynik do `config/creator.json`. Jest wczytywany przy starcie zasobu.

| Pole | Znaczenie |
| --- | --- |
| `dist` | Jak daleko przed postacią stoi kamera, w cm. |
| `height` | Jak wysoko jest kamera, w cm nad punktem początkowym gracza. |
| `pitch` | Pochylenie, w stopniach. Wartość ujemna patrzy w dół. |
| `fov` | Poziome pole widzenia, w stopniach. Mniej to większe przybliżenie. |
| `shift` | Przesuwa postać na ekranie w lewo (wartość ujemna) albo w prawo, w cm. |

Cały plik jest w [dokumentacji configu](/reference/config#creator-json).

## Komendy

Wszystkie poza `/logout` i `/spawnspot` działają, zanim wybierzesz postać.

| Komenda | Co robi |
| --- | --- |
| `/characters` | Pokazuje listę twoich postaci (i otwiera ekran). |
| `/newchar <first> <last> [male\|female] [mature] [house]` | Tworzy postać z czatu. |
| `/play <slot> [where]` | Gra wybraną postacią, opcjonalnie budząc ją gdzie indziej (`last`, `common_room` albo id miejsca). |
| `/deletechar <slot> confirm` | Usuwa postać na zawsze. |
| `/logout` | Powrót do wyboru postaci. |
| `/creatorspot` | Administracja: używa miejsca, w którym stoisz, jako scenerii ekranu postaci. |
| `/spawnspot add <id> <name>`, `remove <id>`, `list` | Administracja: ustawia miejsca, w których gracze mogą się obudzić. |
| `/sbcheck` | Mówi na czacie, który ekran (jeśli jakiś) ma twoją mysz i klawiaturę. |

## Podmiana na własny

Zasady (sloty, sprawdzanie imion, dom, zapisywanie) siedzą w `sb-core` i `sb-school`. Ten zasób tylko pokazuje ekrany i przekazuje wybory dalej, więc świetnie nadaje się do przepisania, jeśli chcesz inny wygląd. Poradnik jest w [Podmiana wbudowanego modułu](/build/replacing-a-module).
