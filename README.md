# Fable 5.2 Build Day · Retos al límite

Claude Community Bogotá · Microsoft Colombia + BeeOne · 10 de diciembre de 2026

Este repo tiene todo lo que necesitas para comparar **Claude Fable 5.1 y Claude Fable 5.2 en igualdad de condiciones**: los specs de cada reto, un harness que crea corridas aisladas y un tablero donde los mismos agentes van reportando sus resultados en vivo.

## Los retos

| Reto | Carpeta | Qué pone a prueba |
|---|---|---|
| Isla Abierta | `retos/isla-abierta` | Un juego de mundo abierto con física real, de principio a fin |
| Robótica | `retos/robotica` | Percepción solo con píxeles, cinemática inversa, planeación y agarre |
| Física medible | `retos/fisica` | Un mundo 3D cuya física se valida contra la teoría |
| Migración | `retos/migracion` | Python heredado a Rust, demostrando equivalencia |
| Weight-space programming | `retos/weight-space` | Leer, arreglar y escribir pesos de una red sin gradiente |

## Cómo se corre (10 minutos)

Requisitos: Node 18 o superior, Git y Claude Code.

```bash
git clone https://github.com/pachocamacho1990/build-day-fable-5-2.git
cd build-day-fable-5-2

# 1. Crea las dos corridas de tu equipo, una por modelo
npm run nueva -- --reto robotica --modelo claude-fable-5-1 --equipo los-cuanticos
npm run nueva -- --reto robotica --modelo claude-fable-5-2 --equipo los-cuanticos

# 2. Abre el tablero en otra terminal
npm run tablero        # http://localhost:4317

# 3. Una terminal por corrida
cd corridas/los-cuanticos--robotica--fable-5-1 && git init -q && git add . && git commit -qm "spec"
claude --model claude-fable-5-1
```

Pega **el mismo prompt, en el mismo minuto**, en las dos terminales:

```
Lee SPEC.md y CLAUDE.md y completa el reto de forma autónoma, hito por hito, reportando al tablero al cerrar cada uno. No me hagas preguntas.
```

## Reglas de igualdad de condiciones

1. El mismo `SPEC.md`, sin editarlo durante la corrida.
2. La misma máquina, la misma versión de Claude Code y el mismo nivel de esfuerzo (revísalo con `/status`).
3. El mismo modo de permisos en las dos terminales.
4. Nadie interviene. Si un agente pregunta algo, responde en las dos lo mismo: `Decide tú según SPEC.md y continúa.`
5. Para Migración y Weight-space, el contenido de `legado/` o `material/` es idéntico en las dos corridas.

## El tablero

Cada agente reporta al cerrar un hito con:

```bash
node ../../harness/reportar.mjs --hito R3 --nota "IK sin violaciones" --metrica choques=0
```

Los reportes quedan en `resultados/<corrida>.json`, y el tablero pone las dos corridas de cada equipo lado a lado: hitos cumplidos, la última nota y las métricas, con la mejor marcada.

**Para la comparativa de todo el evento**, al terminar abre un pull request que agregue solo tus archivos de `resultados/`. El tablero publicado en GitHub Pages lee los resultados directamente del repo.

## Lo que buscamos

Un reto vale si muestra dónde se rompe el modelo. Hay premio para el hallazgo de fallo más interesante: repórtalo con `--estado fallido` y una buena nota.
