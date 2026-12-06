/*
SPDX-FileCopyrightText: 2026 Pedro Sordo Martínez <amurlaniakea@gmail.com>
SPDX-License-Identifier: AGPL-3.0-or-later
*/
(function () {
'use strict';
const { i18n, lineAngle, indexAt, belt, isIdentity, cubeCharges, boundaryFlux, hedgehog, quatToMatrix, qmul, qconj, Q8, Q8N, q8Index, filterEntries } = LDGS, $ = id => document.getElementById(id);
const sel = $('langSelect');
function setLang(l) {
  const d = i18n[l]; document.documentElement.lang = l;
  const map = { t_title:'title', t_sub:'sub', t_warn:'warn', t_m1:'m1', t_m1d:'m1d', t_idx:'idx', t_sum:'sum', t_m2:'m2', t_m2d:'m2d', t_ang:'ang', t_quat:'quat', t_mat:'mat', t_stM1:'stM', t_stP1:'stP', t_stM2:'stM', t_src:'src', t_m3:'m3', t_m3d:'m3d', t_cen:'cen', t_anti:'anti', t_qin:'qin', t_flx:'flx', t_stM3:'stM', t_stP3:'stP', t_m4:'m4', t_m4d:'m4d', t_ela:'ela', t_elb:'elb', t_conm:'conm', t_rots:'rots', t_stM4:'stM', t_stP4:'stP', t_v1:'v1', t_v2:'v2', t_v3:'v3', t_v4:'v4', t_leg:'leg', t_m5:'m5', t_m5d:'m5d', t_v5:'v5', t_fa:'fa', t_stF:'stF', t_stO:'stO', t_stI:'stI' };
  for (const id in map) $(id).textContent = d[map[id]];
  draw2(); draw3(); draw4(); draw5();
}
function draw1() {
  const c = $('c1'), g = c.getContext('2d'), W = c.width, H = c.height, s = 80; g.clearRect(0, 0, W, H);
  g.strokeStyle = '#22c55e'; g.lineWidth = 1.5;
  for (let X = -3; X <= 3.001; X += 0.25) for (let Y = -2; Y <= 2.001; Y += 0.25) {
    const a = lineAngle([X, Y]), px = W / 2 + X * s, py = H / 2 - Y * s, dx = 7 * Math.cos(a), dy = -7 * Math.sin(a);
    g.beginPath(); g.moveTo(px - dx, py - dy); g.lineTo(px + dx, py + dy); g.stroke();
  }
  g.fillStyle = '#ef4444'; for (const X of [-1, 0, 1]) { g.beginPath(); g.arc(W / 2 + X * s, H / 2, 5, 0, 7); g.fill(); }
  const ix = [[0, 0, 1], [0, 0, -1], [1, 0, 0], [-1, 0, 0]].map(p => indexAt(p));
  $('o_idx').textContent = ix.map(v => v.toFixed(3)).join(', '); $('o_sum').textContent = ix.reduce((a, b) => a + b).toFixed(3);
}
function draw2() {
  const deg = +$('ang').value, t = deg * Math.PI / 180, { q, R } = belt(t), c = $('c2'), g = c.getContext('2d'), W = c.width, H = c.height;
  g.clearRect(0, 0, W, H); g.strokeStyle = '#334155'; g.beginPath(); g.moveTo(0, H / 2); g.lineTo(W, H / 2); g.stroke();
  g.strokeStyle = '#22c55e'; g.beginPath();
  for (let d = 0; d <= 720; d += 4) { const x = d / 720 * W, y = H / 2 - Math.cos(d * Math.PI / 360) * (H / 2 - 12); d ? g.lineTo(x, y) : g.moveTo(x, y); }
  g.stroke(); g.fillStyle = '#ef4444'; g.beginPath(); g.arc(deg / 720 * W, H / 2 - q[0] * (H / 2 - 12), 6, 0, 7); g.fill();
  const l = i18n[sel.value]; $('o_ang').textContent = deg; $('o_q').textContent = q.map(v => v.toFixed(3)).join(', ');
  $('o_mat').textContent = isIdentity(R, 1e-6) ? l.yes : l.no;
}
function draw3() {
  const L = 9, S = 44, O = 24, K = 4, sg = $('anti').checked ? -1 : 1, c = [+$('cx').value + 0.37, 4.13, 4.13];
  const n = hedgehog(L, c, sg), Q = cubeCharges(n, L, false), g = $('c3').getContext('2d'); g.clearRect(0, 0, 400, 400);
  for (let i = 0; i < L - 1; i++) for (let j = 0; j < L - 1; j++) {
    const q = Math.round(Q[(i * (L - 1) + j) * (L - 1) + K]);
    if (q) { g.fillStyle = q > 0 ? 'rgba(239,68,68,.5)' : 'rgba(59,130,246,.5)'; g.fillRect(O + i * S, O + (L - 2 - j) * S, S, S); }
  }
  g.strokeStyle = '#22c55e'; g.lineWidth = 1.5;
  for (let i = 0; i < L; i++) for (let j = 0; j < L; j++) {
    const v = n[(i * L + j) * L + K], px = O + i * S, py = O + (L - 1 - j) * S - 0;
    g.beginPath(); g.moveTo(px, py); g.lineTo(px + 15 * v[0], py - 15 * v[1]); g.stroke();
  }
  $('o_qin').textContent = Q.reduce((a, b) => a + b, 0).toFixed(3); $('o_flx').textContent = boundaryFlux(n, L).toFixed(3);
}
$('cx').addEventListener('input', draw3); $('anti').addEventListener('change', draw3);
function frame(g, ox, oy, R, color, w, lab) {
  g.lineWidth = w;
  for (let c = 0; c < 3; c++) {
    const v = [R[0][c], R[1][c], R[2][c]]; g.strokeStyle = color || ['#ef4444', '#22c55e', '#3b82f6'][c];
    const tx = ox + 60 * (v[0] - 0.45 * v[2]), ty = oy - 60 * (v[1] - 0.45 * v[2]);
    g.beginPath(); g.moveTo(ox, oy); g.lineTo(tx, ty); g.stroke();
    if (lab) { g.fillStyle = g.strokeStyle; g.font = '12px monospace'; g.fillText('xyz'[c], tx + 4, ty - 4); }
  }
}
function draw4() {
  const A = Q8[+$('qa').value], B = Q8[+$('qb').value], ab = qmul(A, B), ba = qmul(B, A);
  const cm = q8Index(qmul(ab, qconj(ba))), g = $('c4').getContext('2d'), I = [[1, 0, 0], [0, 1, 0], [0, 0, 1]];
  g.clearRect(0, 0, 520, 200);
  for (const [ox, q] of [[130, ab], [390, ba]]) { frame(g, ox, 110, I, '#475569', 1); frame(g, ox, 110, quatToMatrix(q), null, 3, true); }
  g.fillStyle = '#94a3b8'; g.font = '13px monospace'; g.fillText('a·b', 120, 22); g.fillText('b·a', 380, 22);
  const l = i18n[sel.value], same = quatToMatrix(ab).every((r, i) => r.every((v, j) => Math.abs(v - quatToMatrix(ba)[i][j]) < 1e-9));
  $('o_ab').textContent = Q8N[q8Index(ab)]; $('o_ba').textContent = Q8N[q8Index(ba)]; $('o_conm').textContent = Q8N[cm]; $('o_rots').textContent = same ? l.yes : l.no;
}
for (const id of ['qa', 'qb']) Q8N.forEach((n, i) => { const o = document.createElement('option'); o.value = i; o.textContent = n; $(id).appendChild(o); });
$('qa').value = 2; $('qb').value = 4; $('qa').addEventListener('change', draw4); $('qb').addEventListener('change', draw4);
let filt = 'all';
function draw5() {
  const l = i18n[sel.value], lab = { F: l.stF, O: l.stO, I: l.stI };
  $('ledger').innerHTML = filterEntries(filt).map(e => '<div class="ent s' + e[1] + '"><b>' + l[e[0] + 't'] + '</b> · ' + lab[e[1]] + ' · <small>' + l.pgl + ' ' + e[2] + '</small><br>' + l[e[0] + 'x'] + '</div>').join('');
}
for (const id of ['t_fa', 't_stF', 't_stO', 't_stI']) $(id).addEventListener('click', ev => {
  filt = $(id).dataset ? $(id).dataset.f : 'all'; for (const o of ['t_fa', 't_stF', 't_stO', 't_stI']) $(o).classList && $(o).classList.toggle('on', o === id); draw5();
});
sel.addEventListener('change', () => setLang(sel.value)); $('ang').addEventListener('input', draw2);
draw1(); setLang('es');
})();
