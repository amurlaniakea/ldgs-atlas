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
  m4:'4 · Grupo Q8: los defectos de línea no conmutan', m4d:'Los defectos de línea de un nemático biaxial se clasifican por Q8. Las rotaciones de π conmutan, pero sus cuaterniones no: ij = k y ji = −k.', ela:'Elemento a', elb:'Elemento b', conm:'Conmutador', rots:'Misma rotación' },
 en: { title:'LDGS Atlas', sub:'Teaching atlas: the mathematics behind the LdGS programme (Duda)', warn:'Independent, original educational material. LdGS is an open proposal, drafted with AI assistance and not externally peer-reviewed; it is not established physics. Not endorsed by the author.',
  m1:'1 · Spin ½: four defects of index ½', m1d:'Line field (minor axis) around a hedgehog, in stereographic coordinates. Hairy-ball theorem: the indices add up to 2.', idx:'Indices (north, south, +x, −x)', sum:'Sum',
  m2:'2 · Belt trick: 2π is not enough, 4π is needed', m2d:'The rotation matrix returns at 2π, but the quaternion flips sign; it only returns at 4π.', ang:'Angle', quat:'Quaternion', mat:'Matrix = identity', yes:'yes', no:'no',
  stM:'Standard mathematics', stP:'LdGS identification: proposal (conditional)', src:'Sources and acknowledgements',
  m3:'3 · Hedgehog and Gauss law on a lattice', m3d:'Director on a cubic lattice: each cube carries an integer charge (Berg–Lüscher solid angle). The charge inside the box equals the flux through its boundary.', cen:'Centre x position', anti:'anti-hedgehog (charge −1)', qin:'Charge inside', flx:'Boundary flux / 4π',
  m4:'4 · The Q8 group: line defects do not commute', m4d:'Line defects of a biaxial nematic are classified by Q8. The π rotations commute, but their quaternions do not: ij = k and ji = −k.', ela:'Element a', elb:'Element b', conm:'Commutator', rots:'Same rotation' },
 fr: { title:'LDGS Atlas', sub:'Atlas pédagogique : les mathématiques du programme LdGS (Duda)', warn:'Matériel éducatif indépendant et original. LdGS est une proposition ouverte, rédigée avec l’aide d’IA et sans relecture externe ; ce n’est pas de la physique établie. Non approuvé par l’auteur.',
  m1:'1 · Spin ½ : quatre défauts d’indice ½', m1d:'Champ de lignes (axe mineur) autour d’un hérisson, en coordonnée stéréographique. Théorème de la boule chevelue : les indices totalisent 2.', idx:'Indices (nord, sud, +x, −x)', sum:'Somme',
  m2:'2 · Astuce de la ceinture : 2π ne suffit pas, il faut 4π', m2d:'La matrice revient à 2π, mais le quaternion change de signe ; il ne revient qu’à 4π.', ang:'Angle', quat:'Quaternion', mat:'Matrice = identité', yes:'oui', no:'non',
  stM:'Mathématiques standard', stP:'Identification LdGS : proposition (conditionnelle)', src:'Sources et remerciements',
  m3:'3 · Hérisson et loi de Gauss sur un réseau', m3d:'Directeur sur un réseau cubique : chaque cube porte une charge entière (angle solide de Berg–Lüscher). La charge dans la boîte égale le flux à travers son bord.', cen:'Position x du centre', anti:'anti-hérisson (charge −1)', qin:'Charge à l’intérieur', flx:'Flux au bord / 4π',
  m4:'4 · Le groupe Q8 : les défauts de ligne ne commutent pas', m4d:'Les défauts de ligne d’un nématique biaxial sont classés par Q8. Les rotations de π commutent, mais pas leurs quaternions : ij = k et ji = −k.', ela:'Élément a', elb:'Élément b', conm:'Commutateur', rots:'Même rotation' }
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
const api = { i18n, lineAngle, e2At, indexAt, belt, isIdentity, tri, cubeCharges, boundaryFlux, hedgehog, quatToMatrix, qmul, qconj, Q8, Q8N, q8Index };
if (typeof module !== 'undefined' && module.exports) module.exports = api; else root.LDGS = api;
})(typeof self !== 'undefined' ? self : this);
