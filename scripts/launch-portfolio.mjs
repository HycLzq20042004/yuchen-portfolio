import http from 'node:http';
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { spawn } from 'node:child_process';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const ROOT = path.resolve(__dirname, '..');
const DIST = path.join(ROOT, 'dist');
const HOST = '127.0.0.1';
const PORT = Number(process.env.PORT) || 4178;
const URL = `http://${HOST}:${PORT}/`;

const MIME = {
  '.html': 'text/html; charset=utf-8',
  '.js': 'application/javascript; charset=utf-8',
  '.mjs': 'application/javascript; charset=utf-8',
  '.css': 'text/css; charset=utf-8',
  '.json': 'application/json; charset=utf-8',
  '.png': 'image/png',
  '.jpg': 'image/jpeg',
  '.jpeg': 'image/jpeg',
  '.webp': 'image/webp',
  '.svg': 'image/svg+xml',
  '.ico': 'image/x-icon',
  '.woff2': 'font/woff2',
  '.woff': 'font/woff',
};

function checkServerReady() {
  return new Promise((resolve) => {
    const req = http.get(URL, (res) => {
      res.resume();
      resolve(res.statusCode >= 200 && res.statusCode < 500);
    });
    req.on('error', () => resolve(false));
    req.setTimeout(800, () => {
      req.destroy();
      resolve(false);
    });
  });
}

function openBrowser() {
  spawn('cmd.exe', ['/c', 'start', '', URL], {
    detached: true,
    stdio: 'ignore',
    windowsHide: true,
  }).unref();
}

function startStaticServer() {
  const server = http.createServer((req, res) => {
    const rawUrl = (req.url || '/').split('?')[0];
    let relPath = decodeURIComponent(rawUrl);
    if (relPath === '/' || relPath === '') relPath = '/index.html';

    const filePath = path.resolve(DIST, '.' + relPath);
    if (!filePath.startsWith(DIST)) {
      res.writeHead(403);
      res.end('Forbidden');
      return;
    }

    fs.stat(filePath, (err, stat) => {
      const target = !err && stat.isFile() ? filePath : path.join(DIST, 'index.html');
      const ext = path.extname(target).toLowerCase();
      fs.readFile(target, (readErr, data) => {
        if (readErr) {
          res.writeHead(500);
          res.end('Server error');
          return;
        }
        res.writeHead(200, {
          'Content-Type': MIME[ext] || 'application/octet-stream',
          'Cache-Control': ext === '.html' ? 'no-cache' : 'public, max-age=3600',
        });
        res.end(data);
      });
    });
  });

  server.on('error', (err) => {
    if (err.code === 'EADDRINUSE') {
      process.exit(0);
    }
    process.exit(1);
  });

  server.listen(PORT, HOST);
}

async function ensureAndOpen() {
  if (await checkServerReady()) {
    openBrowser();
    return;
  }

  const child = spawn(process.execPath, [fileURLToPath(import.meta.url), '--serve'], {
    cwd: ROOT,
    detached: true,
    stdio: 'ignore',
    windowsHide: true,
  });
  child.unref();

  for (let i = 0; i < 30; i++) {
    await new Promise((r) => setTimeout(r, 150));
    if (await checkServerReady()) break;
  }
  openBrowser();
}

if (process.argv.includes('--serve')) {
  startStaticServer();
} else {
  ensureAndOpen();
}
