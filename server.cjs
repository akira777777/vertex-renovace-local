const http = require('http');
const fs = require('fs');
const path = require('path');
const s = http.createServer((req, res) => {
  const p = path.join(process.cwd(), req.url === '/' ? 'index.html' : req.url);
  fs.readFile(p, (err, data) => {
    if (err) { res.writeHead(404); res.end('Not found'); return; }
    res.writeHead(200); res.end(data);
  });
});
s.listen(3000, () => console.log('Serving on http://localhost:3000'));
