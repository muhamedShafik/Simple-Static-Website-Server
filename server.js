// require('dotenv').config();

// const http = require('http');
// const fs = require('fs');
// const path = require('path');

// const ROOT = __dirname;

// const INDEX_PATH = path.join(ROOT,"public",'index.html');



// const server = http.createServer((req, res) => {
//   if (req.url === '/') {
//     console.log("hi")
//     fs.readFile(INDEX_PATH, 'utf8', (err, data) => {
//      console.log(data)
//       if (err) {
//         console.error('Failed to read:', INDEX_PATH, err);
//         res.writeHead(500, { 'Content-Type': 'text/plain; charset=utf-8' });
//         return res.end('Internal Server Error');
//       }
//       res.writeHead(200, { 'Content-Type': 'text/html; charset=utf-8' });
//       res.end(data);
//     });
//     return;
//   }
//   res.writeHead(404, { 'Content-Type': 'text/plain; charset=utf-8' });
//   res.end('Not Found');
// });

// const PORT = process.env.PORT || 3000;
// server.listen(PORT, () => console.log(`server is running at http://localhost:${PORT}`));
require('dotenv').config();
const http = require('http');
const fs = require('fs');
const path = require('path');
const mime = require('mime-types');

const ROOT = __dirname;
const PUBLIC_PATH = path.join(ROOT, 'public');

const server = http.createServer((req, res) => {
  let filePath = path.join(PUBLIC_PATH, req.url === '/' ? 'index.html' : req.url);

  // Prevent directory traversal attacks
  if (!filePath.startsWith(PUBLIC_PATH)) {
    res.writeHead(403, { 'Content-Type': 'text/plain; charset=utf-8' });
    return res.end('Forbidden');
  }

  fs.stat(filePath, (err, stat) => {
    if (err || !stat.isFile()) {
      res.writeHead(404, { 'Content-Type': 'text/plain; charset=utf-8' });
      return res.end('Not Found');
    }

    const mimeType = mime.lookup(filePath) || 'application/octet-stream';
    res.writeHead(200, { 'Content-Type': mimeType });

    const readStream = fs.createReadStream(filePath);
    readStream.pipe(res);
  });
});

const PORT = process.env.PORT || 3000;
server.listen(PORT, () => console.log(`✅ Server running at http://localhost:${PORT}`));
