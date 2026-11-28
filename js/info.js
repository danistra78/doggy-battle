// Titel, Anleitung und Hinweise (Deutsch/Englisch) für den ℹ️-Dialog
import { APP_VERSION } from './version.js';

const SOURCE = 'https://github.com/danistra78/doggy-battle';

export const TEXTS = {
  de: {
    title: 'Doggy Battle',
    subtitle: 'Logikrätsel mit Hunden',
    close: 'Schliessen',
    sections: [
      {
        h: 'So wird gespielt',
        items: [
          'Ziel: In jeder Zeile, jeder Spalte und jedem Farbbereich sitzt genau ein 🐶.',
          'Zwei Doggys berühren sich nie, auch nicht schräg an der Ecke.',
          'Antippen: leer → 🐾 (hier ist sicher kein Doggy) → 🐶 → leer.',
          'Mit dem Finger über mehrere Felder wischen setzt überall 🐾.',
          '↩️ nimmt den letzten Zug zurück. 💡 zeigt einen Fehler oder den nächsten logischen Schritt.',
          'Verstösst ein Doggy gegen eine Regel, wackelt er und knurrt.',
          'Gelöst: Die Doggys freuen sich, ▶️ startet das nächste Rätsel. Das Gitter wächst nach und nach von 4×4 bis 10×10.',
          'Jeder Farbbereich hat zusätzlich ein eigenes Muster, damit man ihn auch bei Farbsehschwäche erkennt.',
        ],
      },
      {
        h: 'Für Eltern',
        items: [
          '🏠 im Spiel: zurück zum Start. 🏠 3 Sekunden halten: Elternmenü (Ton, automatische Pfoten, Übung wiederholen, eine Grösse zurück, Fortschritt zurücksetzen).',
          '🔄 auf dem Startbildschirm: ganz von vorne beginnen (mit Rückfrage).',
          'Installieren: Seite in Safari öffnen, Teilen → «Zum Home-Bildschirm». Danach läuft das Spiel im Vollbild und auch offline.',
        ],
      },
      {
        h: 'Hinweise',
        items: [
          'Privates, kostenloses Hobbyprojekt: keine Werbung, keine Käufe, kein Konto.',
          'Die App sammelt keine Daten. Der Spielstand liegt nur auf diesem Gerät; wer die Browserdaten löscht, setzt ihn zurück.',
          'Beim Laden der Seite verarbeitet der Hoster GitHub Pages technisch nötige Zugriffsdaten (z.B. die IP-Adresse), siehe Datenschutzerklärung von GitHub.',
          'Ohne Gewähr: keine Garantie für Fehlerfreiheit oder Verfügbarkeit, Nutzung auf eigene Verantwortung.',
          'Das Spielprinzip folgt dem bekannten Rätseltyp «Star Battle»; keine Verbindung zu dessen Urhebern oder Verlagen.',
          'Bitte achten Sie als Eltern auf angemessene Bildschirmzeiten.',
        ],
      },
    ],
    footer: `Version ${APP_VERSION} · Quellcode: ${SOURCE}`,
  },
  en: {
    title: 'Doggy Battle',
    subtitle: 'A logic puzzle with dogs',
    close: 'Close',
    sections: [
      {
        h: 'How to play',
        items: [
          'Goal: every row, every column and every colour region holds exactly one 🐶.',
          'Two doggies never touch, not even diagonally at a corner.',
          'Tap a square: empty → 🐾 (definitely no doggy here) → 🐶 → empty.',
          'Swipe across several squares to put 🐾 on all of them.',
          '↩️ undoes the last move. 💡 points out a mistake or shows the next logical step.',
          'A doggy that breaks a rule wiggles and growls.',
          'Solved: the doggies celebrate and ▶️ starts the next puzzle. The grid grows step by step from 4×4 to 10×10.',
          'Every colour region also has its own pattern, so it can be told apart with colour vision deficiency.',
        ],
      },
      {
        h: 'For parents',
        items: [
          '🏠 during a game: back to the start screen. Hold 🏠 for 3 seconds: parent menu (sound, automatic paws, repeat the tutorial, one size back, reset progress).',
          '🔄 on the start screen: start over from the very beginning (asks first).',
          'Install: open the page in Safari, Share → “Add to Home Screen”. The game then runs full screen and offline.',
        ],
      },
      {
        h: 'Disclaimer',
        items: [
          'Private, free hobby project: no ads, no purchases, no account.',
          'The app collects no data. Progress is stored on this device only; clearing the browser data resets it.',
          'When the page loads, the host GitHub Pages processes technically necessary access data (such as the IP address); see GitHub’s privacy statement.',
          'Provided as is, without any warranty of correctness or availability; use at your own risk.',
          'The game follows the well-known puzzle type “Star Battle”; it is not affiliated with its creators or publishers.',
          'Parents, please keep an eye on screen time.',
        ],
      },
    ],
    footer: `Version ${APP_VERSION} · Source code: ${SOURCE}`,
  },
};

export function defaultLang(languages = (typeof navigator !== 'undefined' && (navigator.languages || [navigator.language])) || []) {
  return languages.some((l) => /^de\b/i.test(l || '')) ? 'de' : 'en';
}

const el = (tag, props = {}, ...kids) => {
  const e = document.createElement(tag);
  Object.assign(e, props);
  e.append(...kids);
  return e;
};

export function openInfo(lang = defaultLang()) {
  const dlg = el('dialog', { className: 'menu info' });
  const body = el('div', { className: 'menu-body info-body' });
  dlg.append(body);

  const render = (l) => {
    const t = TEXTS[l];
    dlg.lang = l;
    const langBtn = (code, label) => {
      const b = el('button', { type: 'button', className: 'menu-btn lang' + (code === l ? ' on' : '') }, label);
      b.setAttribute('aria-pressed', String(code === l));
      b.addEventListener('click', () => render(code));
      return b;
    };
    body.replaceChildren(
      el('div', { className: 'info-lang' }, langBtn('de', 'Deutsch'), langBtn('en', 'English')),
      el('h1', { className: 'info-title' }, `🐶 ${t.title}`),
      el('p', { className: 'info-sub' }, t.subtitle),
      ...t.sections.flatMap((s) => [
        el('h2', {}, s.h),
        el('ul', {}, ...s.items.map((i) => el('li', {}, i))),
      ]),
      el('p', { className: 'info-foot' }, t.footer),
      (() => { const b = el('button', { type: 'button', className: 'menu-btn' }, t.close); b.addEventListener('click', () => dlg.close()); return b; })(),
    );
    body.scrollTop = 0;
  };

  render(lang);
  dlg.addEventListener('close', () => dlg.remove());
  document.body.append(dlg);
  dlg.showModal();
  return dlg;
}
