/**
 * Reports CSS rules whose selector set already appeared earlier in the file.
 *
 * - "identical"  -> the later rule repeats the earlier one and can be dropped.
 * - "different"  -> the later rule overrides the earlier one on purpose.
 *
 * Comments are blanked out before parsing (line numbers are preserved) so
 * that example snippets inside comments are not mistaken for real rules.
 */
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const rootDir = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const file = process.argv[2] || path.join(rootDir, 'css', 'styles.css');
const raw = fs.readFileSync(file, 'utf8');

const lines = raw.replace(/\r\n/g, '\n').split('\n');
const code = lines.map((line) => {
  const start = line.indexOf('/*');
  if (start === -1) return line;
  const end = line.indexOf('*/', start + 2);
  if (end === -1) return line.slice(0, start);
  return line.slice(0, start) + ' '.repeat(end + 2 - start) + line.slice(end + 2);
});

// Blank out multi-line comments.
let inComment = false;
for (let i = 0; i < code.length; i += 1) {
  if (inComment) {
    const end = code[i].indexOf('*/');
    if (end === -1) {
      code[i] = '';
    } else {
      code[i] = ' '.repeat(end + 2) + code[i].slice(end + 2);
      inComment = false;
    }
    continue;
  }
  const start = code[i].indexOf('/*');
  if (start !== -1) {
    const end = code[i].indexOf('*/', start + 2);
    if (end === -1) {
      code[i] = code[i].slice(0, start);
      inComment = true;
    } else {
      code[i] = code[i].slice(0, start) + ' '.repeat(end + 2 - start) + code[i].slice(end + 2);
    }
  }
}

const rules = [];
const stack = [];

for (let i = 0; i < code.length; i += 1) {
  const line = code[i];
  const trimmed = line.trim();
  if (!trimmed) continue;

  const open = line.indexOf('{');
  if (open === -1) {
    if (trimmed.startsWith('}')) stack.pop();
    continue;
  }

  const header = line.slice(0, open).trim();

  if (header.startsWith('@')) {
    stack.push(header);
    continue;
  }

  let depth = 0;
  for (const ch of line.slice(open)) {
    if (ch === '{') depth += 1;
    else if (ch === '}') depth -= 1;
  }

  const body = [];
  let j = i + 1;
  while (j < code.length && depth > 0) {
    const l = code[j];
    body.push(l);
    for (const ch of l) {
      if (ch === '{') depth += 1;
      else if (ch === '}') depth -= 1;
    }
    j += 1;
  }

  rules.push({
    selector: header.replace(/\s+/g, ' ').trim(),
    body: body.join('\n').trim(),
    start: i + 1,
    end: j,
    context: stack.join(' > ') || '(top level)',
  });

  i = j - 1;
}

const seen = new Map();
const identical = [];
const different = [];

for (const rule of rules) {
  const key = `${rule.context}||${rule.selector}`;
  if (!seen.has(key)) {
    seen.set(key, rule);
    continue;
  }
  const prev = seen.get(key);
  if (prev.body === rule.body) identical.push({ prev, rule });
  else different.push({ prev, rule });
}

console.log(`# ${path.relative(rootDir, file)} - ${rules.length} rules\n`);
console.log(`IDENTICAL duplicates (safe to remove): ${identical.length}`);
for (const { prev, rule } of identical) {
  console.log(`  lines ${prev.start} and ${rule.start}  ${rule.selector}  [${rule.context}]`);
}
console.log(`\nDIFFERENT declarations, same selector (intentional overrides): ${different.length}`);
for (const { prev, rule } of different) {
  console.log(`  lines ${prev.start} -> ${rule.start}  ${rule.selector}  [${rule.context}]`);
}
