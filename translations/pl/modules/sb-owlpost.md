---
source: c57516f714
---

# sb-owlpost

<div class="api-meta"><span class="tag server">Serwer</span><span class="tag client">Klient</span></div>

Sowy przenoszą listy i paczki między postaciami, nawet gdy adresata nie ma w grze.

Sowia poczta wymaga działających modułów `sb-core` i `sb-ui`. Dodaj `sb-inventory` do obsługi paczek i `sb-3rdeye`, aby udostępnić skrót w każdej placówce.

Naciśnij **P** lub wpisz `/owl` albo `/letters`, aby otworzyć sowią pocztę. Uczniowie i absolwenci mogą czytać i pisać z dowolnego miejsca. Klawisz zmienisz w ustawieniach sterowania.

Wpisz `/me`, aby sprawdzić swój numer obywatela. Podpowiedzi obejmują tylko osoby, z którymi zdarzyło ci się wymieniać listy.

Możesz zaadresować list numerem obywatela, nawet jeśli adresata nie ma w grze. Możesz też wpisać imię i nazwisko postaci obecnej w grze lub osoby z zachowanych listów. Pisownia musi się zgadzać, ale wielkość liter nie ma znaczenia. Jeśli pasują dwie osoby, użyj numeru z dokumentów adresata. Przycisk **Odpowiedz** wpisuje numer nadawcy jako adres odpowiedzi.

Wysłanie listu kosztuje 3 sykle z sakiewki. W placówce sowiej poczty możesz dołączyć do czterech stosów przedmiotów z torby. Za przesyłkę z paczką płacisz 12 sykli zamiast opłaty za sam list. Aby odebrać paczkę, zrób w torbie miejsce na całą zawartość, otwórz list w dowolnym miejscu i wybierz **Odbierz paczkę**. Zrób to przed usunięciem listu.

Podczas gry sowa powiadamia cię o każdej przesyłce. Po powrocie jeden komunikat podaje liczbę nieprzeczytanych listów. Gdy masz już 50 listów, najstarszy przeczytany list bez paczki ustępuje miejsca nowemu. Jeśli nie ma takiego listu, nadawca zachowuje pieniądze i przedmioty.

## Komendy

| Komenda | Uprawnienie | Działanie |
| --- | --- | --- |
| `/owl` | Każdy w grze | Otwiera sowią pocztę. |
| `/letters` | Każdy w grze | Działa tak samo jak `/owl`. |
| `/owlpost add <label>` | `admin.owlpost` | Tworzy placówkę w miejscu, w którym stoisz. |
| `/owlpost remove <id>` | `admin.owlpost` | Usuwa placówkę dodaną przez administrację w grze. |
| `/owlpost list` | `admin.owlpost` | Wyświetla wszystkie placówki i ich identyfikatory. |

## Zakładanie placówki

**Domyślnie nie ma żadnych placówek.** Nadaj administracji uprawnienie `admin.owlpost` do zarządzania nimi.

- Stań przy okienku i wpisz `/owlpost add West Tower`.
- Wpisz `/owlpost list`, aby zobaczyć nazwy i identyfikatory.
- Użyj `/owlpost remove <id>`, aby usunąć placówkę dodaną przez administrację w grze.

Placówki dodane przez administrację są zapisywane w bazie danych. Pojawiają się obok placówek z pliku `config/owlpost.json`. Jeśli chcesz usunąć placówkę z konfiguracji, edytuj ten plik. Komendy administracji go nie zmieniają.

## Ustawienia

| Opcja | Domyślnie | Działanie |
| --- | --- | --- |
| `postage.letter` | `"3s"` | Opłata za list bez paczki. |
| `postage.parcel` | `"12s"` | Opłata za list z paczką. |
| `limits.subject` | 60 | Maksymalna liczba znaków w temacie. |
| `limits.body` | 1200 | Maksymalna liczba znaków w treści listu. |
| `limits.inbox` | 50 | Liczba listów na postać, po której trzeba zrobić miejsce na nowe. |
| `limits.perMinute` | 4 | Liczba listów, które postać może wysłać w ciągu minuty. |
| `office.radius` | 250 | Odległość od okienka w centymetrach. |
| `parcel.maxStacks` | 4 | Maksymalna liczba stosów z torby, które może unieść sowa. |
| `offices` | `[]` | Placówki zdefiniowane przez właściciela serwera. |

```json
{
  "key": "p",
  "postage": { "letter": "3s", "parcel": "12s" },
  "limits": { "subject": 60, "body": 1200, "inbox": 50, "perMinute": 4 },
  "office": { "radius": 250 },
  "parcel": { "maxStacks": 4 },
  "delivery": {
    "enabled": false,
    "areas": ["Overland"],
    "maxOwls": 8,
    "lifetimeSeconds": 12,
    "cooldownSeconds": 30
  },
  "offices": []
}
```

