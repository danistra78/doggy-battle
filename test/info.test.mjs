import test from 'node:test';
import assert from 'node:assert/strict';
import { TEXTS, defaultLang } from '../js/info.js';

test('info: Deutsch und Englisch haben dieselbe Struktur', () => {
  const { de, en } = TEXTS;
  assert.equal(de.sections.length, en.sections.length);
  de.sections.forEach((s, i) => assert.equal(s.items.length, en.sections[i].items.length, `Abschnitt ${i}`));
  for (const t of [de, en]) {
    for (const k of ['title', 'subtitle', 'close', 'footer', 'source']) assert.ok(t[k], k);
    assert.match(t.source, /GitHub/);
  }
});

test('defaultLang: de-CH/de → de, sonst en', () => {
  assert.equal(defaultLang(['de-CH', 'en']), 'de');
  assert.equal(defaultLang(['en-US', 'de']), 'de');
  assert.equal(defaultLang(['en-US']), 'en');
  assert.equal(defaultLang(['fr-CH']), 'en');
  assert.equal(defaultLang([]), 'en');
});

test('info: Schweizer Schreibweise im Deutschen, englische Anführungszeichen im Englischen', () => {
  assert.doesNotMatch(JSON.stringify(TEXTS.de), /ß|„|“|”/);
  assert.doesNotMatch(JSON.stringify(TEXTS.en), /«|»/);
});
