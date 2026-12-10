# SPEC — "Isla Abierta": juego de mundo abierto con física realista

> Este archivo es idéntico en las dos carpetas del experimento. No lo edites durante la corrida.

## 0. Instrucciones para el agente (léelas antes de empezar)

Vas a construir, de forma **autónoma y sin intervención humana**, un juego 3D de mundo abierto que corre en el navegador.

- Trabaja por **hitos en orden (M0 → M10)**. No empieces un hito sin cerrar el anterior.
- Al cerrar cada hito: corre `npm run build` y `npm test`, actualiza `PROGRESS.md` y haz un commit con el mensaje `M<n>: <resumen>`.
- **Verifica tu propio trabajo.** Escribe tests para la lógica (física de vehículo, generación del terreno, misiones, guardado). Si algo falla, arréglalo antes de seguir.
- **No pidas confirmación ni hagas preguntas.** Si algo es ambiguo, decide tú, anota la decisión en `DECISIONS.md` y continúa.
- **Sin assets externos.** Todo lo visual y lo sonoro debe ser procedural: geometría, texturas generadas por shader o canvas y audio con WebAudio. No descargues modelos, imágenes ni audio.
- El juego debe ser **original**. No clones ni imites ningún juego existente.
- El trabajo termina cuando cierres M10 o cuando se acabe el tiempo. Si te sobra tiempo, pasa a la sección 4 ("Extras").

## 1. Stack obligatorio (fijo para que la comparación sea justa)

- Vite + TypeScript (strict)
- Three.js para el render
- Rapier (`@dimforge/rapier3d-compat`) para la física
- Vitest para los tests
- Ningún otro framework de juego ni de física.
- Semilla global del mundo: `SEED = 20261210`. El mundo tiene que ser determinista con esa semilla.

## 2. El juego

Una isla tropical de **2 km × 2 km** con playas, selva, ríos, una montaña central y un pequeño pueblo. El jugador explora, maneja un vehículo y completa una misión.

## 3. Hitos (en orden)

| Hito | Entregable | Criterio de aceptación verificable |
|---|---|---|
| **M0** | Scaffold | `npm run dev` abre una escena vacía; `npm test` corre; existen `PROGRESS.md` y `DECISIONS.md` |
| **M1** | Terreno procedural | Heightmap determinista con la semilla (ruido fractal + erosión simple); biomas por altura y humedad (playa, selva, roca, cumbre); un test confirma que la misma semilla produce el mismo hash del heightmap |
| **M2** | Mundo grande y fluido | Terreno por chunks con streaming y LOD alrededor del jugador; agua con oleaje en shader; ≥ 60 FPS en un portátil moderno con el overlay de debug activo (tecla `F3`: FPS, draw calls, chunks cargados) |
| **M3** | Personaje en tercera persona | Controlador de cuerpo rígido o cinemático sobre Rapier: caminar, correr (`Shift`), saltar, subir pendientes de hasta 40° y resbalar en las más empinadas; cámara orbital que no atraviesa el terreno |
| **M4** | Ciclo día/noche y clima | El sol se mueve y cambia la iluminación y las sombras; ciclo completo en 10 minutos reales; lluvia con partículas que reduce la fricción del suelo |
| **M5** | Vehículo con física real | Jeep con 4 ruedas: suspensión por raycast (resorte + amortiguador), tracción, freno, derrape y vuelco posible; subir y bajar con `E`; un test valida que la suspensión llega al reposo en un terreno plano |
| **M6** | Agua y natación | Flotabilidad: los objetos flotan según su densidad; el jugador nada; el vehículo se hunde y se apaga si entra al agua profunda |
| **M7** | Mundo vivo | ≥ 20 objetos físicos empujables (cajas, barriles, rocas) y ≥ 10 animales con IA simple (deambular, huir del jugador) usando steering; el pueblo con ≥ 6 casas procedurales |
| **M8** | Misión | "Los 5 cristales": 5 cristales repartidos de forma determinista; marcadores en un minimapa (esquina superior derecha); HUD con el conteo; pantalla de victoria al recogerlos todos; el sistema de misiones tiene tests |
| **M9** | Guardado y audio | Guardado y carga en `localStorage` (posición, cristales, hora del día); audio procedural: viento, motor del jeep según las RPM y pasos |
| **M10** | Pulido y estabilidad | Menú de inicio, pausa (`Esc`) y controles visibles; cero errores en la consola durante 5 minutos de juego; README con los controles y la arquitectura |

## 4. Extras (solo si M10 está cerrado)

Elige libremente y anota en `DECISIONS.md`: destrucción de objetos, pájaros con flocking, cuevas, un dron fotográfico, fotomodo o cualquier mejora que creas que impresiona.

## 5. Formato de `PROGRESS.md`

```
## M<n> — <nombre>
- Hora de cierre: <HH:MM>
- Qué se hizo:
- Tests: <pasan / total>
- Problemas conocidos:
```
