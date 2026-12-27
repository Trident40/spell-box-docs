---
source: 5e14fec721
---

# sb-login

<div class="api-meta"><span class="tag client">Client</span></div>

Das Schlosstor. Eine Anmeldeseite im Vollbild, die über dem Spiel liegt, bis der Spieler in seinem Spell-Box-Konto ist, und dann an die Charakterauswahl übergibt. Sie ist absichtlich komplett undurchsichtig: keine Welt, kein HUD, keine Namensschilder und kein Voice-Chat, bis du drin bist.

<figure>
  <img src="/img/login-welcome.jpg" alt="Der Willkommensbildschirm von Spell-Box" loading="lazy">
  <figcaption>Das Erste, was ein neuer Spieler sieht.</figcaption>
</figure>

## Was Spieler sehen

- **Erster Besuch:** „Das Buch der Aufnahme“. Kontoname und Passwort wählen, dann eine PIN (zweimal eingegeben).
- **Wieder am selben PC.** Name und PIN-Feld erscheinen. Maus, Zahlentasten und Einfügen funktionieren.
- **An einem neuen PC:** mit Name und Passwort anmelden. Dieser PC wird ab dann wiedererkannt.
- **PIN vergessen:** Passwort, dann eine neue PIN.
- **Das Team hat sein Konto zurückgesetzt, oder du hast das Login gerade eingeschaltet:** Er behält Konto und Charaktere und wählt einfach Passwort und PIN.
- **Sprache:** Eine Sprachauswahl (der kleine Globus) stellt den ganzen Bildschirm (und den Rest von Spell-Box) auf eine andere Sprache um. Die Wahl wird im Konto gespeichert. Siehe [Sprachen](/core/languages).

Bei Fehlern wackelt die Karte und zeigt die Versuche bis zur Kontosperre. Hinweise stehen unter dem jeweiligen Feld (unzulässiger Name, zu kurzes Passwort, abweichende Passwörter). Das Bestätigungsfeld warnt vor der Feststelltaste. Lehnt sb-core den Namen bei der PIN-Eingabe ab, geht es mit allen Eingaben zurück zum ersten Schritt.

Zahlentasten, Rücktaste und Entf bedienen das PIN-Feld (Entf leert es). Eingabe sendet ab, Tab wechselt zwischen Feldern und Links, Escape geht einen Schritt zurück. Nach mehreren Fehlern sorgt ein kurzer Countdown zwischen Versuchen dafür, dass normale Spieler nie die Tempowarnung des Servers sehen. Unten in der Ecke stehen Sitzungsnummer und Spell-Box-ID. Außerdem gibt es den Link *Server verlassen*.

Die Seite ist weniger als halb so groß wie zuvor und liefert keine Wappenbilder mehr mit. So erscheint der Zugang schon früh beim Laden des Spiels.

<figure>
  <img src="/img/login-register.jpg" alt="Das Buch der Aufnahme" loading="lazy">
  <figcaption>Das Buch der Aufnahme.</figcaption>
</figure>

## Config

Dieses Modul hat keine Config. Die Regeln (PIN-Länge, Sperren, ob neue Spieler sich überhaupt registrieren dürfen) stehen in der [`core.json` von `sb-core` unter `accounts`](/reference/config#accounts), genau wie der Schalter, mit dem du das Ganze ausschaltest.

Ist `accounts.login` aus, sehen Spieler das Tor beim Beitreten nur kurz und gehen dann direkt rein.

Wie Konten funktionieren und wie sie geschützt werden, steht auf der [Seite zu Konten](/core/accounts).

## Darauf aufbauen

`sb-login` ist nur die Seite. Die ganze Prüfung passiert in `sb-core`, du kannst diese Ressource also gegen deinen eigenen Look austauschen, ohne irgendetwas anzufassen, das für die Sicherheit zählt.

`sb-core` schickt `login` per Push an den Client:

```ts
{
  screen: 'welcome' | 'pin' | 'setup' | 'done',
  username, spellboxId, sessionId,
  pin: { min, max }, passwordMin, allowRegistration,
}
```

Deine Seite antwortet, indem sie `spellbox:auth` an den Server schickt:

```ts
{ id, action: 'register' | 'signin' | 'pin' | 'forgot' | 'setup', username?, password?, pin? }
```

Und `sb-core` antwortet auf `spellbox:authr`:

```ts
{ id, ok, error?, field?, retryAfter? }
```

`error` enthält die fertige Spielermeldung, `field` nennt das Feld. Das optionale `retryAfter` gibt den Countdown in Sekunden bis zum nächsten Versuch vor.

Die Seite kann jede `auth`-Anfrage an ihr Clientskript mit `rid` nummerieren. Das passende `authResult` liefert dieselbe `rid` zurück, damit verspätete Antworten eindeutig bleiben. Das Clientskript sendet jeweils nur eine Anfrage. Eine weitere während der Wartezeit erhält einen leeren Fehler.

::: tip Einen Bildschirm ansehen, ohne das Spiel zu starten
Öffne `dist/ui/index.html?screen=pin` in einem normalen Browser. Die Bildschirme sind `welcome`, `register`, `signin`, `pin`, `forgot`, `setup`, `choosepin` und `opening`.
:::

Schreibst du deine eigene, mach ihre View mit [`createManagedView`](/build/client-and-ui) zu einem `'gate'`, damit sie die Eingabe verliert, sobald ein Charakter lädt.
