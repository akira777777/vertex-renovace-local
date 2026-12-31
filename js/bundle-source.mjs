/**
 * Shared bundle builder.
 *
 * The modular sources under js/ are concatenated into one IIFE so the page
 * only makes a single request. The result is minified with terser; both the
 * build script and the integrity test use this module so they can never
 * disagree.
 */
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { minify } from 'terser';

export const BUNDLE_FILES = ['i18n.js', 'calculator.js', 'catalog.js', 'portfolio.js', 'app.js'];

const jsDir = path.dirname(fileURLToPath(import.meta.url));

export const BUNDLE_PATH = path.join(jsDir, 'bundle.js');

export function stripModule(source, filename) {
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

/** Concatenated but not yet minified bundle source. */
export function buildBundleSource() {
  const parts = BUNDLE_FILES.map((name) => {
    const source = fs.readFileSync(path.join(jsDir, name), 'utf8');
    return `// === js/${name} ===\n${stripModule(source, name)}`;
  });
  return `(function () {\n"use strict";\n\n${parts.join('\n\n')}\n\n})();\n`;
}

/** Final, minified bundle that is written to disk and served to the browser. */
export async function buildBundle() {
  const result = await minify(buildBundleSource(), {
    ecma: 2020,
    compress: { passes: 2 },
    mangle: true,
    format: { comments: false },
  });
  if (result.error) throw result.error;
  return result.code;
}
