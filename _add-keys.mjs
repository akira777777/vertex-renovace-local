import fs from 'node:fs';
const path = 'C:/Users/fear7/OneDrive/Desktop/02_Web & Comms/vertex renovec/vertex-renovace-local/js/i18n.js';
let content = fs.readFileSync(path, 'utf8');
const lines = content.split('\n');

const cookieCs = [
  '    // Cookie',
  "    cookie_title: 'Soubory cookie a ochrana soukromí',",
  "    cookie_desc: 'Používáme soubory cookie pro provoz webu, analýzy a uložení vašeho nastavení jazyka a kalkulačky. Pokračováním souhlasíte s našimi zásadami ochrany osobních údajů.',",
  "    cookie_policy: 'Zásady ochrany osobních údajů',",
  "    cookie_accept: 'Přijmout vše',",
  "    cookie_essential: 'Pouze nezbytné',",
  ''
];

const cookieEn = [
  '    // Cookie',
  "    cookie_title: 'Cookies and Privacy',",
  "    cookie_desc: 'We use cookies for site operation, analytics, and saving your language and calculator settings. By continuing, you agree to our privacy policy.',",
  "    cookie_policy: 'Privacy Policy',",
  "    cookie_accept: 'Accept all',",
  "    cookie_essential: 'Essential only',",
  ''
];

// Insert CS at index 692 (before "  },")
lines.splice(692, 0, ...cookieCs);
console.log('CS inserted at 692');

// After CS insertion, EN's "  }," is now at index 1020 + 7 = 1027
const enIdx = 1020 + cookieCs.length;
if (lines[enIdx].trim() === '  },') {
  lines.splice(enIdx, 0, ...cookieEn);
  console.log('EN inserted at ' + enIdx);
} else {
  console.log('EN check failed at ' + enIdx + ': ' + JSON.stringify(lines[enIdx]));
}

fs.writeFileSync(path, lines.join('\n'), 'utf8');
console.log('Done');
