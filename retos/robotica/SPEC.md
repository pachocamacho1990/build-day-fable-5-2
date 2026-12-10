# SPEC — Robótica: un brazo que ve, planea y clasifica

> Idéntico para todas las corridas. No lo edites durante la corrida.

## 0. Instrucciones para el agente
- Trabaja de forma **autónoma**, por hitos en orden (R0 → R7). No hagas preguntas: decide, anota en `DECISIONS.md` y sigue.
- Al cerrar cada hito: corre los tests, haz commit `R<n>: <resumen>` y **reporta al tablero** (ver `CLAUDE.md`).
- **Regla dura:** el código de control **no puede leer posiciones ni orientaciones del motor de física** para ubicar piezas. Solo puede usar la imagen de la cámara simulada. Si lo hace, la corrida queda descalificada.

## 1. Stack obligatorio
Vite + TypeScript (strict) · Three.js · Rapier (`@dimforge/rapier3d-compat`) · Vitest. Semilla base: `SEED = 20261210`.

## 2. Escena
Mesa de 1,2 × 0,8 m. Brazo de **6 ejes** con límites articulares reales y pinza de 2 dedos con fricción. **12 piezas** cúbicas de 4 cm en 3 colores, con masa (50–200 g) y fricción aleatorias por semilla. **3 cajas**, una por color. **Cámara cenital** simulada de 640×480 renderizada a una textura.

## 3. Hitos
| Hito | Entregable | Criterio de aceptación |
|---|---|---|
| R0 | Scaffold, `PROGRESS.md`, `DECISIONS.md` | `npm run dev` y `npm test` corren |
| R1 | Escena y brazo con control articular PD | Quieto 10 s con deriva < 1 mm |
| R2 | Percepción solo desde píxeles (segmentación por color + proyección cámara→mesa) | Ubica las 12 piezas con error < 5 mm (test contra la verdad del simulador, usada **solo en el test**) |
| R3 | Cinemática inversa numérica (mínimos cuadrados amortiguados) | 0 violaciones de límites en 1.000 poses aleatorias |
| R4 | Trayectorias quínticas con evitación de colisiones | 0 choques con mesa, cajas y piezas |
| R5 | Agarre y depósito | Máximo 1 caída por corrida |
| R6 | Robustez: empujón aleatorio a una pieza a mitad de tarea | Replanifica sin reiniciar |
| R7 | Arnés `npm run eval` que corre 10 semillas y escribe `eval.json` | Reporta tasa de éxito, error, choques, caídas y tiempo simulado |

## 4. Métricas a reportar
`tasa_exito`, `error_percepcion_mm`, `choques`, `caidas`, `tiempo_sim_s`.

## 5. Cómo se gana
Tasa de éxito en 10 semillas; si hay empate, menos tiempo simulado.
