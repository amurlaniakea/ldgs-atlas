/*
SPDX-FileCopyrightText: 2026 Pedro Sordo Martínez <amurlaniakea@gmail.com>
SPDX-License-Identifier: AGPL-3.0-or-later
*/
(function (root) {
'use strict';
const i18n = {
 es: { title:'LDGS Atlas', sub:'Atlas didáctico: la matemática detrás del programa LdGS (Duda)', warn:'Material educativo independiente y original. El programa LdGS es una propuesta abierta, redactada con ayuda de IA y sin revisión externa; no es física establecida. No avalado por el autor.',
  m1:'1 · Spin ½: cuatro defectos de índice ½', m1d:'Campo de líneas (eje menor) alrededor de un erizo, en coordenada estereográfica. Teorema de la bola peluda: los índices suman 2.', idx:'Índices (norte, sur, +x, −x)', sum:'Suma',
  m2:'2 · Truco del cinturón: 2π no basta, hace falta 4π', m2d:'La rotación vuelve a su matriz en 2π, pero el cuaternión cambia de signo; solo regresa en 4π.', ang:'Ángulo', quat:'Cuaternión', mat:'Matriz = identidad', yes:'sí', no:'no',
  stM:'Matemática estándar', stP:'Identificación del programa LdGS: propuesta (condicional)', src:'Fuentes y agradecimientos',
  m3:'3 · Erizo y ley de Gauss en una red', m3d:'Director en una red cúbica: cada cubo tiene una carga entera (ángulo sólido de Berg–Lüscher). La carga dentro de la caja es igual al flujo por su borde.', cen:'Posición x del centro', anti:'anti-erizo (carga −1)', qin:'Carga dentro', flx:'Flujo por el borde / 4π',
  m4:'4 · Grupo Q8: los defectos de línea no conmutan', m4d:'Los defectos de línea de un nemático biaxial se clasifican por Q8. Las rotaciones de π conmutan, pero sus cuaterniones no: ij = k y ji = −k.', ela:'Elemento a', elb:'Elemento b', conm:'Conmutador', rots:'Misma rotación',
  v1:'Base: v5.5, PDF p. 52 («Four half-lines», S): un eje del marco es un campo de líneas tangente a S² con índice total 2, genéricamente cuatro defectos de índice ½. El campo mostrado es un ejemplo ilustrativo, no el mínimo de energía: para un cascarón nemático de una constante el paper sitúa los cuatro defectos en los vértices de un tetraedro.', v2:'Matemática estándar. En la v5.5 (PDF p. 347) el autor retira una versión anterior que usaba la relación del cinturón para derivar el signo de espín-estadística: haría falta un espacio de configuraciones con cintas, aún sin derivar. Este módulo solo enseña la matemática, no esa derivación.', v3:'Base: Cálculo 3 de Duda (código v2.9; v5.5, Fig. 110, PDF p. 315). Que dF cuenta los erizos de forma exacta es matemática comprobada aquí; la lectura física (fotón, plasma de monopolos) es exploratoria según el propio autor.', v4:'Base: líneas Q8 de la v5.5 (PDF pp. 4 y 245). El paper matiza que el grupo de líneas depende del exterior: con uno uniaxial se fusionan clases (Z2 × Z2) y solo uno totalmente biaxial conserva todas; aquí solo se enseña Q8.', leg:'Rojo, verde y azul: ejes x, y, z del marco tras la operación. Gris: marco sin rotar.',
  m5:'5 · Lo que falla y lo que sigue abierto', m5d:'El propio paper registra sus fracasos: el 5 de diciembre la acción mínima y las doce rutas de la fila rechazada del tablero se probaron y se descartaron. Así se lee una propuesta honesta.', v5:'Todo sale de la v5.5, parafraseado y con la página del PDF de cada pasaje (no la numeración impresa). Verifica siempre en el original.', fa:'Todo', stF:'Falla / retirado', stO:'Abierto', stI:'Entrada', pgl:'PDF p.',
  e1t:'Gravitomagnetismo', e1x:'Con una rigidez en la pata temporal salen el lapse, el shift y el arrastre de marcos de la RG en tamaño, pero con el signo opuesto; la norma de la pata no lo arregla sin una inestabilidad de gradiente.',
  e2t:'Interacción nuclear', e2x:'La cola de pión reparada pasa la prueba de forma del deuterón con la ligadura ajustada; la proyección rígida de corto alcance probada falla, la interacción efectiva conserva contactos empíricos y el cálculo relajado aún no cumple las puertas registradas.',
  e3t:'Tres familias', e3x:'Al tablero le faltaba el entero más importante: exactamente tres familias (Nν = 2,98). La etiqueta de familia de μ y τ sigue abierta.',
  e4t:'Cuanto circulante', e4x:'El mecanismo se retira: la atracción que necesitaría es unas 3000 veces la de un objeto del tamaño de un núcleo. Las tensiones que pedirían el muon y el tau no pueden ser tensiones de la tríada cargada.',
  e5t:'Signo de espín-estadística', e5x:'Una versión anterior lo derivaba con la relación del cinturón; se retira, porque haría falta un espacio de configuraciones con cintas, sin derivar. Otra afirmación baja de S a C: con tres ejes distintos, una vuelta de 4π puede deshacerse inclinando un eje.',
  e6t:'Entradas que siguen siendo entradas', e6x:'mn − mp, las tres masas de los leptones, α, fπ, mπ, Δ − N y el sector electrodébil con el W no se derivan: se introducen como datos.',
  gl:'Glosario para empezar', play:'▶ Reproducir', stop:'⏸ Pausa',
  g1t:'Nemático biaxial', g1x:'Cristal líquido cuyas moléculas se alinean sin orden de posición. En el caso biaxial los tres ejes perpendiculares son distintos entre sí, así que el orden se describe con un marco de tres ejes y no con una sola dirección.',
  g2t:'Campo de líneas', g2x:'En cada punto hay una dirección sin sentido: una flecha y su opuesta cuentan como lo mismo. Por eso los índices pueden ser semienteros, como ½.',
  g3t:'Defecto topológico', g3x:'Punto o línea donde el orden no se puede definir y que no desaparece con deformaciones suaves del campo; solo puede aniquilarse junto a otro de carga opuesta.',
  g4t:'Erizo', g4x:'Defecto puntual en el que el campo apunta hacia fuera en todas las direcciones desde un punto. Su carga es el número de veces que el campo cubre la esfera que lo rodea.',
  g5t:'Índice', g5x:'Número de vueltas que da el campo (o la línea) al recorrer un lazo alrededor de un defecto. Para líneas puede valer ½.',
  g6t:'Cuaternión', g6x:'Número de cuatro componentes que codifica una rotación en el espacio. Un cuaternión y su opuesto dan la misma rotación; por eso hacen falta 4π para volver al cuaternión inicial.' },
 en: { title:'LDGS Atlas', sub:'Teaching atlas: the mathematics behind the LdGS programme (Duda)', warn:'Independent, original educational material. LdGS is an open proposal, drafted with AI assistance and not externally peer-reviewed; it is not established physics. Not endorsed by the author.',
  m1:'1 · Spin ½: four defects of index ½', m1d:'Line field (minor axis) around a hedgehog, in stereographic coordinates. Hairy-ball theorem: the indices add up to 2.', idx:'Indices (north, south, +x, −x)', sum:'Sum',
  m2:'2 · Belt trick: 2π is not enough, 4π is needed', m2d:'The rotation matrix returns at 2π, but the quaternion flips sign; it only returns at 4π.', ang:'Angle', quat:'Quaternion', mat:'Matrix = identity', yes:'yes', no:'no',
  stM:'Standard mathematics', stP:'LdGS identification: proposal (conditional)', src:'Sources and acknowledgements',
  m3:'3 · Hedgehog and Gauss law on a lattice', m3d:'Director on a cubic lattice: each cube carries an integer charge (Berg–Lüscher solid angle). The charge inside the box equals the flux through its boundary.', cen:'Centre x position', anti:'anti-hedgehog (charge −1)', qin:'Charge inside', flx:'Boundary flux / 4π',
  m4:'4 · The Q8 group: line defects do not commute', m4d:'Line defects of a biaxial nematic are classified by Q8. The π rotations commute, but their quaternions do not: ij = k and ji = −k.', ela:'Element a', elb:'Element b', conm:'Commutator', rots:'Same rotation',
  v1:'Basis: v5.5, PDF p. 52 («Four half-lines», S): a frame axis is a tangent line field on S² with total index 2, generically four index-½ defects. The field shown is an illustrative example, not the energy minimum: for a one-constant nematic shell the paper places the four defects at the vertices of a tetrahedron.', v2:'Standard mathematics. In v5.5 (PDF p. 347) the author withdraws an earlier version that used the belt relation to derive the spin-statistics sign: a ribbon-like configuration space would be needed, not yet derived. This module teaches only the mathematics, not that derivation.', v3:'Basis: Duda’s Calculation 3 (code v2.9; v5.5, Fig. 110, PDF p. 315). That dF counts hedgehogs exactly is mathematics checked here; the physical reading (photon, monopole plasma) is exploratory according to the author himself.', v4:'Basis: Q8 lines in v5.5 (PDF pp. 4 and 245). The paper notes the line group depends on the exterior: with a uniaxial one classes merge (Z2 × Z2) and only a fully biaxial one keeps them all; only Q8 is taught here.', leg:'Red, green and blue: frame axes x, y, z after the operation. Grey: unrotated frame.',
  m5:'5 · What fails and what stays open', m5d:'The paper itself records its failures: on 5 December the minimal action and the twelve routes of the board’s rejected row were tested and ruled out. This is how an honest proposal reads.', v5:'Everything comes from v5.5, paraphrased and with the PDF page of each passage (not the printed numbering). Always check the original.', fa:'All', stF:'Fails / withdrawn', stO:'Open', stI:'Input', pgl:'PDF p.',
  e1t:'Gravitomagnetism', e1x:'A stiffness on the time leg gives GR’s lapse, shift and frame dragging in size, but with the opposite sign; the leg’s own norm does not repair it without a gradient instability.',
  e2t:'Nuclear interaction', e2x:'The repaired pion tail passes the held-out deuteron shape test with binding fitted; the tested frozen short-range projection fails, the effective interaction keeps empirical contacts and the relaxed calculation has yet to meet the registered gates.',
  e3t:'Three families', e3x:'The board lacked the most important integer: exactly three families (Nν = 2.98). The family label of μ and τ stays open.',
  e4t:'Circulating quantum', e4x:'The mechanism is withdrawn: the attraction it needs is some 3000 times that of a core-sized object. The tensions the muon and tau would need cannot be tensions of the charged triad.',
  e5t:'Spin-statistics sign', e5x:'An earlier version derived it with the belt relation; it is withdrawn, since a ribbon-like configuration space would be needed, not yet derived. Another claim drops from S to C: with three distinct axes a 4π turn can unwind by tilting an axis.',
  e6t:'Inputs that stay inputs', e6x:'mn − mp, the three lepton masses, α, fπ, mπ, Δ − N and the electroweak sector with the W are not derived: they enter as data.',
  gl:'Glossary to get started', play:'▶ Play', stop:'⏸ Pause',
  g1t:'Biaxial nematic', g1x:'A liquid crystal whose molecules align without positional order. In the biaxial case the three perpendicular axes are all different, so the order is described by a frame of three axes rather than a single direction.',
  g2t:'Line field', g2x:'At each point there is a direction without sense: an arrow and its opposite count as the same. That is why indices can be half-integers, like ½.',
  g3t:'Topological defect', g3x:'A point or line where the order cannot be defined and which does not vanish under smooth deformations of the field; it can only annihilate together with an opposite one.',
  g4t:'Hedgehog', g4x:'A point defect where the field points outward in every direction from a point. Its charge is the number of times the field covers the sphere around it.',
  g5t:'Index', g5x:'The number of turns the field (or line) makes along a loop around a defect. For lines it can be ½.',
  g6t:'Quaternion', g6x:'A four-component number that encodes a rotation in space. A quaternion and its negative give the same rotation; that is why 4π is needed to return to the initial quaternion.' },
 fr: { title:'LDGS Atlas', sub:'Atlas pédagogique : les mathématiques du programme LdGS (Duda)', warn:'Matériel éducatif indépendant et original. LdGS est une proposition ouverte, rédigée avec l’aide d’IA et sans relecture externe ; ce n’est pas de la physique établie. Non approuvé par l’auteur.',
  m1:'1 · Spin ½ : quatre défauts d’indice ½', m1d:'Champ de lignes (axe mineur) autour d’un hérisson, en coordonnée stéréographique. Théorème de la boule chevelue : les indices totalisent 2.', idx:'Indices (nord, sud, +x, −x)', sum:'Somme',
  m2:'2 · Astuce de la ceinture : 2π ne suffit pas, il faut 4π', m2d:'La matrice revient à 2π, mais le quaternion change de signe ; il ne revient qu’à 4π.', ang:'Angle', quat:'Quaternion', mat:'Matrice = identité', yes:'oui', no:'non',
  stM:'Mathématiques standard', stP:'Identification LdGS : proposition (conditionnelle)', src:'Sources et remerciements',
  m3:'3 · Hérisson et loi de Gauss sur un réseau', m3d:'Directeur sur un réseau cubique : chaque cube porte une charge entière (angle solide de Berg–Lüscher). La charge dans la boîte égale le flux à travers son bord.', cen:'Position x du centre', anti:'anti-hérisson (charge −1)', qin:'Charge à l’intérieur', flx:'Flux au bord / 4π',
  m4:'4 · Le groupe Q8 : les défauts de ligne ne commutent pas', m4d:'Les défauts de ligne d’un nématique biaxial sont classés par Q8. Les rotations de π commutent, mais pas leurs quaternions : ij = k et ji = −k.', ela:'Élément a', elb:'Élément b', conm:'Commutateur', rots:'Même rotation',
  v1:'Base : v5.5, PDF p. 52 («Four half-lines», S) : un axe du repère est un champ de lignes tangent à S² d’indice total 2, génériquement quatre défauts d’indice ½. Le champ montré est un exemple illustratif, pas le minimum d’énergie : pour une coque nématique à une constante, le papier place les quatre défauts aux sommets d’un tétraèdre.', v2:'Mathématiques standard. Dans la v5.5 (PDF p. 347) l’auteur retire une version antérieure qui utilisait la relation de la ceinture pour dériver le signe spin-statistique : il faudrait un espace de configurations à rubans, pas encore dérivé. Ce module n’enseigne que les mathématiques, pas cette dérivation.', v3:'Base : Calcul 3 de Duda (code v2.9 ; v5.5, Fig. 110, PDF p. 315). Que dF compte exactement les hérissons est une mathématique vérifiée ici ; la lecture physique (photon, plasma de monopôles) est exploratoire selon l’auteur lui-même.', v4:'Base : lignes Q8 de la v5.5 (PDF pp. 4 et 245). Le papier précise que le groupe de lignes dépend de l’extérieur : avec un extérieur uniaxial des classes fusionnent (Z2 × Z2) et seul un extérieur totalement biaxial les garde toutes ; ici on n’enseigne que Q8.', leg:'Rouge, vert et bleu : axes x, y, z du repère après l’opération. Gris : repère non tourné.',
  m5:'5 · Ce qui échoue et ce qui reste ouvert', m5d:'Le papier consigne lui-même ses échecs : le 5 décembre l’action minimale et les douze pistes de la ligne rejetée du tableau ont été testées et écartées. Voilà comment se lit une proposition honnête.', v5:'Tout provient de la v5.5, paraphrasé et avec la page du PDF de chaque passage (pas la numérotation imprimée). Vérifiez toujours l’original.', fa:'Tout', stF:'Échoue / retiré', stO:'Ouvert', stI:'Donnée d’entrée', pgl:'PDF p.',
  e1t:'Gravitomagnétisme', e1x:'Une rigidité sur la jambe temporelle donne le lapse, le shift et l’entraînement des repères de la RG en taille, mais avec le signe opposé ; la norme de la jambe ne le corrige pas sans instabilité de gradient.',
  e2t:'Interaction nucléaire', e2x:'La queue de pion réparée passe le test de forme du deutéron avec la liaison ajustée ; la projection rigide à courte portée testée échoue, l’interaction effective garde des contacts empiriques et le calcul relâché ne remplit pas encore les portes enregistrées.',
  e3t:'Trois familles', e3x:'Il manquait au tableau l’entier le plus important : exactement trois familles (Nν = 2,98). L’étiquette de famille de μ et τ reste ouverte.',
  e4t:'Quantum circulant', e4x:'Le mécanisme est retiré : l’attraction requise est environ 3000 fois celle d’un objet de la taille d’un cœur. Les tensions que demanderaient le muon et le tau ne peuvent pas être celles de la triade chargée.',
  e5t:'Signe spin-statistique', e5x:'Une version antérieure le dérivait par la relation de la ceinture ; elle est retirée, car il faudrait un espace de configurations à rubans, non dérivé. Une autre affirmation passe de S à C : avec trois axes distincts, un tour de 4π peut se défaire en inclinant un axe.',
  e6t:'Données d’entrée qui le restent', e6x:'mn − mp, les trois masses des leptons, α, fπ, mπ, Δ − N et le secteur électrofaible avec le W ne sont pas dérivés : ils entrent comme données.',
  gl:'Glossaire pour commencer', play:'▶ Lecture', stop:'⏸ Pause',
  g1t:'Nématique biaxial', g1x:'Cristal liquide dont les molécules s’alignent sans ordre de position. Dans le cas biaxial les trois axes perpendiculaires sont tous différents : l’ordre se décrit par un repère de trois axes et non par une seule direction.',
  g2t:'Champ de lignes', g2x:'En chaque point il y a une direction sans sens : une flèche et son opposée comptent pour la même. C’est pourquoi les indices peuvent être demi-entiers, comme ½.',
  g3t:'Défaut topologique', g3x:'Point ou ligne où l’ordre ne peut pas être défini et qui ne disparaît pas par déformation douce du champ ; il ne peut s’annihiler qu’avec un défaut de charge opposée.',
  g4t:'Hérisson', g4x:'Défaut ponctuel où le champ pointe vers l’extérieur dans toutes les directions à partir d’un point. Sa charge est le nombre de fois que le champ recouvre la sphère qui l’entoure.',
  g5t:'Indice', g5x:'Nombre de tours que fait le champ (ou la ligne) le long d’un lacet autour d’un défaut. Pour des lignes il peut valoir ½.',
  g6t:'Quaternion', g6x:'Nombre à quatre composantes qui code une rotation dans l’espace. Un quaternion et son opposé donnent la même rotation ; c’est pourquoi il faut 4π pour revenir au quaternion initial.' }
};
const cmul = (a, b) => [a[0]*b[0] - a[1]*b[1], a[0]*b[1] + a[1]*b[0]];
// q(w) = w (w^2 - 1): zeros at 0, +1, -1 and a simple pole-order excess at infinity
function lineAngle(w) { const w2 = cmul(w, w), v = cmul(w, [w2[0] - 1, w2[1]]); return Math.atan2(v[1], v[0]) / 2; }
function e2At(x, y, z) {
  const r = Math.hypot(x, y, z), th = Math.acos(Math.max(-1, Math.min(1, z / r))), ph = Math.atan2(y, x);
  const t = Math.tan(th / 2), a = lineAngle([t * Math.cos(ph), t * Math.sin(ph)]);
  const c = Math.cos(a - ph), s = Math.sin(a - ph);
  const tv = [Math.cos(th)*Math.cos(ph), Math.cos(th)*Math.sin(ph), -Math.sin(th)], pv = [-Math.sin(ph), Math.cos(ph), 0];
  return [0, 1, 2].map(i => c * tv[i] + s * pv[i]);
}
const dot = (u, v) => u[0]*v[0] + u[1]*v[1] + u[2]*v[2];
const cross = (u, v) => [u[1]*v[2]-u[2]*v[1], u[2]*v[0]-u[0]*v[2], u[0]*v[1]-u[1]*v[0]];
const unit = u => { const n = Math.hypot(...u); return u.map(c => c / n); };
// winding index of the line field on a small circle around p (angle doubled: lines, not arrows)
function indexAt(p, eps = 2e-3, N = 2000) {
  p = unit(p); const a = unit(cross(p, [0.3, 0.5, 0.8])), b = cross(p, a), th = [];
  for (let k = 0; k < N; k++) {
    const t = 2 * Math.PI * k / N, c = Math.cos(t), s = Math.sin(t);
    const x = [0, 1, 2].map(i => Math.cos(eps) * p[i] + Math.sin(eps) * (c * a[i] + s * b[i]));
    const e = e2At(x[0], x[1], x[2]); th.push(Math.atan2(dot(e, b), dot(e, a)));
  }
  let tot = 0;
  for (let k = 0; k < N; k++) { let d = 2 * (th[(k + 1) % N] - th[k]); d -= 2 * Math.PI * Math.round(d / (2 * Math.PI)); tot += d; }
  return tot / (4 * Math.PI);
}
function quatToMatrix(q) {
  const [w, x, y, z] = q;
  return [[1-2*(y*y+z*z), 2*(x*y-w*z), 2*(x*z+w*y)], [2*(x*y+w*z), 1-2*(x*x+z*z), 2*(y*z-w*x)], [2*(x*z-w*y), 2*(y*z+w*x), 1-2*(x*x+y*y)]];
}
// rotation by angle t about unit axis: unit quaternion [w,x,y,z] and its 3x3 matrix
function belt(t, ax = [0, 0, 1]) {
  const n = unit(ax), s = Math.sin(t / 2), q = [Math.cos(t / 2), s * n[0], s * n[1], s * n[2]];
  return { q, R: quatToMatrix(q) };
}
const isIdentity = (R, tol = 1e-9) => R.every((row, i) => row.every((v, j) => Math.abs(v - (i === j ? 1 : 0)) < tol));
// Berg–Lüscher: solid angle of the spherical triangle (a,b,c); a face = two triangles; cube charge = net flux / 4π
function tri(a, b, c) { return 2 * Math.atan2(dot(a, cross(b, c)), 1 + dot(a, b) + dot(b, c) + dot(c, a)); }
const FACE = [[[0,0,0],[0,1,0],[0,1,1],[0,0,1]], [[0,0,0],[0,0,1],[1,0,1],[1,0,0]], [[0,0,0],[1,0,0],[1,1,0],[0,1,0]]];
function face(n, L, ax, i, j, k) {
  const m = x => ((x % L) + L) % L, g = (a, b, c) => n[(m(a) * L + m(b)) * L + m(c)];
  const [a, b, c, d] = FACE[ax].map(o => g(i + o[0], j + o[1], k + o[2]));
  return tri(a, b, c) + tri(a, c, d);
}
// raw (unrounded) charge of every cube; n[(i*L+j)*L+k] = [x,y,z]; periodic: L^3 cubes, open: (L-1)^3
function cubeCharges(n, L, periodic) {
  const R = periodic ? L : L - 1, Q = [];
  for (let i = 0; i < R; i++) for (let j = 0; j < R; j++) for (let k = 0; k < R; k++)
    Q.push((face(n, L, 0, i+1, j, k) - face(n, L, 0, i, j, k) + face(n, L, 1, i, j+1, k) - face(n, L, 1, i, j, k) + face(n, L, 2, i, j, k+1) - face(n, L, 2, i, j, k)) / (4 * Math.PI));
  return Q;
}
// outward flux / 4π through the boundary of an open box
function boundaryFlux(n, L) {
  let s = 0;
  for (let a = 0; a < L - 1; a++) for (let b = 0; b < L - 1; b++)
    s += face(n, L, 0, L-1, a, b) - face(n, L, 0, 0, a, b) + face(n, L, 1, a, L-1, b) - face(n, L, 1, a, 0, b) + face(n, L, 2, a, b, L-1) - face(n, L, 2, a, b, 0);
  return s / (4 * Math.PI);
}
function hedgehog(L, c, sign) {
  const n = [];
  for (let i = 0; i < L; i++) for (let j = 0; j < L; j++) for (let k = 0; k < L; k++) n.push(unit([sign * (i - c[0]), sign * (j - c[1]), sign * (k - c[2])]));
  return n;
}
// Hamilton product; Q8 = {±1, ±i, ±j, ±k} as integer unit quaternions [w,x,y,z]
function qmul(p, q) {
  return [p[0]*q[0]-p[1]*q[1]-p[2]*q[2]-p[3]*q[3], p[0]*q[1]+p[1]*q[0]+p[2]*q[3]-p[3]*q[2], p[0]*q[2]-p[1]*q[3]+p[2]*q[0]+p[3]*q[1], p[0]*q[3]+p[1]*q[2]-p[2]*q[1]+p[3]*q[0]];
}
const qconj = p => [p[0], -p[1], -p[2], -p[3]];
const Q8 = [[1,0,0,0],[-1,0,0,0],[0,1,0,0],[0,-1,0,0],[0,0,1,0],[0,0,-1,0],[0,0,0,1],[0,0,0,-1]];
const Q8N = ['1', '−1', 'i', '−i', 'j', '−j', 'k', '−k'];
const q8Index = q => Q8.findIndex(e => e.every((v, i) => Math.abs(v - q[i]) < 1e-9));
// "what fails" ledger: [key, status F=fails/withdrawn O=open I=input, PDF pages of v5.5]
const ENTRIES = [['e1', 'O', '3'], ['e2', 'F', '3'], ['e3', 'O', '52, 3'], ['e4', 'F', '48'], ['e5', 'F', '347, 56'], ['e6', 'I', '41']];
const filterEntries = f => f === 'all' ? ENTRIES : ENTRIES.filter(e => e[1] === f);
// element id -> i18n key (used by app.js, tools/render-static.js and the tests)
const TMAP = {
  t_title: 'title',
  t_sub: 'sub',
  t_warn: 'warn',
  t_m1: 'm1',
  t_m1d: 'm1d',
  t_idx: 'idx',
  t_sum: 'sum',
  t_m2: 'm2',
  t_m2d: 'm2d',
  t_ang: 'ang',
  t_quat: 'quat',
  t_mat: 'mat',
  t_stM1: 'stM',
  t_stP1: 'stP',
  t_stM2: 'stM',
  t_src: 'src',
  t_m3: 'm3',
  t_m3d: 'm3d',
  t_cen: 'cen',
  t_anti: 'anti',
  t_qin: 'qin',
  t_flx: 'flx',
  t_stM3: 'stM',
  t_stP3: 'stP',
  t_m4: 'm4',
  t_m4d: 'm4d',
  t_ela: 'ela',
  t_elb: 'elb',
  t_conm: 'conm',
  t_rots: 'rots',
  t_stM4: 'stM',
  t_stP4: 'stP',
  t_v1: 'v1',
  t_v2: 'v2',
  t_v3: 'v3',
  t_v4: 'v4',
  t_leg: 'leg',
  t_m5: 'm5',
  t_m5d: 'm5d',
  t_v5: 'v5',
  t_fa: 'fa',
  t_stF: 'stF',
  t_stO: 'stO',
  t_stI: 'stI',
  t_gl: 'gl',
  play: 'play',
  t_g1t: 'g1t',
  t_g1x: 'g1x',
  t_g2t: 'g2t',
  t_g2x: 'g2x',
  t_g3t: 'g3t',
  t_g3x: 'g3x',
  t_g4t: 'g4t',
  t_g4x: 'g4x',
  t_g5t: 'g5t',
  t_g5x: 'g5x',
  t_g6t: 'g6t',
  t_g6x: 'g6x'
};
const api = { TMAP, i18n, lineAngle, e2At, indexAt, belt, isIdentity, tri, cubeCharges, boundaryFlux, hedgehog, quatToMatrix, qmul, qconj, Q8, Q8N, q8Index, ENTRIES, filterEntries };
if (typeof module !== 'undefined' && module.exports) module.exports = api; else root.LDGS = api;
})(typeof self !== 'undefined' ? self : this);
