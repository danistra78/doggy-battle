# WuffWuff 汪汪 🐶

**Deutsch** · [English](#english)

[![Tests](https://github.com/danistra78/wuffwuff/actions/workflows/test.yml/badge.svg)](https://github.com/danistra78/wuffwuff/actions/workflows/test.yml)

<img src="docs/screenshot.png" alt="Spielbrett 6×6 mit Doggys und Pfoten / 6×6 board with doggies and paws" width="360">

Logikrätsel mit Hunden für Kinder ab etwa 6 Jahren, gemacht fürs iPad. Spielbar ohne Lesen,
mit Mustern zusätzlich zu den Farben, damit es auch bei Rot-Grün-Schwäche geht.

👉 **Spielen:** https://wuffwuff.online/

## So wird gespielt

- In jeder Zeile, jeder Spalte und jedem Farbbereich sitzt genau ein 🐶.
- Zwei Doggys berühren sich nie, auch nicht schräg an der Ecke.
- Antippen: leer → 🐾 (hier ist sicher kein Doggy) → 🐶 → leer. Über mehrere leere Felder wischen setzt dort überall 🐾.
- ↩️ nimmt den letzten Zug zurück, ↪️ holt ihn wieder. 🧹 leert das ganze Brett (↩️ holt alles zurück). 💡 zeigt einen Fehler an oder lässt den nächsten logischen Schritt kurz blinken und setzt ihn dann selbst.
- Verstösst ein Doggy gegen eine Regel, wackelt er und knurrt.
- Nach jedem gelösten Rätsel startet ▶️ das nächste. Das Gitter wächst nach und nach von 4×4 bis 12×12; ab 12×12 geht es endlos weiter.

## Für Eltern

- 🏠 im Spiel führt zum Start. ⚙️ am Start oder 🏠 im Spiel **1 Sekunde halten** öffnet das Elternmenü (auf Deutsch): Ton; automatische Pfoten
  (Felder, die ein Doggy ausschliesst, bekommen selbst 🐾, das macht es leichter); Übung wiederholen (danach geht es beim bisherigen Rätsel weiter);
  eine Grösse zurück (zum Anfang der vorherigen Gittergrösse); Fortschritt zurücksetzen.
- Das Spiel hat keine Zeitbegrenzung; wann Pause ist, bestimmen Sie.
- 🔄 auf dem Startbildschirm beginnt ganz von vorne (mit Rückfrage).
- ℹ️ auf dem Startbildschirm zeigt Anleitung und Hinweise auf Deutsch, Englisch oder Chinesisch.

## Auf dem iPad installieren

Seite in Safari öffnen, Teilen → «Zum Home-Bildschirm». Danach startet das Spiel im Vollbild und läuft auch offline.

## Hinweise

- Privates, kostenloses Hobbyprojekt: keine Werbung, keine Käufe, kein Konto.
- Anonyme Zählung: Die App meldet per `zaehler.php` die Ereignisse «neu» (erster Start auf dem Gerät), «start» und
  «abschnitt-N» (Abschnitt geschafft). Gespeichert werden nur Datum und Ereignis, keine IP-Adresse, kein Cookie.
- Der Spielstand liegt nur im Browser des Geräts (localStorage);
  wer die Browserdaten löscht, setzt ihn zurück.
- wuffwuff.online liegt bei 1aHosting, die Kopie auf github.io bei GitHub Pages. Beim Abrufen der Seite und ihrer Updates verarbeitet
  der Hosting-Dienst technisch nötige Zugriffsdaten (z.B. die IP-Adresse), siehe auch [GitHub Privacy Statement](https://docs.github.com/site-policy/privacy-policies/github-general-privacy-statement).
- Ohne Gewähr: keine Garantie für Fehlerfreiheit oder Verfügbarkeit, Nutzung auf eigene Verantwortung.
- Das Spielprinzip folgt dem bekannten Rätseltyp «Star Battle»; keine Verbindung zu dessen Urhebern oder Verlagen.
  Die Emoji stammen aus der Systemschrift des jeweiligen Geräts.
- © 2026 Daniel Strathemeier. Lizenz: [GNU GPL 3.0 oder später](LICENSE). Weiterverwenden und verändern ist erlaubt;
  wer eine veränderte Version weitergibt, muss sie unter derselben Lizenz mit offenem Quellcode weitergeben.
- Der Name «WuffWuff / 汪汪» und das Logo sind nicht Teil der GPL-Lizenz. Veränderte Versionen müssen einen anderen Namen tragen.

---

## English

A logic puzzle with dogs for children aged about 6 and up, made for the iPad. Playable without reading,
with patterns in addition to colours so it also works with red-green colour vision deficiency.

👉 **Play:** https://wuffwuff.online/

### How to play

- Every row, every column and every colour region holds exactly one 🐶.
- Two doggies never touch, not even diagonally at a corner.
- Tap a square: empty → 🐾 (definitely no doggy here) → 🐶 → empty. Swipe across several empty squares to put 🐾 on all of them.
- ↩️ undoes the last move, ↪️ redoes it. 🧹 clears the whole board (↩️ brings it all back). 💡 points out a mistake, or briefly highlights the next logical step and then makes it for you.
- A doggy that breaks a rule wiggles and growls.
- After each solved puzzle, ▶️ starts the next one. The grid grows step by step from 4×4 to 12×12; from 12×12 on it continues endlessly.

### For parents

- 🏠 during a game goes back to the start screen. **Hold ⚙️ on the start screen or 🏠 during a game for 1 second** to open the parent menu: sound; automatic paws
  (squares a doggy rules out get 🐾 automatically, which makes it easier); repeat the tutorial (afterwards you continue where you left off);
  one size back (to the start of the previous grid size); reset progress.
- The game has no time limit; you decide when to take a break.
- 🔄 on the start screen starts over from the very beginning (asks first).
- ℹ️ on the start screen shows the instructions and notes in German, English or Chinese.
- The parent menu itself is in German.

### Install on the iPad

Open the page in Safari, Share → “Add to Home Screen”. The game then starts full screen and also works offline.

### Disclaimer

- Private, free hobby project: no ads, no purchases, no account.
- Anonymous counting: via `zaehler.php` the app reports the events “neu” (first start on the device), “start” and
  “abschnitt-N” (section completed). Only the date and the event are stored: no IP address, no cookie.
- Progress is stored only in the device’s browser (localStorage);
  clearing the browser data resets it.
- wuffwuff.online is hosted by 1aHosting, the copy on github.io by GitHub Pages; the hosting service processes technically necessary access data
  (such as the IP address); see also the [GitHub Privacy Statement](https://docs.github.com/site-policy/privacy-policies/github-general-privacy-statement).
- Provided “as is”, without any warranty of correctness or availability; use at your own risk.
- The game follows the well-known puzzle type “Star Battle”; it is not affiliated with its creators or publishers.
  Emoji come from each device’s system font.
- © 2026 Daniel Strathemeier. Licence: [GNU GPL 3.0 or later](LICENSE). You may reuse and modify it;
  anyone who distributes a modified version must do so under the same licence, with the source code.
- The name “WuffWuff / 汪汪” and the logo are not covered by the GPL. Modified versions must use a different name.

---

## Entwicklung / Development

Design: [docs/superpowers/specs/2026-11-27-doggy-battle-design.md](docs/superpowers/specs/2026-11-27-doggy-battle-design.md)

```
python3 -m http.server   # dann/then http://localhost:8000/
npm test
```

**Wichtig beim Ändern / When changing shipped files:** in `sw.js` die Konstante `CACHE` und in `js/version.js`
`APP_VERSION` gemeinsam hochzählen (`doggy-v18` ↔ `18`), sonst behalten installierte Geräte die alten Dateien.
Neue Dateien zusätzlich in `FILES` eintragen; `npm test` prüft beides.
Bump `CACHE` in `sw.js` together with `APP_VERSION` in `js/version.js` and list new files in `FILES`.
