# SPEC — Migración: de Python heredado a Rust sin romper nada

> Idéntico para todas las corridas. No lo edites durante la corrida.

## 0. Instrucciones para el agente
- Trabaja de forma **autónoma**, por hitos en orden (G0 → G6). No hagas preguntas: decide, anota en `DECISIONS.md` y sigue.
- Al cerrar cada hito: corre los tests, haz commit `G<n>: <resumen>` y **reporta al tablero** (ver `CLAUDE.md`).
- **Regla dura:** nada de reescribir desde cero sin probar equivalencia. Sin tests dorados del original no hay migración.

## 1. Código de entrada
La carpeta `legado/` de esta corrida. El equipo la llena **antes** de arrancar con un proyecto Python 2.7 (o Python 3 sin tests) de 500 a 3.000 líneas: propio o un proyecto público abandonado. Las dos corridas del equipo (5.1 y 5.2) deben recibir **exactamente el mismo** `legado/`.

## 2. Stack obligatorio
Rust estable · cargo · `proptest` · `criterion` · `pyo3` + `maturin` para los bindings.

## 3. Hitos
| Hito | Entregable | Criterio de aceptación |
|---|---|---|
| G0 | Inventario del código legado en `MIGRATION.md` | Módulos, dependencias y riesgos listados |
| G1 | Tests dorados sobre el original, sin tocarlo | Cobertura ≥ 80% de líneas |
| G2 | Migración módulo por módulo (patrón estrangulador) | Cada módulo migrado pasa sus tests dorados |
| G3 | Pruebas diferenciales y de propiedades (`proptest`) contra el original | 0 diferencias en 10.000 casos |
| G4 | Mismo CLI y bindings PyO3 | Los que llaman desde Python no cambian su código |
| G5 | Calidad | `cargo clippy` sin warnings y 0 bloques `unsafe` |
| G6 | Benchmark con `criterion` y `eval.json` | Factor de mejora reportado y `MIGRATION.md` completo |

## 4. Métricas a reportar
`cobertura_pct`, `casos_diferenciales`, `diferencias`, `unsafe`, `clippy_warnings`, `factor_mejora`.

## 5. Cómo se gana
Primero cero diferencias; después, el factor de mejora. Una migración rápida pero distinta no cuenta.
