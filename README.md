# LDGS Atlas

Atlas didáctico, visual y de cero dependencias sobre la matemática detrás del programa **LdGS** (Landau–de Gennes–Skyrme) de Jarosław Duda. Interfaz en ES/EN/FR.

**Demo:** https://amurlaniakea.github.io/ldgs-atlas/

## Módulos (v0.4)
1. **Spin ½:** campo de líneas con cuatro defectos de índice ½ (bola peluda).
2. **Truco del cinturón:** 2π devuelve la matriz, solo 4π devuelve el cuaternión.
3. **Erizo y ley de Gauss en una red:** carga entera por cubo (Berg–Lüscher); carga dentro = flujo por el borde. Contrastado con el código de Duda.
4. **Grupo Q8 y defectos de línea:** las rotaciones de π conmutan, sus cuaterniones no (ij = k, ji = −k). Tabla contrastada con el código de Duda.
5. **Lo que falla y lo que sigue abierto:** libro de fallos, puntos abiertos y entradas no derivadas que el propio paper (v5.5) registra, parafraseado y con su página del PDF.

Cada módulo declara su base (código v2.9, texto v5.5 del paper) y lo que el propio autor marca como abierto o exploratorio, y separa la **matemática estándar** de la **identificación propuesta por LdGS** (condicional).

## Aviso
LdGS es un programa de investigación abierto, redactado con ayuda de IA y sin revisión externa. Este repo es material educativo independiente y original; no está avalado por el autor. Fuentes y agradecimientos: [FUENTES.md](FUENTES.md).

## Pruebas
`node --test tests/*.test.js`

## Licencia
AGPL-3.0-or-later. © 2026 Pedro Sordo Martínez

## Cómo citar
Ver `CITATION.cff` (el DOI se añadirá tras la primera release).
