/*
SPDX-FileCopyrightText: 2026 Pedro Sordo Martínez <amurlaniakea@gmail.com>
SPDX-License-Identifier: AGPL-3.0-or-later
*/
// Fills the static Spanish text of index.html from js/core.js, so crawlers and no-JS readers see real content.
// Usage: node tools/render-static.js
const fs = require('node:fs'), { TMAP, i18n } = require('../js/core.js');
const esc = s => s.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
let h = fs.readFileSync(__dirname + '/../index.html', 'utf8');
for (const [id, key] of Object.entries(TMAP)) {
  const re = new RegExp('(<[a-z0-9]+[^>]*\\bid="' + id + '"[^>]*>)[^<]*(</)');
  if (!re.test(h)) throw new Error('id no encontrado en index.html: ' + id);
  h = h.replace(re, (_, a, b) => a + esc(i18n.es[key]) + b);
}
fs.writeFileSync(__dirname + '/../index.html', h);
console.log('index.html actualizado (' + Object.keys(TMAP).length + ' textos)');
