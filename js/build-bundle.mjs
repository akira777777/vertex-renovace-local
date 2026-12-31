import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const dir = path.dirname(fileURLToPath(import.meta.url));
const files = ['i18n.js', 'calculator.js', 'catalog.js', 'portfolio.js', 'app.js'];

function stripModule(source, filename) {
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
    if (trimmed.startsWith('export ')) {
      throw new Error(`${filename}: unhandled export: ${trimmed}`);
    }
    out.push(line);
  }
  return out.join('\n').replace(/^\n+/, '').replace(/\n+$/, '');
}

const parts = files.map((name) => {
  const source = fs.readFileSync(path.join(dir, name), 'utf8');
  return `// === js/${name} ===\n${stripModule(source, name)}`;
});

const bundle = `(function () {\n"use strict";\n\n${parts.join('\n\n')}\n\n})();\n`;
fs.writeFileSync(path.join(dir, 'bundle.js'), bundle);
console.log(`wrote bundle.js (${Buffer.byteLength(bundle)} bytes) from ${files.join(', ')}`);
