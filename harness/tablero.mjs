#!/usr/bin/env node
// Servidor local del tablero, sin dependencias. Abre http://localhost:4317
import http from 'node:http';
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const raiz = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const PUERTO = Number(process.env.PORT || 4317);

function resultados() {
  const d = path.join(raiz, 'resultados');
  return fs.readdirSync(d).filter(f => f.endsWith('.json')).map(f => {
    try { return JSON.parse(fs.readFileSync(path.join(d, f), 'utf8')); } catch { return null; }
  }).filter(Boolean);
}

http.createServer((req, res) => {
  const url = req.url.split('?')[0];
  const json = o => { res.writeHead(200, { 'content-type': 'application/json; charset=utf-8', 'cache-control': 'no-store' }); res.end(JSON.stringify(o)); };
  if (url === '/api/resultados') return json(resultados());
  if (url === '/api/retos') return json(JSON.parse(fs.readFileSync(path.join(raiz, 'retos/retos.json'), 'utf8')));
  if (url === '/' || url === '/index.html') {
    res.writeHead(200, { 'content-type': 'text/html; charset=utf-8' });
    return res.end(fs.readFileSync(path.join(raiz, 'tablero/index.html')));
  }
  res.writeHead(404); res.end('no encontrado');
}).listen(PUERTO, () => console.log(`Tablero en http://localhost:${PUERTO}`));
