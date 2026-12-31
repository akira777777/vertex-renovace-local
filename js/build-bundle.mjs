import fs from 'node:fs';
import { BUNDLE_PATH, buildBundle } from './bundle-source.mjs';

const code = await buildBundle();
fs.writeFileSync(BUNDLE_PATH, code, 'utf8');
console.log(`wrote bundle.js (${Buffer.byteLength(code)} bytes, minified) from modular sources`);
