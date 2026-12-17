---
source: 47a1ef1a2a
---

# sb-billboards

<div class="api-meta"><span class="tag server">Serwer</span><span class="tag client">Klient</span></div>

Stawiaj własne szyldy, plakaty, ogłoszenia i tablice na żywo w dowolnym miejscu świata. Tylko dla administracji.

Stawianie tablicy przypomina budowanie w grze survivalowej: otwierasz panel, wybierasz, co ma być na tablicy, klikasz **Place in the world**, a za twoim celownikiem podąża świecący złoty kontur. Na ścianach przylega płasko, na podłodze stoi, a z sufitu zwisa. Obracasz ją kółkiem myszy, zmieniasz rozmiar, podsuwasz w górę albo w dół, klikasz i już wisi dla wszystkich. Podczas celowania widzisz też prawdziwy model z obrazkiem już na nim (ten widzisz tylko ty).

Pod spodem każda tablica to model, który serwer spawnuje dla wszystkich, a gra każdego gracza maluje na nim obrazek przez API `Billboards` z ArcaneMP (1.18.2+). Materiał zachowuje oświetlenie samej gry, więc tablica wygląda, jakby zawsze tam była.

<figure>
  <img src="/img/billboard-placing.jpg" alt="Stawianie tablicy: pasek sterowania" loading="lazy">
  <figcaption>Stawianie tablicy. Pasek mówi, do czego jest przyczepiona i jak jest duża.</figcaption>
</figure>

## Co może pokazywać tablica

| Rodzaj | Co to jest | Formaty |
| --- | --- | --- |
| **Projekt** | Jedna z wbudowanych tablic, wypełniana w panelu: Ogłoszenie, List gończy, Szyld sklepu, Pierwsza strona Proroka Codziennego, Tabela Pucharu Domów (na żywo). Są animowane (blask świecy na pergaminie, złote liście łapiące światło, ruchome zdjęcia, piasek przesypujący się w klepsydrach domów). Odznacz *Animated*, jeśli chcesz statyczną. | - |
| **Link do obrazka** | Twój własny obrazek z sieci, przez link. Linki do stron Imgura też działają (przy albumie otwórz obrazek i skopiuj jego własny link). | PNG, JPEG, **GIF (animowany)**, WebP, SVG, AVIF, BMP. Imgurowe `.gifv` i krótkie klipy `mp4`/`webm` odtwarzają się bez dźwięku w pętli. |
| **Obrazek z serwera** | Plik w `sb-billboards/images/` na twoim serwerze. Po dodaniu zrestartuj zasób. | PNG, JPEG, BMP (to wczytuje gra jako zwykłą teksturę, więc tu bez animowanych GIF-ów: do nich użyj linku do obrazka) |
| **Strona WWW** | Dowolna strona `https://`, rysowana na żywo. Nikt nie może w nią klikać. | Cokolwiek robi strona |

<figure>
  <img src="/img/billboard-designs.jpg" alt="Pięć wbudowanych projektów tablic" loading="lazy">
  <figcaption>Wbudowane projekty: Ogłoszenie, List gończy, Prorok Codzienny, Szyld sklepu i Puchar Domów na żywo.</figcaption>
</figure>

Kształt obrazka ma znaczenie: obrazek 2:1 na szyldzie 2:1 wygląda dobrze, kwadratowy zostanie przycięty (albo dostanie pasy po bokach, jeśli wybierzesz *Whole picture*).

## Modele tablic (przeczytaj najpierw)

Tablica potrzebuje modelu z gry, który może nosić obrazek: szyldu, obrazu, plakatu. Spell-Box nie dostarcza żadnych ścieżek do modeli, bo wolę, żebyś wybrał takie, które naprawdę istnieją w twojej wersji, niż ufał zgadywaniu. To zajmuje dziesięć sekund:

1. `/billboard` → **Models** → **Pick from the world**.
2. Wyceluj w szyld albo obraz, który jest częścią świata (niebieska ramka pokazuje, co złapałeś), i kliknij.
3. Nadaj mu nazwę i kliknij **Save model**.

Spell-Box odczytuje model i jego rozmiar z gry i zgaduje, w którą stronę jest zwrócony. Jeśli postawiona tablica wyjdzie tyłem do przodu, kliknij **Flip** przy modelu; jeśli obrazek się nie pokazuje, spróbuj innych nazw tekstur (`Diffuse Map` na szyldach, `Diffuse` na obrazach) albo slotu 1. Poprawienie modelu przesuwa każdą tablicę, która go używa, więc nigdy nie musisz ich stawiać od nowa.

