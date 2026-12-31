/**
 * Minifies css/styles.css into css/styles.min.css, which is what the pages
 * link to. The readable source stays the single point of truth.
 *
 * lightningcss is used because the stylesheet relies on modern CSS nesting
 * (e.g. `[data-theme="light"] { body { ... } }`), which older minifiers
 * cannot parse.
 */
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { transform } from 'lightningcss';

const rootDir = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const srcPath = path.join(rootDir, 'css', 'styles.css');
const outPath = path.join(rootDir, 'css', 'styles.min.css');

const source = fs.readFileSync(srcPath, 'utf8');

const { code, warnings } = transform({
  filename: 'styles.css',
  code: Buffer.from(source),
  minify: true,
  targets: { chrome: 111 << 16, firefox: 113 << 16, safari: 16 << 16 },
});

if (warnings && warnings.length) {
  for (const warning of warnings) {
    console.warn(warning.message || String(warning));
  }
}

const out = code.toString();
fs.writeFileSync(outPath, out, 'utf8');

const before = Buffer.byteLength(source);
const after = Buffer.byteLength(out);
console.log(
  `wrote css/styles.min.css (${after} bytes, ${Math.round((1 - after / before) * 100)}% smaller than ${before} bytes)`,
);
