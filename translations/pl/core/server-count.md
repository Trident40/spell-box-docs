---
source: b258fa1f72
---

# Licznik serwerów

Odznaka na stronie głównej i w README liczy serwery, na których działa Spell-Box. Oto dokładnie, jak powstaje ta liczba i jak się z niej wypisać.

## Co jest wysyłane

Mniej więcej dwa razy dziennie `sb-core` wysyła do licznika jedną małą wiadomość:

```json
{ "id": "3f9c0a7e5b1d48c2a6e0f4b9d2c7183a", "v": "0.2.28", "p": "11-50" }
```

| Pole | Co to jest |
| --- | --- |
| `id` | Losowy identyfikator tworzony przy pierwszym starcie `sb-core`, zapisany w `resources/sb-core/data/install-id`. Nie jest oparty na niczym z twojego serwera, więc nie da się go do niego przypisać. |
| `v` | Twoja wersja Spell-Box. |
| `p` | Mniej więcej, ilu graczy jest teraz na serwerze: `0`, `1-10`, `11-50`, `51-100`, `101-250` albo `250+`. Nigdy dokładna liczba, nigdy kto. |

To wszystko. Żadnej nazwy serwera, adresu, nicków graczy, configu ani niczego z bazy danych. Licznik nie przechowuje też adresów IP. Każdy identyfikator jest po prostu zapominany, gdy milczy przez mniej więcej dobę, więc liczba oznacza „serwery widziane w ciągu ostatniej doby”.

Pierwsza wiadomość wychodzi kilka minut po starcie, potem mniej więcej co 12 godzin. Jeśli licznik jest nieosiągalny, nic się nie dzieje i nic nie trafia do logów powyżej poziomu debug. Twój serwer nigdy na niego nie czeka.

## Wypisanie się

Jedna linijka w `resources/sb-core/config/core.json`:

```json
"counter": { "enabled": false }
```

Zrestartuj `sb-core` i licznik się wyłączy. Gdy jest włączony, konsola mówi o tym raz przy starcie, więc nigdy nie jest to niespodzianka.

Możesz w każdej chwili usunąć `data/install-id`. Następnym razem powstanie nowy losowy identyfikator.

## Podgląd liczb

Każdy może zajrzeć na [stronę z licznikiem na żywo](https://spellbox-stats.spellbox.workers.dev/), z wersjami i rozmiarami serwerów. Dla kodu:

- [`/count.json`](https://spellbox-stats.spellbox.workers.dev/count.json) podaje liczbę serwerów oraz ile z nich działa na każdej wersji i w każdym przedziale graczy.
- [`/badge`](https://spellbox-stats.spellbox.workers.dev/badge) to odznaka w formacie, który czyta [shields.io](https://shields.io/badges/endpoint-badge).

Podział na wersje pomaga zdecydować, jak długo wspierać starsze wydania.
