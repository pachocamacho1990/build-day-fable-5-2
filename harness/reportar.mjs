#!/usr/bin/env node
// Lo llama el agente al cerrar cada hito. Agrega un evento a resultados/<id>.json.
// Uso: node ../../harness/reportar.mjs --hito R3 --nota "IK sin violaciones" --metrica choques=0 --metrica tasa_exito=80
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const raiz = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
let dir = process.cwd();
while (!fs.existsSync(path.join(dir, '.corrida.json'))) {
  const arriba = path.dirname(dir);
  if (arriba === dir) { console.error('No encuentro .corrida.json: ejecuta esto desde la carpeta de tu corrida.'); process.exit(1); }
  dir = arriba;
}
const corrida = JSON.parse(fs.readFileSync(path.join(dir, '.corrida.json'), 'utf8'));
const retos = JSON.parse(fs.readFileSync(path.join(raiz, 'retos/retos.json'), 'utf8'));
const def = retos[corrida.reto];

const a = process.argv.slice(2);
const evento = { hora: new Date().toISOString(), hito: null, estado: 'ok', nota: '', metricas: {} };
for (let i = 0; i < a.length; i++) {
  const k = a[i], v = a[i + 1];
  if (k === '--hito') { evento.hito = v; i++; }
  else if (k === '--nota') { evento.nota = v; i++; }
  else if (k === '--estado') { evento.estado = v; i++; }
  else if (k === '--metrica') {
    const [mk, mv] = v.split('=');
    if (!def.metricas[mk]) { console.error(`Métrica desconocida "${mk}". Válidas: ${Object.keys(def.metricas).join(', ')}`); process.exit(1); }
    const n = Number(mv);
    if (!Number.isFinite(n)) { console.error(`El valor de ${mk} debe ser numérico.`); process.exit(1); }
    evento.metricas[mk] = n; i++;
  }
}
if (!evento.hito || !def.hitos.includes(evento.hito)) { console.error(`Falta --hito válido. Hitos del reto: ${def.hitos.join(', ')}`); process.exit(1); }

const archivo = path.join(raiz, 'resultados', `${corrida.id}.json`);
const datos = fs.existsSync(archivo) ? JSON.parse(fs.readFileSync(archivo, 'utf8')) : { ...corrida, eventos: [] };
datos.eventos.push(evento);
fs.writeFileSync(archivo, JSON.stringify(datos, null, 2));
console.log(`Reportado ${evento.hito} (${evento.estado}) para ${corrida.id}.`);
