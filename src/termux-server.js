const http = require('http');
const fs = require('fs');
const path = require('path');

const PORT = Number(process.env.PORT) || 4567;
const HOST = '127.0.0.1';
const ROOT_DIR = path.resolve(__dirname, '..');
const RENDERER_DIR = path.join(__dirname, 'renderer');
const CORE_DIR = path.join(__dirname, 'core');
const STATE_FILE = path.join(ROOT_DIR, 'whatsapp-sender-state.json');

const MIME_TYPES = {
  '.html': 'text/html; charset=utf-8',
  '.css': 'text/css; charset=utf-8',
  '.js': 'application/javascript; charset=utf-8',
  '.json': 'application/json; charset=utf-8',
  '.png': 'image/png',
  '.svg': 'image/svg+xml'
};

function sendJson(res, statusCode, payload) {
  const body = JSON.stringify(payload);
  res.writeHead(statusCode, {
    'Content-Type': 'application/json; charset=utf-8',
    'Cache-Control': 'no-store'
  });
  res.end(body);
}

function readRequestBody(req, maxBytes = 5 * 1024 * 1024) {
  return new Promise((resolve, reject) => {
    let size = 0;
    const chunks = [];
    req.on('data', (chunk) => {
      size += chunk.length;
      if (size > maxBytes) {
        reject(new Error('Payload too large'));
        req.destroy();
        return;
      }
      chunks.push(chunk);
    });
    req.on('end', () => resolve(Buffer.concat(chunks).toString('utf8')));
    req.on('error', reject);
  });
}

function serveFile(res, filePath) {
  fs.readFile(filePath, (err, data) => {
    if (err) {
      res.writeHead(404, { 'Content-Type': 'text/plain; charset=utf-8' });
      res.end('Not found');
      return;
    }
    const ext = path.extname(filePath).toLowerCase();
    res.writeHead(200, {
      'Content-Type': MIME_TYPES[ext] || 'application/octet-stream',
      'Cache-Control': 'no-store'
    });
    res.end(data);
  });
}

const server = http.createServer(async (req, res) => {
  const reqUrl = new URL(req.url, `http://${HOST}:${PORT}`);
  const pathname = reqUrl.pathname;

  // Local JSON persistence API
  if (pathname === '/api/state') {
    if (req.method === 'GET') {
      try {
        if (!fs.existsSync(STATE_FILE)) {
          return sendJson(res, 200, { ok: true, data: null });
        }
        const raw = fs.readFileSync(STATE_FILE, 'utf8');
        return sendJson(res, 200, { ok: true, data: JSON.parse(raw) });
      } catch (err) {
        return sendJson(res, 500, { ok: false, error: err.message });
      }
    }

    if (req.method === 'POST') {
      try {
        const body = await readRequestBody(req);
        const parsed = JSON.parse(body);
        const tmpFile = STATE_FILE + '.tmp';
        fs.writeFileSync(tmpFile, JSON.stringify(parsed, null, 2), 'utf8');
        fs.renameSync(tmpFile, STATE_FILE);
        return sendJson(res, 200, { ok: true });
      } catch (err) {
        return sendJson(res, 400, { ok: false, error: err.message });
      }
    }

    return sendJson(res, 405, { ok: false, error: 'Method not allowed' });
  }

  // Serve core/logic.js (referenced as ../core/logic.js from renderer/index.html)
  if (pathname === '/core/logic.js') {
    return serveFile(res, path.join(CORE_DIR, 'logic.js'));
  }

  // Serve renderer static files
  const relativePath = pathname === '/' ? 'index.html' : pathname.replace(/^\/+/, '');
  const resolved = path.resolve(RENDERER_DIR, relativePath);
  if (!resolved.startsWith(RENDERER_DIR + path.sep) && resolved !== RENDERER_DIR) {
    res.writeHead(403, { 'Content-Type': 'text/plain; charset=utf-8' });
    res.end('Forbidden');
    return;
  }

  return serveFile(res, resolved);
});

server.listen(PORT, HOST, () => {
  console.log('');
  console.log('====================================================');
  console.log(' WhatsApp 1-by-1 Manual Sender (Termux Edition)');
  console.log('====================================================');
  console.log(` Open in browser: http://${HOST}:${PORT}`);
  console.log(` Data saved to : ${STATE_FILE}`);
  console.log(' Press Ctrl+C to stop.');
  console.log('');
});