`key` to domyślny klawisz otwierający sowią pocztę. Jest nim P, ponieważ O otwiera Szkolny terminarz. Klawisz wybrany przez gracza w ustawieniach sterowania ma pierwszeństwo przed tym ustawieniem. Ustaw `0`, aby wysyłka była bezpłatna. Promień podajesz w centymetrach. Każda placówka potrzebuje unikalnego identyfikatora, nazwy, obszaru i współrzędnych. Możesz na przykład zastąpić pustą listę tablicą zawierającą `{ "id": "west", "label": "West Tower", "area": "Overland", "x": 100, "y": 200, "z": 300 }` i wpisać własne współrzędne.

## Prawdziwe sowy (opcjonalnie)

**Wymaga ArcaneMP w wersji 1.20.0 lub nowszej. Funkcji nie sprawdzono jeszcze podczas rzeczywistej rozgrywki.** Domyślnie jest wyłączona. Aby ją wypróbować, skopiuj powyższą sekcję `delivery` do pliku `config/owlpost.json`, ustaw `enabled` na `true` i uruchom zasób ponownie. Istniejące pliki zachowują swoje ustawienia.

Gdy nowy list przychodzi w trakcie gry, sowa może nadlecieć i wylądować obok adresata. Adresat może od razu otworzyć list, nawet jeśli sowa w ogóle nie wyląduje. Nie potrzeba do tego placówki. Osoby w pobliżu widzą przylot sowy, ale ptak nie zdradza, kto napisał list ani co ze sobą niesie. Gracze nie mogą go schwytać. Jeśli w chwili logowania masz nieprzeczytane listy, zobaczysz tylko zwykłe powiadomienie.

| Ustawienie w sekcji `delivery` | Działanie |
| --- | --- |
| `areas` | Dokładne identyfikatory map, na których mogą pojawiać się sowy. Zacznij od mapy `Overland`. Zanim dodasz inne obszary, sprawdź trasy lotu w pobliżu ścian, sufitów i zboczy. Pusta lista wyłącza loty wszędzie. |
| `maxOwls` | Maksymalna liczba sów przylatujących jednocześnie na całym serwerze, wliczając ptaki, które za chwilę się pojawią. Domyślna wartość to 8. |
| `lifetimeSeconds` | Domyślnie sowa znika po około trzech sekundach od lądowania, ale nie później niż 12 sekund od pojawienia się. |
| `cooldownSeconds` | Minimalny odstęp między przylotami do tej samej postaci, zwykle 30 sekund. Ustaw 0, aby wyłączyć opóźnienie. |

Jedną postać może odwiedzić tylko jedna sowa naraz. Kolejne listy docierają jak zwykle, a następne sowy nie ustawiają się w kolejce. Sowa odlatuje, gdy adresat za bardzo się oddali, zmieni lokację lub się wyloguje. Na starszych serwerach i tych, które nie obsługują latających sów, poczta działa jak dotychczas.

## API serwera

```ts
import { getOwlPost } from '@spellbox/sdk';

const post = getOwlPost();
if (post) {
  const result = await post.send({
    from: { name: 'Ministry' }, to: player.citizenId,
    subject: 'Your licence', body: 'Your licence is ready for collection.'
  });
  if (!result.ok) console.warn(result.reason);
  const unread = await post.unread(player.citizenId);
}
```

Eksport `owlPost` przyjmuje identyfikator adresata, treść, opcjonalny temat i opcjonalnego nadawcę (numer obywatela lub `{ name }`). Pomiń nadawcę, aby list wysłała **Placówka sowiej poczty**. Tylko postać może otrzymać odpowiedź. Opcjonalne pole `items` przyznaje przedmioty opisane przez `{ name, count, metadata? }`. Korzystaj wyłącznie z zaufanych danych serwera. Poczta systemowa pomija opłatę, sprawdzenie obecności w placówce i limit wysyłki gracza. Nadal obowiązują ograniczenia długości tekstu i liczby stosów. List systemowy może przekroczyć limit skrzynki, gdy nie ma przeczytanego listu do usunięcia.

Wspólna magistrala emituje `owlpost:sent(fromIdOrNull, toId, letterId)` po zapisaniu listu oraz `owlpost:delivered(toId, unreadCount)` przy dostarczeniu go w grze lub powiadomieniu przy wczytaniu postaci.

## Trwałość danych

Sowia poczta pobiera przedmioty i zleca zapis postaci przed zapisaniem paczki. Przy odbiorze najpierw rezerwuje wiersz, potem dodaje przedmioty i zapisuje postać po zatwierdzeniu odbioru. Nieudane przekazanie cofa częściowe zmiany. Zapis postaci i transakcja listu to odrębne operacje. Awaria między nimi może spowodować utratę przedmiotów. Jeśli zapis postaci się nie powiedzie i rdzeń ponowi go później, na dysku może pozostać starszy stan torby. Twórz wspólną kopię zapasową tabel postaci i sowiej poczty.