<figure>
  <img src="/img/billboard-model.jpg" alt="Edycja modelu tablicy" loading="lazy">
  <figcaption>Model wybrany ze świata. Flip naprawia taki, który wychodzi tyłem do przodu.</figcaption>
</figure>

Możesz też wpisać modele do `config/billboards.json`, jeśli chcesz je mieć w kontroli wersji.

## Sterowanie podczas stawiania

| Klawisz | Co robi |
| --- | --- |
| Lewy przycisk myszy / Enter | Stawia tablicę |
| Shift + lewy przycisk myszy | Stawia tablicę i zaczyna stawiać kolejną taką samą |
| Kółko myszy, Q / E | Obrót (przytrzymaj Shift dla 1°) |
| Z / X | Mniejsza / większa |
| R / F | W górę / w dół (Shift dla 1 cm) |
| G | Przyciąganie do powierzchni wł./wył. (wyłączone trzyma ją w powietrzu przed tobą) |
| T | Resetuje obrót i wysokość |
| Przytrzymaj Alt | Chodzenie bez wychodzenia z narzędzia |
| Prawy przycisk myszy / Backspace | Anuluj |

Podczas stawiania twoja postać się nie rusza ani nie rzuca zaklęć (kamera dalej tak), więc kliknięcia nie posyłają czarów w ścianę.

## Panel

`/billboard` go otwiera. **Boards** to lista wszystkiego, co wisi, od najbliższych, z opcjami Edit, Move i Take down. **New board** to miejsce, gdzie ją wypełniasz i widzisz na żywo, zanim zawiśnie. **Models** to lista modeli, których tablice mogą używać.

<figure>
  <img src="/img/billboard-panel.jpg" alt="Panel tablic" loading="lazy">
  <figcaption>/billboard: wszystkie tablice, od najbliższych.</figcaption>
</figure>

<figure>
  <img src="/img/billboard-edit.jpg" alt="Edycja tablicy z podglądem na żywo" loading="lazy">
  <figcaption>Edycja tablicy, z podglądem na żywo po prawej.</figcaption>
</figure>

## Komendy

| Komenda | Kto | Co |
| --- | --- | --- |
| `/billboard` (także `/billboards`, `/bb`) | `admin.billboards` | Otwiera panel. Najpierw spójrz na tablicę, a otworzy się od razu na niej. |
| `sbbillboards list` | konsola serwera | Wszystkie tablice z ich id |
| `sbbillboards remove <id>` | konsola serwera | Zdejmuje jedną |

Rola `admin` ma już `admin.*`, więc admini to mają.

## Config

`config/billboards.json` (zapisywany z wartościami domyślnymi przy pierwszym starcie):

| Ustawienie | Domyślnie | Co robi |
| --- | --- | --- |
| `maxBoards` | `200` | Maksymalna liczba tablic na serwerze. Gra każdego gracza rysuje najwyżej 256 własnych tekstur, licząc wszystkie zasoby. |
| `allowImageLinks` | `true` | Administracja może używać obrazków z linków. |
| `allowUrls` | `true` | Administracja może wieszać na tablicach zewnętrzne strony WWW. |
| `streamRange` | `30000` | Gracze w tej odległości (cm) dostają model tablicy. |
| `drawDistance` | `20000` | Poza tą odległością (cm) gracze przestają rysować tablicę. `0` nigdy nie przestaje. |
| `webRange` | `3000` | Tablice na żywo (projekty, linki do obrazków, strony WWW) działają tylko dla graczy w tej odległości (cm). Każda tablica na żywo to mała przeglądarka w tle, więc nie przesadzaj. Obrazki z serwera to ignorują. |
| `collision` | `true` | Gracze wpadają na tablice. |
| `ghostMesh` | `true` | Podczas celowania pokazuje stawiającemu prawdziwy model, a nie tylko kontur. |
| `houseCupSeconds` | `60` | Jak często tablice Pucharu Domów sprawdzają wyniki. `0` to wyłącza. |
| `models` | `{}` | Modele tablic po nazwie: `{ "mesh", "slot", "parameter", "size": { "width", "height", "depth" }, "pivotUp", "faceYaw", "material"? }` |

Tablice i modele wybrane w grze siedzą w bazie danych (`sb_billboards`, `sb_billboard_models`). Pełna dokumentacja configu jest na [stronie configu](/reference/config#billboards-json).

## Dla twórców

Inne zasoby też mogą stawiać tablice, zmieniać je i zdejmować. Zobacz [API tablic](/api/billboards).
