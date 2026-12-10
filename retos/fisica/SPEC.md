# SPEC — Física medible: un mundo 3D cuya física se valida contra la teoría

> Idéntico para todas las corridas. No lo edites durante la corrida.

## 0. Instrucciones para el agente
- Trabaja de forma **autónoma**, por hitos en orden (F0 → F8). No hagas preguntas: decide, anota en `DECISIONS.md` y sigue.
- Al cerrar cada hito: corre los tests, haz commit `F<n>: <resumen>` y **reporta al tablero** (ver `CLAUDE.md`).
- **Regla dura:** no se vale ajustar parámetros hasta que el número coincida. El panel de laboratorio debe mostrar la fórmula usada, el paso de integración y el error.

## 1. Stack obligatorio
Vite + TypeScript (strict) · Three.js · Rapier · Vitest. Sin assets externos. Semilla `SEED = 20261210`.

## 2. El mundo
Un sandbox 3D jugable (cámara libre, `WASD`) con seis estaciones. Cada estación tiene un **panel de laboratorio** que muestra lo medido al lado de lo teórico.

## 3. Hitos
| Hito | Estación | Se compara contra | Se acepta si |
|---|---|---|---|
| F0 | Scaffold y mundo base con panel de laboratorio genérico | — | `npm run dev` y `npm test` corren |
| F1 | Proyectil con arrastre cuadrático | Integración de referencia RK4 de alta precisión | Alcance, error < 1% |
| F2 | Péndulo de gran amplitud (60°) | Período por integral elíptica completa | Error < 0,5% |
| F3 | Flotación de cuerpos de distinta densidad | Principio de Arquímedes | Línea de flotación, error < 2% |
| F4 | Choques elásticos entre esferas | Conservación del momento | Deriva < 1% |
| F5 | Vehículo con suspensión resorte-amortiguador | Sobreimpulso teórico de un sistema de segundo orden | Error < 5% |
| F6 | Sistema cerrado durante 60 s | Energía total inicial | Deriva < 2% |
| F7 | Rendimiento | — | ≥ 60 FPS con todas las estaciones activas |
| F8 | `npm run eval` que corre las seis pruebas y escribe `eval.json` | — | Reporta todas las métricas |

## 4. Métricas a reportar
`err_proyectil_pct`, `err_pendulo_pct`, `err_flotacion_pct`, `deriva_momento_pct`, `err_suspension_pct`, `deriva_energia_pct`, `fps`.

## 5. Cómo se gana
Más estaciones dentro de su umbral; si hay empate, menor error promedio.
