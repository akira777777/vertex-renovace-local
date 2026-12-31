import fs from 'node:fs';
const path = 'C:/Users/fear7/OneDrive/Desktop/02_Web & Comms/vertex renovec/vertex-renovace-local/js/i18n.js';
let content = fs.readFileSync(path, 'utf8');
const lines = content.split('\n');

const cookieEn = [
  '    // Cookie',
  "    cookie_title: 'Cookies and Privacy',",
  "    cookie_desc: 'We use cookies for site operation, analytics, and saving your language and calculator settings. By continuing, you agree to our privacy policy.',",
  "    cookie_policy: 'Privacy Policy',",
  "    cookie_accept: 'Accept all',",
  "    cookie_essential: 'Essential only',",
  ''
];

lines.splice(1027, 0, ...cookieEn);
console.log('EN inserted at 1027');

fs.writeFileSync(path, lines.join('\n'), 'utf8');
console.log('Done');
