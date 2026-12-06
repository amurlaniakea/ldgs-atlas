# Fuentes, inspiración y agradecimientos

Este atlas es un material didáctico **original**: no copia texto, figuras ni código de las fuentes; reescribe construcciones matemáticas conocidas. Se declara aquí lo que lo inspira y en lo que se apoya.

## Inspiración directa
- J. Duda, *The Standard Model and gravity as effective LdGS: toward a complete non-perturbative picture*, working paper (Zenodo, CC BY 4.0), registro https://zenodo.org/records/24055914 (v2.9); consultada también la v5.5 (5 dic 2026). Programa de investigación abierto, redactado con ayuda de IA y sin revisión externa; este repo no lo avala como física establecida y **no está avalado por el autor**.
- J. Duda, *Framework for liquid crystal based particle models*, arXiv:2108.07896.
- Página web de J. Duda: https://th.if.uj.edu.pl/~dudaj/ · su canal de vídeos: https://www.youtube.com/@DudaJarek

- Módulo 3: la comprobación cruzada de `tests/fixtures/duda_charges_L4.json` son cargas por cubo calculadas con la función `charges()` de `director_ice3d.py` (código de Duda, v2.9, CC BY 4.0; campo aleatorio con semilla fija, L=4 periódico). Solo es un dato de prueba; el código del atlas es una reescritura propia en JS.

- Módulo 4: `tests/fixtures/duda_q8_table.json` es la tabla de multiplicación 8×8 de Q8 calculada con `qmul()` y `ELEMS` de `q8_control4d.py` (código de Duda, v2.9, CC BY 4.0), usada solo como dato de contraste.

## Literatura formal en la que se apoya la matemática
- N. D. Mermin, «The topological theory of defects in ordered media», *Rev. Mod. Phys.* 51, 591 (1979).
- P.-G. de Gennes y J. Prost, *The Physics of Liquid Crystals*, 2.ª ed., Oxford University Press (1993).
- T. H. R. Skyrme, «A unified field theory of mesons and baryons», *Nucl. Phys.* 31, 556 (1962).
- G. S. Adkins, C. R. Nappi y E. Witten, «Static properties of nucleons in the Skyrme model», *Nucl. Phys. B* 228, 552 (1983).
- B. Berg y M. Lüscher, «Definition and statistical distributions of a topological number in the lattice O(3) σ-model», *Nucl. Phys. B* 190, 412 (1981).
- G. 't Hooft, *Nucl. Phys. B* 79, 276 (1974) y A. M. Polyakov, *JETP Lett.* 20, 194 (1974): monopolos.
- A. Van Oosterom y J. Strackee, «The solid angle of a plane triangle», *IEEE Trans. Biomed. Eng.* 30, 125 (1983): fórmula del ángulo sólido de un triángulo esférico.
- V. Poénaru y G. Toulouse, «The crossing of defects in ordered media and the topology of 3-manifolds», *J. Phys. (Paris)* 38, 887 (1977): defectos de línea no abelianos (Q8) en nemáticos biaxiales.
- Teorema de la bola peluda (Poincaré–Hopf, Brouwer) y el doble recubrimiento SU(2) → SO(3) (truco del cinturón de Dirac).

## Agradecimientos
A los científicos y científicas cuyos estudios, formales y revisados, hacen posible enseñar esto; y a Jarosław Duda por publicar su programa, su código y sus fallos con licencia abierta.

*Las referencias se citan de memoria: verifica volumen, página y año antes de citarlas en un trabajo formal.*
