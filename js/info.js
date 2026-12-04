// Titel, Anleitung und Hinweise (Deutsch/Englisch) für den ℹ️-Dialog
import { APP_VERSION } from './version.js';

const SOURCE = 'https://github.com/danistra78/pfoetli';

export const TEXTS = {
  de: {
    title: 'Pfötli',
    subtitle: 'Logikrätsel mit Hunden',
    close: 'Schliessen',
    sections: [
      {
        h: 'So wird gespielt',
        items: [
          'Ziel: In jeder Zeile, jeder Spalte und jedem Farbbereich sitzt genau ein 🐶.',
          'Zwei Doggys berühren sich nie, auch nicht schräg an der Ecke.',
          'Antippen: leer → 🐾 (hier ist sicher kein Doggy) → 🐶 → leer.',
          'Mit dem Finger über mehrere leere Felder wischen setzt dort überall 🐾.',
          '↩️ nimmt den letzten Zug zurück, ↪️ holt ihn wieder. 🧹 leert das ganze Brett (↩️ holt alles zurück). 💡 zeigt einen Fehler an oder lässt den nächsten logischen Schritt kurz blinken und setzt ihn dann selbst.',
          'Verstösst ein Doggy gegen eine Regel, wackelt er und knurrt.',
          'Gelöst: Die Doggys freuen sich, ▶️ startet das nächste Rätsel. Das Gitter wächst nach und nach von 4×4 bis 12×12.',
          'Jeder Farbbereich hat zusätzlich ein eigenes Muster, damit man ihn auch bei Farbsehschwäche erkennt.',
        ],
      },
      {
        h: 'Für Eltern',
        items: [
          '🏠 im Spiel: zurück zum Start. 🏠 3 Sekunden halten: Elternmenü (Ton; automatische Pfoten: Felder, die ein Doggy ausschliesst, bekommen selbst 🐾, das macht es leichter; Übung wiederholen; eine Grösse zurück: zum Anfang der vorherigen Gittergrösse; Fortschritt zurücksetzen). Das Elternmenü ist auf Deutsch.',
          '🔄 auf dem Startbildschirm: ganz von vorne beginnen (mit Rückfrage).',
          'Installieren: Seite in Safari öffnen, Teilen → «Zum Home-Bildschirm». Danach läuft das Spiel im Vollbild und auch offline.',
          'Das Spiel hat keine Zeitbegrenzung; wann Pause ist, bestimmen Sie.',
        ],
      },
      {
        h: 'Hinweise',
        items: [
          'Privates, kostenloses Hobbyprojekt: keine Werbung, keine Käufe, kein Konto.',
          'Freie Software unter der GNU GPL 3.0: weiterverwenden und verändern erlaubt; veränderte Versionen nur unter derselben Lizenz mit offenem Quellcode.',
          'Die App sammelt keine Daten. Der Spielstand liegt nur auf diesem Gerät; wer die Browserdaten löscht, setzt ihn zurück.',
          'Beim Abrufen der Seite und ihrer Updates verarbeitet der Hosting-Dienst GitHub Pages technisch nötige Zugriffsdaten (z.B. die IP-Adresse), siehe Datenschutzerklärung von GitHub.',
          'Ohne Gewähr: keine Garantie für Fehlerfreiheit oder Verfügbarkeit, Nutzung auf eigene Verantwortung.',
          'Das Spielprinzip folgt dem bekannten Rätseltyp «Star Battle»; keine Verbindung zu dessen Urhebern oder Verlagen.',
        ],
      },
    ],
    footer: `Version ${APP_VERSION}`,
    source: 'Quellcode auf GitHub (GPL 3.0)',
  },
  en: {
    title: 'Pfötli',
    subtitle: 'A logic puzzle with dogs',
    close: 'Close',
    sections: [
      {
        h: 'How to play',
        items: [
          'Goal: every row, every column and every colour region holds exactly one 🐶.',
          'Two doggies never touch, not even diagonally at a corner.',
          'Tap a square: empty → 🐾 (definitely no doggy here) → 🐶 → empty.',
          'Swipe across several empty squares to put 🐾 on all of them.',
          '↩️ undoes the last move, ↪️ redoes it. 🧹 clears the whole board (↩️ brings it all back). 💡 points out a mistake, or briefly highlights the next logical step and then makes it for you.',
          'A doggy that breaks a rule wiggles and growls.',
          'Solved: the doggies celebrate and ▶️ starts the next puzzle. The grid grows step by step from 4×4 to 12×12.',
          'Every colour region also has its own pattern, so regions can still be told apart with red-green colour vision deficiency.',
        ],
      },
      {
        h: 'For parents',
        items: [
          '🏠 during a game: back to the start screen. Hold 🏠 for 3 seconds: parent menu (sound; automatic paws: squares a doggy rules out get 🐾 automatically, which makes it easier; repeat the tutorial; one size back: to the start of the previous grid size; reset progress). The parent menu is in German.',
          '🔄 on the start screen: start over from the very beginning (asks first).',
          'Install: open the page in Safari, Share → “Add to Home Screen”. The game then runs full screen and offline.',
          'The game has no time limit; you decide when to take a break.',
        ],
      },
      {
        h: 'Disclaimer',
        items: [
          'Private, free hobby project: no ads, no purchases, no account.',
          'Free software under the GNU GPL 3.0: reuse and modification allowed; modified versions only under the same licence, with the source code.',
          'The app collects no data. Progress is stored on this device only; clearing the browser data resets it.',
          'When the page and its updates are fetched, the hosting service GitHub Pages processes technically necessary access data (such as the IP address); see GitHub’s privacy statement.',
          'Provided “as is”, without any warranty of correctness or availability; use at your own risk.',
          'The game follows the well-known puzzle type “Star Battle”; it is not affiliated with its creators or publishers.',
        ],
      },
    ],
    footer: `Version ${APP_VERSION}`,
    source: 'Source code on GitHub (GPL 3.0)',
  },
};

