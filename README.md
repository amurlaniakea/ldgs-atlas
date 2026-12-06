# LDGS Atlas

[![DOI](https://zenodo.org/badge/DOI/10.5281/zenodo.24890704.svg)](https://doi.org/10.5281/zenodo.24890704)
[![CI](https://github.com/amurlaniakea/ldgs-atlas/actions/workflows/pages.yml/badge.svg)](https://github.com/amurlaniakea/ldgs-atlas/actions)
[![Licencia: AGPL-3.0-or-later](https://img.shields.io/badge/licencia-AGPL--3.0--or--later-blue.svg)](LICENSE)

Atlas didáctico, visual e interactivo sobre la **matemática detrás del programa LdGS** (Landau–de Gennes–Skyrme) del físico Jarosław Duda: defectos topológicos, spin ½, grupo Q8 y erizos con ley de Gauss. Pensado para docencia y pedagogía. Sin dependencias, en JavaScript plano, con interfaz en **español, inglés y francés**.

**Demo en vivo:** https://amurlaniakea.github.io/ldgs-atlas/

## Aviso importante

LdGS es un **programa de investigación abierto**: su working paper está redactado con ayuda de IA y no ha pasado por revisión externa. Este repo es material educativo **independiente y original**, no avalado por el autor, y no presenta el programa como física establecida. Cada módulo separa la matemática estándar de lo que el paper propone, y declara la versión del paper en la que se basa.

## Módulos

| # | Módulo | Qué enseña |
|---|--------|------------|
| 1 | Spin ½ | Campo de líneas con cuatro defectos de índice ½ (teorema de la bola peluda) |
| 2 | Truco del cinturón | 2π devuelve la matriz de rotación; solo 4π devuelve el cuaternión |
| 3 | Erizo y ley de Gauss | Carga entera por cubo en una red (Berg–Lüscher); carga dentro = flujo por el borde |
| 4 | Grupo Q8 | Las rotaciones de π conmutan, sus cuaterniones no (ij = k, ji = −k) |
| 5 | Lo que falla | Fallos, puntos abiertos y entradas no derivadas que el propio paper registra |

Los módulos 3 y 4 se contrastan con el código de verificación publicado por Duda (cargas por cubo y tabla de Q8) mediante tests.

## Fuentes originales y agradecimientos

Este atlas existe gracias al trabajo abierto de **Jarosław Duda** (Universidad Jaguelónica, Cracovia), que publica su programa, su código y también sus fracasos con licencia abierta:

- Working paper: *The Standard Model and gravity as effective LdGS: toward a complete non-perturbative picture* (Zenodo, CC BY 4.0): https://zenodo.org/records/24055914
- Marco de partida: *Framework for liquid crystal based particle models*, arXiv:2108.07896
- Su página web: https://th.if.uj.edu.pl/~dudaj/
- Su canal de vídeos, donde explica su teoría: https://www.youtube.com/@DudaJarek

La matemática que se enseña descansa en literatura formal y revisada (Mermin, de Gennes y Prost, Skyrme, Adkins–Nappi–Witten, Berg–Lüscher, Poénaru–Toulouse, 't Hooft, Polyakov, Van Oosterom–Strackee). La bibliografía completa, con lo que se usa de cada fuente, está en [FUENTES.md](FUENTES.md). Gracias a los científicos y científicas cuyos estudios hacen posible enseñar esto.

## Estructura

```
index.html        página con los cinco módulos
js/core.js        matemática y textos (ES/EN/FR), sin DOM
js/app.js         interfaz y dibujo en canvas
tools/            render-static.js: rellena el HTML estático desde core.js (node tools/render-static.js)
tests/            pruebas con node:test y datos de contraste con el código de Duda
```

## Ejecutar y probar

```bash
node --test tests/*.test.js
python3 -m http.server 8000   # y abrir http://localhost:8000
```

## Cómo citar

Si usas este atlas, cítalo así (DOI de la versión v0.5.0):

```bibtex
@software{sordo_ldgs_atlas_2026,
  author  = {Sordo Martínez, Pedro},
  title   = {ldgs-atlas},
  year    = {2026},
  version = {0.5.0},
  doi     = {10.5281/zenodo.24890704},
  url     = {https://github.com/amurlaniakea/ldgs-atlas},
  license = {AGPL-3.0-or-later}
}
```

Para citar la teoría, cita siempre el trabajo original de Duda (enlaces arriba), no este atlas. Ver también [CITATION.cff](CITATION.cff).

## Licencia

AGPL-3.0-or-later. Texto completo en [LICENSE](LICENSE).

---

*Tecnósfera al servicio de la Biósfera. · La Paz Es El Camino.*

© 2026 Pedro Sordo Martínez
