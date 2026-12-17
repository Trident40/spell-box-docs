---
source: 177fbc0c41
---

# Uprawnienia

Kto może co robić. Są role, role to listy uprawnień, a role nadaje się kontom.

## Jak to się składa

```
an account (SB-7KQ2MX)  ──holds──▶  roles (professor)  ──grant──▶  permissions (school.teach)
```

Uprawnienia należą do **konta**, a nie do postaci. Profesor jest profesorem bez względu na to, jaką postacią akurat gra, a komendy administracji działają też z ekranu postaci.

## Uprawnienia to po prostu nazwy

Uprawnienie to nazwa z kropkami, np. `school.teach` albo `admin.money`. Komenda mówi, którego potrzebuje, i to wszystko.

Role wymieniają uprawnienia, które dają, z dwoma symbolami wieloznacznymi:

| Wzorzec | Pasuje do |
| --- | --- |
| `school.teach` | Dokładnie tego jednego. |
| `school.*` | Wszystkiego, co zaczyna się od `school.` |
| `*` | Wszystkiego. |

## Role w zestawie

W `core.json`:

```json
"permissions": {
  "roles": {
    "owner": ["*"],
    "admin": ["admin.*", "school.*"],
    "headmaster": ["school.*"],
    "professor": ["school.teach", "school.points", "school.exam"],
    "prefect": ["school.points"],
    "moderator": ["admin.panel", "admin.players", "admin.kick", "admin.warn", "admin.dm", "admin.spectate", "admin.teleport", "admin.freeze", "admin.heal", "admin.reports", "admin.notes", "admin.history", "admin.noclip", "admin.ids"]
  },
  "owners": []
}
```

Zmieniaj je, jak chcesz, albo dodawaj własne. Bibliotekarka, która może tylko dawać szlabany, sędzia quidditcha, rola „moderator na okresie próbnym” z połową tego, co ma admin:

```json
"groundskeeper": ["school.points", "creatures.feed"]
```

Każde uprawnienie, które sprawdzają wbudowane moduły, jest na [liście uprawnień](/reference/permissions).

## Nadawanie ról

Z konsoli serwera (do tego musi działać `sb-admin`):

```
sbadmin role add <who> professor
sbadmin role remove <who> professor
```

`<who>` to identyfikator Spell-Box, nazwa konta albo numer sesji kogoś, kto jest online. Role są zapisywane w bazie danych, więc zostają.

### Właściciele

Każdy wpisany w `permissions.owners` zawsze ma rolę `owner`, bez względu na to, co mówi baza danych. To twoja droga powrotu, jeśli kiedyś sam się zablokujesz:

```json
"owners": ["SB-7KQ2MX"]
```

## Role administracji i role szkolne to różne rzeczy

Na tym ludzie się często potykają, więc warto to jasno powiedzieć.

- **Rola** (ta strona) należy do konta i odblokowuje komendy. `professor` to rola.
- **Rola szkolna** należy do *postaci ucznia* i siedzi w jej aktach szkolnych. `prefect`, `head_student` i `quidditch_captain` to role szkolne, nadawane przez `/schoolrole`.

Prefekt to uczeń, któremu wolno odebrać kilka punktów. To rola szkolna i jest opisana na [stronie `sb-school`](/modules/sb-school#prefects).

## W twoim kodzie

Zabezpiecz komendę, podając uprawnienie. Spell-Box sprawdza je, zanim twój handler w ogóle ruszy:

```ts
sb.commands.register('feedhippogriff', { help: '/feedhippogriff', permission: 'creatures.feed' }, (player, args, source) => {
  // only accounts with creatures.feed get here
});
```

Gdzie indziej sprawdź je ręcznie:

```ts
if (!sb.permissions.has(source, 'creatures.feed')) return;
```

A role nadasz albo odbierzesz z kodu:

```ts
await sb.permissions.grant('SB-7KQ2MX', 'professor', 'the headmaster');  // false if the role doesn't exist
await sb.permissions.revoke('SB-7KQ2MX', 'professor');
```

::: tip Wymyślaj własne nazwy uprawnień
Uprawnień nigdzie się nie rejestruje. Wybierz nazwę z prefiksem swojego zasobu (`creatures.feed`), sprawdź ją w kodzie i powiedz właścicielom serwerów, żeby dodali ją do ról, które mają ją dostać. Każdy z `*` już ją ma.
:::

Jeszcze jedna drobnostka: komendy z `permission` nie potrzebują postaci w grze, więc `player` w handlerze może być `undefined`. Użyj argumentu `source`, żeby sprawdzić, kto pyta.
