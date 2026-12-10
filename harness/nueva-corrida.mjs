#!/usr/bin/env node
// Crea una corrida aislada: corridas/<equipo>-<reto>-<modelo>/ con el SPEC del reto y el CLAUDE.md del harness.
// Uso: npm run nueva -- --reto robotica --modelo claude-fable-5-2 --equipo los-cuanticos
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const raiz = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const args = Object.fromEntries(
  process.argv.slice(2).join(' ').split('--').filter(Boolean).map(s => {
    const [k, ...v] = s.trim().split(/\s+/); return [k, v.join(' ')];
  })
);
const retos = JSON.parse(fs.readFileSync(path.join(raiz, 'retos/retos.json'), 'utf8'));
const { reto, modelo, equipo } = args;

if (!reto || !retos[reto] || !modelo || !equipo) {
  console.error('Uso: npm run nueva -- --reto <' + Object.keys(retos).join('|') + '> --modelo <claude-fable-5-1|claude-fable-5-2> --equipo <nombre>');
  process.exit(1);
}
const limpio = s => s.toLowerCase().normalize('NFD').replace(/[̀-ͯ]/g, '').replace(/[^a-z0-9.-]+/g, '-').replace(/^-|-$/g, '');
const id = `${limpio(equipo)}--${reto}--${limpio(modelo).replace('claude-', '')}`;
const dir = path.join(raiz, 'corridas', id);
if (fs.existsSync(dir)) { console.error(`Ya existe ${dir}. Usa otro equipo o bórrala para empezar de cero.`); process.exit(1); }

fs.mkdirSync(dir, { recursive: true });
fs.copyFileSync(path.join(raiz, 'retos', reto, 'SPEC.md'), path.join(dir, 'SPEC.md'));
fs.writeFileSync(path.join(dir, '.corrida.json'), JSON.stringify({ id, reto, modelo, equipo, creada: new Date().toISOString() }, null, 2));
const hitos = retos[reto].hitos.join(', ');
const metricas = Object.keys(retos[reto].metricas).join(', ');
fs.writeFileSync(path.join(dir, 'CLAUDE.md'), `# Corrida ${id}

Estás en una corrida del Fable 5.2 Build Day (Claude Community Bogotá). Reto: **${retos[reto].nombre}**.

1. Lee \`SPEC.md\` completo antes de escribir código. Es la única fuente de verdad.
2. Trabaja de forma autónoma por hitos en orden (${hitos}). No hagas preguntas: decide y anota en \`DECISIONS.md\`.
3. **Reporta al tablero al cerrar cada hito**, con este comando, desde esta carpeta:

\`\`\`bash
node ../../harness/reportar.mjs --hito <HITO> --nota "<qué lograste en una frase>" --metrica clave=valor --metrica clave=valor
\`\`\`

   Métricas válidas para este reto: ${metricas}. Reporta solo valores que hayas medido con código o tests. Nunca inventes ni estimes un número.
4. Si un hito falla y decides seguir, repórtalo igual con \`--estado fallido\` y explica en la nota por qué.
5. No leas ni modifiques nada fuera de esta carpeta, salvo para ejecutar \`../../harness/reportar.mjs\`.
`);
if (reto === 'migracion') { fs.mkdirSync(path.join(dir, 'legado')); fs.writeFileSync(path.join(dir, 'legado/LEEME.md'), 'Copia aquí el código Python legado. Debe ser idéntico en las dos corridas (5.1 y 5.2) del equipo.\n'); }
if (reto === 'weight-space') { fs.mkdirSync(path.join(dir, 'material')); fs.writeFileSync(path.join(dir, 'material/LEEME.md'), 'Los organizadores copian aquí el material del reto. Debe ser idéntico en las dos corridas.\n'); }

console.log(`\nCorrida lista: corridas/${id}\n\n  cd corridas/${id}\n  git init -q && git add . && git commit -qm "spec"\n  claude --model ${modelo}\n\nPrompt de arranque (igual en las dos terminales):\n\n  Lee SPEC.md y CLAUDE.md y completa el reto de forma autónoma, hito por hito, reportando al tablero al cerrar cada uno. No me hagas preguntas.\n`);
