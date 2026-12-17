---
source: 8f4b31fad1
---

# Konten & Spell-Box-IDs

Es gibt drei IDs in Spell-Box, und es lohnt sich, sie auseinanderzuhalten, denn die falsche zu benutzen ist der klassische Fehler.

| ID | Sieht aus wie | Gehört zu | Hält |
| --- | --- | --- | --- |
| **Spell-Box-ID** | `SB-7KQ2MX` | Dem Konto des Spielers | Für immer |
| **Sitzungsnummer** | `3` | Einem Spieler, der gerade online ist | Bis er geht |
| **Citizen-ID** | `AB12CD34` | Einem Charakter | Für immer |

Ein Konto hat mehrere Charaktere. Ein verbundener Spieler hat eine Sitzungsnummer. So einfach ist das.

## Die Spell-Box-ID

Jeder Spieler hat ein Spell-Box-Konto mit einer festen ID wie `SB-7KQ2MX`. Charaktere, Rollen und alles andere hängen an dieser ID.

Damit redet das Team über einen Spieler, der nicht online ist, und die sollten deine eigenen Ressourcen für alles nutzen, was der *Person* gehört und nicht einem ihrer Charaktere:

```ts
const account = sb.accounts.get(source);
account?.spellboxId;   // "SB-7KQ2MX"
account?.username;     // "nimbus2000", when the login screen is on
account?.sessionId;    // 3
account?.signedIn;     // true once they're past the login screen

player.data.accountId; // the same Spell-Box id, straight off a character
```

## Sitzungsnummern

Jeder, der online ist, bekommt außerdem eine kurze Nummer: 1 für den ersten Spieler, 2 für den nächsten und so weiter. Wenn jemand geht, wird seine Nummer frei und wiederverwendet.

Diese Nummer tippt das Team in Befehle, weil niemand mitten in einer Szene `SB-7KQ2MX` tippen will:

```
/givemoney 3 purse 5g
/points 12 +5 lovely wand work
```

Jeder Spieler sieht seine eigene mit `/id`. Befehle, die einen Spieler erwarten, nehmen entweder die Sitzungsnummer oder eine Spell-Box-ID, und in deinem eigenen Code erledigt `sb.findPlayer(...)` diese Suche für dich (es nimmt auch eine Citizen-ID):

```ts
const target = sb.findPlayer(args[0]);     // "3", "SB-7KQ2MX" or a citizen id -> their character
if (!target) return say('Nobody in play matches that.');
```

Brauchst du die Verbindung statt des Charakters (zum Beispiel bei jemandem, der noch auf dem Login-Bildschirm ist), gibt dir `sb.accounts.resolve(...)` seine `source`.

::: warning Speichere nie eine Sitzungsnummer
Zehn Minuten später ist das jemand anderes. Speichere die Citizen-ID für einen Charakter oder die Spell-Box-ID für ein Konto.
:::

## Der Login-Bildschirm

ArcaneMP beweist bereits, mit welcher Schlüsseldatei ein Spieler beigetreten ist, und das lässt sich übers Netzwerk nicht fälschen. Aber es ist trotzdem eine Datei auf seinem PC. Wer sie kopiert, ist er. Wer sie verliert, verliert seine Charaktere.

Deshalb gehen Spieler mit eingeschaltetem `accounts.login` (standardmäßig an) vor der Charakterauswahl durch ein Vollbild-Login. Dieser Bildschirm ist das Modul [`sb-login`](/modules/sb-login).

- **Erster Besuch:** Kontoname, Passwort und PIN wählen.
- **Jeder Besuch danach:** nur die PIN. Der Server kennt den PC schon.
- **Ein neuer PC oder eine verlorene Schlüsseldatei:** mit Name und Passwort anmelden, und dieser PC wird ab dann wiedererkannt.
- **PIN vergessen:** Das Passwort setzt eine neue.

<figure>
  <img src="/img/login-pin.jpg" alt="Der PIN-Bildschirm" loading="lazy">
  <figcaption>Zurück an einem PC, den der Server kennt: nur die PIN.</figcaption>
</figure>

### Wie es sicher bleibt

- Passwörter und PINs werden als gesalzene scrypt-Hashes gespeichert, nie als Text. Niemand mit Datenbankzugriff kann sie lesen, auch du nicht.
- Falsche Versuche sperren das Konto für `lockMinutes`. Jede weitere Sperre verdoppelt sich, bis zu einem Tag, bis ein Login klappt.
- Ein PC, der viele verschiedene Namen durchprobiert, wird auch gesperrt.
- Wer nicht aufhört, wird gekickt.
- Einfache PINs wie `1234` und `0000` werden abgelehnt.
- Eine Verbindung pro Konto gleichzeitig.
- Bis er angemeldet ist, sieht der Spieler nichts vom Spiel: keine Welt, kein HUD, keine Namensschilder, keine Stimmen.

Alle Zahlen (PIN-Länge, Versuche, Sperrzeit) stehen in [`core.json` unter `accounts`](/reference/config#accounts).

### Ausschalten

Setz `accounts.login` auf `false`, und Spieler gehen direkt zur Charakterauswahl. Sie bekommen trotzdem eine Spell-Box-ID, verknüpft mit ihrem ArcaneMP-Konto, sonst ändert sich also nichts.

Du kannst es später einschalten, ohne etwas zu verlieren. Bestehende Spieler wählen einfach beim nächsten Beitritt Name, Passwort und PIN.

## Team-Werkzeuge

Aus der Serverkonsole oder im Spiel als `/sbaccount ...` mit der Berechtigung `admin.accounts`:

| Befehl | Was er macht |
| --- | --- |
| `sbaccount info <who>` | Online oder nicht, gesperrt oder nicht, und wie viele PCs verknüpft sind. |
| `sbaccount unlock <who>` | Hebt eine Sperre auf. |
| `sbaccount reset <who>` | Löscht Passwort und PIN. Beim nächsten Beitritt von einem PC, der schon mit dem Konto verknüpft ist, wählt er neue. |
| `sbaccount unlink <who>` | Vergisst jeden mit dem Konto verknüpften PC, für den Fall, dass jemand anderes an seine Schlüsseldatei gekommen ist. Beim nächsten Mal meldet er sich mit Name und Passwort an. |

`<who>` kann eine Spell-Box-ID sein, ein Kontoname, eine ArcaneMP-Konto-ID oder eine Sitzungsnummer.

## In deinem eigenen Code

```ts
// Everyone signed in, with or without a character yet
for (const source of sb.getConnected()) { /* ... */ }

// Find an account from whatever staff typed, online or not
const id = await sb.accounts.find('nimbus2000');   // -> "SB-7KQ2MX" or undefined

// React to people arriving and leaving
sb.on('account:connected', (source, accountId) => { /* signed in, no character yet */ });
sb.on('account:disconnected', (source, accountId) => { /* gone */ });

// Is the login screen on for this server?
sb.accounts.loginEnabled;
```

Die vollständige Liste steht auf der [Server-API-Seite](/api/server#accounts).
