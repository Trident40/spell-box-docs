---
source: 5fa2de6493
---

# sb-characters

<div class="api-meta"><span class="tag server">Serwer</span><span class="tag client">Klient</span></div>

Wybór i tworzenie postaci. Po wejściu lub wpisaniu `/logout` widzisz karty postaci na pełnym ekranie z zaznaczoną ostatnio używaną. Wybierz strzałkami, cyframi, Home/End lub myszą. Aby usunąć postać, naciśnij ✕ lub `Delete` i powtórz w ciągu czterech sekund. Tworzenie ma cztery etapy. Po danych, wyglądzie i Przydziale przychodzi list z Hogwartu albo z Ministerstwa, jeśli serwer pozwala starszym uczniom pominąć szkołę.

<figure>
  <img src="/img/character-select.jpg" alt="Wybór postaci" loading="lazy">
  <figcaption>Wybór postaci.</figcaption>
</figure>

## Lustro

Na etapie **Twój wygląd** środek ekranu staje się dużym lustrem. Kamera pokazuje każdą zmianę na postaci na żywo. Przeciągnij lub przytrzymaj `Q` / `E`, aby ją obrócić, przewiń od całej sylwetki do zbliżenia twarzy albo wybierz *Zaskocz mnie*. Przycisk *Cofnij* (lub `Ctrl+Z`) cofa do 40 zmian. *Zacznij od nowa* przywraca pierwotny wygląd.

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

Zależnie od ustawienia `sorting` w [`school.json`](/reference/config#school-json) na etapie **Ceremonia Przydziału** zobaczysz decyzję Tiary Przydziału, jej pytania, cztery domy do wyboru lub informację, że profesor osobiście przydzieli cię do domu. Potem przychodzi list. *Przyjmij i zacznij* prowadzi prosto do wyboru miejsca pobudki bez ponownego kliknięcia karty.

Przy ustawieniu `"sorting": "quiz"` Tiara zadaje po jednym pytaniu. Kliknij odpowiedź lub naciśnij klawisz z jej numerem. Przycisk *Wstecz* przenosi do poprzedniego pytania. Po ostatniej odpowiedzi Tiara chwilę się zastanawia i ogłasza nazwę domu. Jeśli chcesz spróbować ponownie przed otrzymaniem listu, wybierz *Załóż Tiarę jeszcze raz*.

<figure>
  <img src="/img/sorting-quiz.jpg" alt="Jedno z pytań Tiary Przydziału" loading="lazy">
  <figcaption>Tiara ma kilka pytań.</figcaption>
</figure>

<figure>
  <img src="/img/sorting-verdict.jpg" alt="Tiara Przydziału ogłasza nazwę domu" loading="lazy">
  <figcaption>Niech będzie…</figcaption>
</figure>

W [`sorting.json`](/modules/sb-school#the-sorting-hat-s-questions) ustalasz pytania i wskazujesz, którym domom sprzyja każda odpowiedź.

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

Dla każdej postaci zaznaczone jest ostatnie miejsce pobudki. Cyfry wybierają od razu, Backspace lub Esc wraca do postaci. Przy jednej możliwości ekran jest pomijany. Osoby przetrzymywane przez [sb-auror](/modules/sb-auror) w celi lub Azkabanie wracają prosto do celi. Widać tylko płomienie Fiuu, które gra odnajdzie na mapie.

Gra ustawia postać na podłodze tuż pod wybranym punktem i przytrzymuje ją tam do wczytania pomieszczenia. Dzięki temu działają też miejsca wysoko w zamku, na przykład w dormitorium, wieży czy pokoju wspólnym. Kto wylogował się na miotle, spada na ziemię bez obrażeń.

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

`sb-core` i `sb-school` odpowiadają za miejsca, sprawdzanie imion, dom i zapis. Ten zasób tylko pokazuje ekrany i przekazuje wybory, więc łatwo go przepisać, jeśli chcesz zmienić wygląd.

Jeśli zostawiasz skrypt klienta i wymieniasz tylko stronę, lustro korzysta z trzech dodatkowych komunikatów. Strona wysyła `creatorUndo` i `creatorReset`. Klient odpowiada `creatorHistory` (`{ undo, changed }` określa liczbę zmian do cofnięcia i to, czy wygląd się zmienił), żeby można było włączyć przyciski.

Lista postaci pozostaje w pamięci podręcznej na tym ekranie przez 30 sekund i znika przy każdej zmianie. Miejsca pobudki są pobierane raz, więc wybór nie wymaga trzykrotnego odczytu tych samych wierszy. Zobacz [Zastępowanie wbudowanego modułu](/build/replacing-a-module).
