# Doggy Battle 🐶

**Deutsch** · [English](#english)

Logikrätsel mit Hunden für Kinder ab etwa 6 Jahren, gemacht fürs iPad. Spielbar ohne Lesen,
mit Mustern zusätzlich zu den Farben, damit es auch bei Rot-Grün-Schwäche geht.

👉 **Spielen:** https://danistra78.github.io/doggy-battle/

## So wird gespielt

- In jeder Zeile, jeder Spalte und jedem Farbbereich sitzt genau ein 🐶.
- Zwei Doggys berühren sich nie, auch nicht schräg an der Ecke.
- Antippen: leer → 🐾 (hier ist sicher kein Doggy) → 🐶 → leer. Über mehrere Felder wischen setzt überall 🐾.
- ↩️ nimmt den letzten Zug zurück, 💡 zeigt einen Fehler oder den nächsten logischen Schritt.
- Verstösst ein Doggy gegen eine Regel, wackelt er und knurrt.
- Nach jedem gelösten Rätsel startet ▶️ das nächste. Das Gitter wächst nach und nach von 4×4 bis 10×10.

## Für Eltern

- 🏠 im Spiel führt zum Start. 🏠 **3 Sekunden halten** öffnet das Elternmenü: Ton, automatische Pfoten,
  Übung wiederholen, eine Grösse zurück, Fortschritt zurücksetzen.
- 🔄 auf dem Startbildschirm beginnt ganz von vorne (mit Rückfrage).
- ℹ️ auf dem Startbildschirm zeigt Anleitung und Hinweise auf Deutsch oder Englisch.

## Auf dem iPad installieren

Seite in Safari öffnen, Teilen → «Zum Home-Bildschirm». Danach startet das Spiel im Vollbild und läuft auch offline.

## Hinweise

- Privates, kostenloses Hobbyprojekt: keine Werbung, keine Käufe, kein Konto.
- Die App sammelt keine Daten. Der Spielstand liegt nur im Browser des Geräts (localStorage);
  wer die Browserdaten löscht, setzt ihn zurück.
- Die Seite wird über GitHub Pages ausgeliefert. Dabei verarbeitet GitHub technisch nötige Zugriffsdaten
  (z.B. die IP-Adresse), siehe [GitHub Privacy Statement](https://docs.github.com/site-policy/privacy-policies/github-general-privacy-statement).
- Ohne Gewähr: keine Garantie für Fehlerfreiheit oder Verfügbarkeit, Nutzung auf eigene Verantwortung.
- Das Spielprinzip folgt dem bekannten Rätseltyp «Star Battle»; keine Verbindung zu dessen Urhebern oder Verlagen.
  Die Emoji stammen aus der Systemschrift des jeweiligen Geräts.

---

<a id="english"></a>

## English

A logic puzzle with dogs for children aged about 6 and up, made for the iPad. Playable without reading,
with patterns in addition to colours so it also works with red-green colour vision deficiency.

👉 **Play:** https://danistra78.github.io/doggy-battle/

### How to play

- Every row, every column and every colour region holds exactly one 🐶.
- Two doggies never touch, not even diagonally at a corner.
- Tap a square: empty → 🐾 (definitely no doggy here) → 🐶 → empty. Swipe across several squares to put 🐾 on all of them.
- ↩️ undoes the last move, 💡 points out a mistake or shows the next logical step.
- A doggy that breaks a rule wiggles and growls.
- After each solved puzzle, ▶️ starts the next one. The grid grows step by step from 4×4 to 10×10.

### For parents

- 🏠 during a game goes back to the start screen. **Hold 🏠 for 3 seconds** to open the parent menu: sound,
  automatic paws, repeat the tutorial, one size back, reset progress.
- 🔄 on the start screen starts over from the very beginning (asks first).
- ℹ️ on the start screen shows the instructions and notes in German or English.
- The parent menu itself is in German.

### Install on the iPad

Open the page in Safari, Share → “Add to Home Screen”. The game then starts full screen and also works offline.

### Disclaimer

- Private, free hobby project: no ads, no purchases, no account.
- The app collects no data. Progress is stored only in the device’s browser (localStorage);
  clearing the browser data resets it.
- The site is served by GitHub Pages, which processes technically necessary access data
  (such as the IP address); see the [GitHub Privacy Statement](https://docs.github.com/site-policy/privacy-policies/github-general-privacy-statement).
- Provided as is, without any warranty of correctness or availability; use at your own risk.
- The game follows the well-known puzzle type “Star Battle”; it is not affiliated with its creators or publishers.
  Emoji come from each device’s system font.

---

## Entwicklung / Development

Design: [docs/superpowers/specs/2026-11-27-doggy-battle-design.md](docs/superpowers/specs/2026-11-27-doggy-battle-design.md)

```
python3 -m http.server   # dann/then http://localhost:8000/
npm test
```

**Wichtig beim Ändern / When changing shipped files:** in `sw.js` die Konstante `CACHE` und in `js/version.js`
`APP_VERSION` gemeinsam hochzählen (`doggy-v8` ↔ `8`), sonst behalten installierte Geräte die alten Dateien.
Neue Dateien zusätzlich in `FILES` eintragen; `npm test` prüft beides.
Bump `CACHE` in `sw.js` together with `APP_VERSION` in `js/version.js` and list new files in `FILES`.