export function defaultLang(languages = (typeof navigator !== 'undefined' && (navigator.languages || [navigator.language])) || []) {
  return languages.some((l) => /^de\b/i.test(l || '')) ? 'de' : 'en';
}

// Knopf-Symbol aus dem Sprite in index.html
export function icon(name) {
  const NS = 'http://www.w3.org/2000/svg';
  const svg = document.createElementNS(NS, 'svg');
  svg.setAttribute('class', 'ico');
  svg.setAttribute('aria-hidden', 'true');
  const use = document.createElementNS(NS, 'use');
  use.setAttribute('href', `#i-${name}`);
  svg.append(use);
  return svg;
}

const el = (tag, props = {}, ...kids) => {
  const e = document.createElement(tag);
  Object.assign(e, props);
  e.append(...kids);
  return e;
};

export function openInfo(lang = defaultLang()) {
  const dlg = el('dialog', { className: 'menu info' });
  dlg.setAttribute('aria-labelledby', 'info-title');
  const body = el('div', { className: 'menu-body info-body' });
  dlg.append(body);
  // Antippen ausserhalb schliesst; Drücken und Loslassen müssen beide ausserhalb liegen,
  // sonst schliesst ein Markieren von Text, das auf dem Hintergrund endet
  const outside = (e) => {
    const r = dlg.getBoundingClientRect();
    return e.clientX < r.left || e.clientX > r.right || e.clientY < r.top || e.clientY > r.bottom;
  };
  let downOutside = false;
  dlg.addEventListener('pointerdown', (e) => { downOutside = outside(e); });
  dlg.addEventListener('pointerup', (e) => { if (downOutside && outside(e)) dlg.close(); downOutside = false; });

  const button = (cls, label, fn) => {
    const b = el('button', { type: 'button', className: cls }, label);
    b.addEventListener('click', fn);
    return b;
  };

  const render = (l, fromSwitch = false) => {
    const t = TEXTS[l];
    dlg.lang = l;
    const langBtn = (code, label) => {
      const b = button('menu-btn lang' + (code === l ? ' on' : ''), label, () => render(code, true));
      b.setAttribute('aria-pressed', String(code === l));
      return b;
    };
    // ❌ oben immer sichtbar, damit auch ein Kind ohne Lesen und Scrollen hinausfindet
    const x = button('btn info-x', icon('no'), () => dlg.close());
    x.setAttribute('aria-label', t.close);
    body.replaceChildren(
      el('div', { className: 'info-lang' }, langBtn('de', 'Deutsch'), langBtn('en', 'English'), x),
      el('h2', { className: 'info-title', id: 'info-title' }, `🐶 ${t.title}`),
      el('p', { className: 'info-sub' }, t.subtitle),
      ...t.sections.flatMap((s) => [
        el('h3', {}, s.h),
        el('ul', {}, ...s.items.map((i) => el('li', {}, i))),
      ]),
      el('p', { className: 'info-foot' }, `${t.footer} · `, el('a', { href: SOURCE, target: '_blank', rel: 'noopener' }, t.source)),
      button('menu-btn', t.close, () => dlg.close()),
    );
    body.scrollTop = 0;
    if (fromSwitch) body.querySelector('.lang.on')?.focus();
  };

  render(lang);
  dlg.addEventListener('close', () => dlg.remove());
  document.body.append(dlg);
  dlg.showModal();
  return dlg;
}
