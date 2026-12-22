#!/usr/bin/env node
import fs from 'node:fs';
import http from 'node:http';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const ROOT = path.resolve(__dirname, '..');

function getArg(flag, fallback) {
  const i = process.argv.indexOf(flag);
  return i >= 0 && process.argv[i + 1] ? process.argv[i + 1] : fallback;
}

const serveRoot = path.resolve(ROOT, getArg('--root', 'site'));
const port = Number(getArg('--port', '4173'));

const MIME = {
  '.html': 'text/html; charset=utf-8',
  '.css': 'text/css; charset=utf-8',
  '.js': 'application/javascript; charset=utf-8',
  '.svg': 'image/svg+xml; charset=utf-8',
  '.png': 'image/png',
  '.jpg': 'image/jpeg',
  '.json': 'application/json; charset=utf-8',
  '.txt': 'text/plain; charset=utf-8',
  '.webmanifest': 'application/manifest+json; charset=utf-8'
};

const server = http.createServer((req, res) => {
  const urlObj = new URL(req.url || '/', `http://127.0.0.1:${port}`);
  let reqPath = decodeURIComponent(urlObj.pathname);

  if (reqPath === '/learn') {
    res.writeHead(301, { Location: '/learn/' });
    res.end();
    return;
  }
  if (reqPath === '/learn/game' || reqPath === '/learn/games') {
    res.writeHead(301, { Location: '/learn/games/' });
    res.end();
    return;
  }
  if (reqPath === '/learn/games/titles/agent-forge') {
    res.writeHead(301, { Location: '/learn/games/titles/agent-forge/' });
    res.end();
    return;
  }

  let filePath = path.resolve(serveRoot, '.' + reqPath);
  if (!filePath.startsWith(serveRoot)) {
    res.writeHead(403);
    res.end('Forbidden');
    return;
  }
  if (fs.existsSync(filePath) && fs.statSync(filePath).isDirectory()) {
    filePath = path.join(filePath, 'index.html');
  }
  if (!fs.existsSync(filePath)) {
    res.writeHead(404, { 'Content-Type': 'text/plain; charset=utf-8' });
    res.end('404 Not Found');
    return;
  }

  const ext = path.extname(filePath).toLowerCase();
  res.writeHead(200, {
    'Content-Type': MIME[ext] || 'application/octet-stream',
    'Cache-Control': 'no-cache'
  });
  fs.createReadStream(filePath).pipe(res);
});

server.listen(port, '127.0.0.1', () => {
  console.log(`Serving ${serveRoot} at http://127.0.0.1:${port}/`);
});
