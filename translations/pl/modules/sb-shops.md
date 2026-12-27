---
source: 6bc6db8e11
---

# sb-shops

<div class="api-meta"><span class="tag server">Serwer</span><span class="tag client">Klient</span></div>

Lady sklepowe, do których gracze podchodzą i wydają galeony. Są trzy rodzaje:

- **Sklepy Ministerstwa.** Stawia je administracja i zapełnia półki z cennika. Towar nigdy się nie kończy, a monety znikają z ekonomii, więc nadają się do podstaw: słodyczy, pergaminu, jednego czy dwóch Eliksirów Wiggenweld.
- **Sklepy branżowe.** Prowadzi je praca z `jobs.json` (Apteka, Pod Trzema Miotłami, Wytwórca różdżek). Każdy w tej pracy wystawia towar ze swojej torby, wyższe stopnie ustalają ceny, a szef zgarnia utarg. Na karcie **Personel** przy ladzie szef zatrudnia, awansuje, degraduje i zwalnia na tych samych zasadach co na stronie `/boss` w sb-jobs.
- **Sklepy z aktem własności.** Puste lokale z aktem własności na sprzedaż. Kto go kupi, zostaje **Właścicielem**: wystawia towar, ustala ceny, zatrudnia własny personel i trzyma kasę. Może przekazać akt komuś innemu za opłatą albo odsprzedać go Ministerstwu.

Każda sprzedaż w sklepie branżowym albo z aktem trafia do kasy sklepu, pomniejszona o opłatę handlową Ministerstwa (domyślnie 5%). Kasa ma swój rejestr, więc właściciel widzi, kto co sprzedał i kto wyjął pieniądze.

## Przy ladzie

Przytrzymaj lewy Alt i spójrz na ladę (sb-3rdeye) albo stań przy niej i wpisz `/shop`.

| Opcja | Kto ją widzi |
| --- | --- |
| Obejrzyj półki | Wszyscy (oprócz pustych lokali) |
| Sprzedaj sklepowi | Wszyscy, gdy sklep coś skupuje |
| Zaplecze | Personel sklepu i administracja z `admin.shops` |
| Przeczytaj akt | Wszyscy, w lokalach na sprzedaż |

Strona lady ma zakładki na wszystko, co wolno ci robić: **Półki** (koszyk, płatność z sakiewki albo ze skrytki u Gringotta), **Skupujemy**, **Zaplecze** (towar z torby, ceny, lista „skupujemy”, tabliczka Otwarte/Zamknięte), **Kasa**, **Personel** i **Akt**.

Ceny widać w złotych galeonach, srebrnych syklach i brązowych knutach. Pole ceny pokazuje wpisaną kwotę („5 galeonów, 3 sykle”) przed zapisem.

Kliknij towar, by dodać sztukę do koszyka, z Shift dodasz pięć, prawym przyciskiem odłożysz jedną. Każdy wiersz ma **−** / **+** i pole ilości. Koszyk pokazuje, ile zostanie lub zabraknie. Karta **Skupujemy** ma taki sam wybór z przyciskiem **Wszystko**, a przycisk sprzedaży pokazuje wypłatę.

Klawisze od `1` do `6` zmieniają karty, `/` przeszukuje półki, a `Esc` zamyka ladę. Wszyscy przy ladzie od razu widzą zmiany po zakupach, sprzedaży i dostawach.

<figure>
  <img src="/img/shop-shelves.jpg" alt="Lada: półki i koszyk" loading="lazy">
  <figcaption>Lada. Napełnij koszyk i zapłać z sakiewki albo ze skrytki.</figcaption>
</figure>

<figure>
  <img src="/img/shop-stock.jpg" alt="Zaplecze: towar z twojej torby" loading="lazy">
  <figcaption>Zaplecze. Wystaw rzeczy ze swojej torby i ustal ceny.</figcaption>
</figure>

## Kto co może

| | Pomocnik | Sklepikarz | Kierownik | Właściciel / szef |
| --- | --- | --- | --- | --- |
| Wystawiać towar na półki i go zdejmować | ✓ | ✓ | ✓ | ✓ |
| Ustalać ceny i listę „skupujemy”, przekręcać tabliczkę | | ✓ | ✓ | ✓ |
| Widzieć kasę i jej rejestr, wpłacać pieniądze | | | ✓ | ✓ |
| Zatrudnianie, awans, degradacja, zwolnienie (niższe stopnie) | | | ✓ | ✓ (szefowie branżowi przez sb-jobs) |
| Wyjmować pieniądze z kasy, przekazywać albo sprzedawać akt | | | | ✓ |

W sklepach branżowych stopnie pochodzą z pracy: stopień 0 to pomocnik, wyższe stopnie to sklepikarze, a stopień z `isBoss` to szef. Administracja z `admin.shops` może zarządzać półkami i personelem każdego sklepu, ale nie może nikomu opróżnić kasy.

Nowi zaczynają na stopniu Pomocnik i muszą przyjąć ofertę. Każdy może złożyć wypowiedzenie na karcie Personel. W sklepach branżowych pomocnicy widzą listę tylko do odczytu i własny przycisk rezygnacji.

