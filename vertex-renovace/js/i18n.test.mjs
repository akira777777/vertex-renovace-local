import { describe, it } from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { TRANSLATIONS } from './i18n.js';

const jsDir = path.dirname(fileURLToPath(import.meta.url));
const rootDir = path.resolve(jsDir, '..');

function sortedKeys(lang) {
  return Object.keys(TRANSLATIONS[lang]).sort();
}

function onlyIn(a, b) {
  const setB = new Set(b);
  return a.filter((k) => !setB.has(k));
}

describe('TRANSLATIONS key parity', () => {
  it('ru, cs, and en have the same key set', () => {
    const ru = sortedKeys('ru');
    const cs = sortedKeys('cs');
    const en = sortedKeys('en');

    const onlyInCsVsRu = onlyIn(cs, ru);
    const onlyInRuVsCs = onlyIn(ru, cs);
    assert.deepEqual(
      onlyInCsVsRu,
      [],
      `cs missing or extra vs ru: onlyIn(cs,ru)=${JSON.stringify(onlyInCsVsRu)} onlyIn(ru,cs)=${JSON.stringify(onlyInRuVsCs)}`,
    );
    assert.deepEqual(
      onlyInRuVsCs,
      [],
      `cs missing or extra vs ru: onlyIn(cs,ru)=${JSON.stringify(onlyInCsVsRu)} onlyIn(ru,cs)=${JSON.stringify(onlyInRuVsCs)}`,
    );

    const onlyInEnVsRu = onlyIn(en, ru);
    const onlyInRuVsEn = onlyIn(ru, en);
    assert.deepEqual(
      onlyInEnVsRu,
      [],
      `en missing or extra vs ru: onlyIn(en,ru)=${JSON.stringify(onlyInEnVsRu)} onlyIn(ru,en)=${JSON.stringify(onlyInRuVsEn)}`,
    );
    assert.deepEqual(
      onlyInRuVsEn,
      [],
      `en missing or extra vs ru: onlyIn(en,ru)=${JSON.stringify(onlyInEnVsRu)} onlyIn(ru,en)=${JSON.stringify(onlyInRuVsEn)}`,
    );
  });

  it('every data-i18n* attribute in index.html exists in all locales', () => {
    const html = fs.readFileSync(path.join(rootDir, 'index.html'), 'utf8');
    const keys = [
      ...new Set(
        [...html.matchAll(/data-i18n(?:-placeholder|-aria-label|-alt)?="([^"]+)"/g)].map((m) => m[1]),
      ),
    ];
    assert.ok(keys.length > 200, `expected > 200 HTML i18n keys, got ${keys.length}`);
    for (const lang of ['ru', 'cs', 'en']) {
      const missing = keys.filter((k) => !(k in TRANSLATIONS[lang]));
      assert.deepEqual(missing, [], `HTML keys missing in ${lang}: ${JSON.stringify(missing)}`);
    }
  });

  it('all translation values across ru, cs, and en are non-empty strings', () => {
    for (const lang of ['ru', 'cs', 'en']) {
      const emptyKeys = Object.entries(TRANSLATIONS[lang])
        .filter(([, val]) => typeof val !== 'string' || val.trim().length === 0)
        .map(([k]) => k);
      assert.deepEqual(emptyKeys, [], `empty translation values in ${lang}: ${JSON.stringify(emptyKeys)}`);
    }
  });
});

describe('bundle.js integrity', () => {
  it('js/bundle.js is in sync with modular JS sources', () => {
    const files = ['i18n.js', 'calculator.js', 'catalog.js', 'portfolio.js', 'app.js'];
    const stripModule = (source) => {
      const lines = source.replace(/\r\n/g, '\n').split('\n');
      const out = [];
      for (const line of lines) {
        const trimmed = line.trim();
        if (trimmed.startsWith('import ')) continue;
        if (trimmed.startsWith('export {')) continue;
        if (trimmed.startsWith('export function ')) {
          out.push(line.replace('export function ', 'function '));
          continue;
        }
        if (trimmed.startsWith('export const ')) {
          out.push(line.replace('export const ', 'const '));
          continue;
        }
        out.push(line);
      }
      return out.join('\n').replace(/^\n+/, '').replace(/\n+$/, '');
    };
    const parts = files.map((name) => {
      const src = fs.readFileSync(path.join(jsDir, name), 'utf8');
      return `// === js/${name} ===\n${stripModule(src)}`;
    });
    const expected = `(function () {\n"use strict";\n\n${parts.join('\n\n')}\n\n})();\n`;
    const actual = fs.readFileSync(path.join(jsDir, 'bundle.js'), 'utf8').replace(/\r\n/g, '\n');
    assert.equal(actual, expected, 'js/bundle.js is out of sync; run `npm run build`');
  });
});