Każda sprzedaż, wypłata i zmiana aktu własności zapisuje się z wpisem księgowym w jednej transakcji. Kasa i historia są zgodne. Na akt może być otwarta jedna oferta.

<figure>
  <img src="/img/shop-till.jpg" alt="Kasa i jej rejestr" loading="lazy">
  <figcaption>Kasa. Każda sprzedaż, opłata i to, kto wyjął pieniądze.</figcaption>
</figure>

## Sprzedawanie sklepowi

Przez listę „skupujemy” podpina się wytwarzanie i warzenie: ktoś warzy dziesięć Eliksirów Edurus, sprzedaje je Aptece po oferowanej cenie, a Apteka wystawia je na sprzedaż. Sklep płaci ze swojej kasy (sklepy Ministerstwa płacą z powietrza), a każda pozycja może mieć limit („chcą 10”) albo przyjmować dowolną ilość.

<figure>
  <img src="/img/shop-deed.jpg" alt="Akt własności sklepu na sprzedaż" loading="lazy">
  <figcaption>Pusty lokal. Przeczytaj akt i jest twój za podaną na nim cenę.</figcaption>
</figure>

## Komendy

| Komenda | Kto |
| --- | --- |
| `/shop` | Otwiera ladę, przy której stoisz |
| `/myshops` | Sklepy, w których pracujesz. Kierownicy i wyżej mają dostęp do kasy i personelu z dowolnego miejsca |
| `/shopadmin create` | Stawia sklep tam, gdzie stoisz (pyta o rodzaj, cennik, pracę albo cenę aktu i nazwę) |
| `/shopadmin list`, `open <id>` | Wszystkie sklepy; otwiera zaplecze dowolnego sklepu z dowolnego miejsca |
| `/shopadmin move <id>`, `rename <id> <name>`, `reach <id> <cm>`, `price <id> <amount>` | Zmienia sklep postawiony w grze |
| `/shopadmin setowner <id> <player>`, `evict <id>` | Daje komuś akt albo go odbiera (właściciel dostaje kasę i pełną cenę aktu, półki są czyszczone) |
| `/shopadmin remove <id>` | Usuwa sklep (najpierw eksmituj jego Właściciela) |

Wszystkie komendy `/shopadmin` wymagają uprawnienia `admin.shops`.

## Config

`config/shops.json`. Każde pole jest w [dokumentacji configu](/reference/config#shops-json).

| Ustawienie | Domyślnie | Co robi |
| --- | --- | --- |
| `levy` | `0.05` | Działka Ministerstwa z każdej sprzedaży w sklepach branżowych i z aktem (od 0 do 0.5). `0` ją wyłącza. |
| `deedRefund` | `0.5` | Jaką część ceny aktu Ministerstwo zwraca, gdy Właściciel się wyprzedaje. |
| `maxDeeds` | `1` | Ile aktów może mieć jedna postać. |
| `reach` | `300` | Jak blisko lady trzeba stać, w cm. |
| `maxPrice` | `"10000g"` | Najwyższa możliwa cena czegokolwiek. |
| `maxListings` | `40` | Liczba pozycji na półkach sklepu (i na jego liście „skupujemy”). |
| `defaultDeedPrice` | `"500g"` | Ile kosztuje nowy akt, gdy administracja nie poda ceny. |
| `catalogues` | Miodowe Królestwo, Pod Trzema Miotłami, Scrivenshaft's, Eliksiry J. Pippina | Cenniki dla sklepów Ministerstwa: `{ "label": "...", "items": { "chocolate_frog": "7s" } }`. |
| `shops` | `[]` | Sklepy wpisane do configu zamiast postawionych w grze: `{ "id", "label", "kind", "spot": { "area", "x", "y", "z" }, "catalogue" \| "job" \| "deedPrice", "reach" }`. Użyj `/getloc` przy ladzie, żeby uzyskać położenie. |

Ceny przyjmują galeony, sykle i knuty: `"1g 2s 10k"`, `"7s"` albo zwykłą liczbę galeonów.

Startowe cenniki sprzedają kilka rzeczy, których nie ma w `items.json` z sb-core, więc sb-shops je dodaje: Fasolki Wszystkich Smaków Bertiego Botta, Pieprzne diabełki, Kwasowe lizaki, Wodę skrzelozielową, Butelkę atramentu oraz Eliksiry Edurus i Maxima. Przedmiot o tej samej nazwie w twoim `items.json` zawsze wygrywa.

## Dla twórców

Inne zasoby mogą zapełniać półki, wpłacać do kas, blokować sprzedaż albo zmieniać ceny. Zobacz [API sklepów](/api/shops), gdzie jest eksport `shops`, oraz [dokumentację eventów](/reference/events#shops), gdzie są `shop:purchased`, `shop:sold` i `shop:deedChanged`.

Jeśli tworzysz własną stronę lady, serwer wysyła `shops:refresh` z aktualnym widokiem wszystkim z otwartym sklepem po każdej zmianie półek, kasy lub personelu.
