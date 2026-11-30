const fs = require('fs');
const path = require('path');
const { execSync } = require('child_process');

const ROOT = path.join(__dirname, '..');
const T = (...p) => path.join(ROOT, 'theme', ...p);
const B = (...p) => path.join(__dirname, ...p);
const ORDER = ['hero', 'two-column-text', 'image-text', 'case-study-selector', 'recent-news', 'events', 'vmps-overview', 'customer-stories', 'form-section', 'team', 'partner-feature', 'consultation-promo'];
const fail = (m) => { console.error('FAIL: ' + m); process.exit(1); };

let css = fs.readFileSync(T('css/main.css'), 'utf8');
const nl = css.includes('\r\n') ? '\r\n' : '\n';
const START = '{# Page modules start #}';
const END = '{# Page modules end #}';
if (css.includes(START)) css = css.slice(0, css.indexOf(START)) + css.slice(css.indexOf(END) + END.length + nl.length);
const blocks = [];
for (const name of ORDER) {
  const f = B('css', `${name}.css`);
  if (!fs.existsSync(f)) { console.log(`no css: ${name}`); continue; }
  const c = fs.readFileSync(f, 'utf8').replace(/\r\n/g, '\n').trim().split('\n').join(nl);
  if ((c.match(/{/g) || []).length !== (c.match(/}/g) || []).length) fail(`braces in ${name}.css`);
  blocks.push(c);
}
const anchor = '{# Buttons #}';
if (css.split(anchor).length !== 2) fail('anchor {# Buttons #}');
css = css.replace(anchor, () => START + nl + blocks.join(nl + nl) + nl + END + nl + nl + anchor);
fs.writeFileSync(T('css/main.css'), css);

const JS_BASE = B('main.base.js');
if (!fs.existsSync(JS_BASE)) fs.copyFileSync(T('js/main.js'), JS_BASE);
let js = fs.readFileSync(JS_BASE, 'utf8');
const jsParts = [];
for (const name of ORDER) {
  const f = B('js', `${name}.js`);
  if (fs.existsSync(f)) jsParts.push(fs.readFileSync(f, 'utf8').replace(/\r\n/g, '\n').trim().split('\n').join(nl));
}
if (jsParts.length) js = js.trimEnd() + nl + nl + jsParts.join(nl + nl) + nl;
fs.writeFileSync(T('js/main.js'), js);
execSync(`node --check "${T('js/main.js')}"`);

const secs = fs.readdirSync(B('sections')).filter((f) => f.endsWith('.html')).sort();
const tpl = ['<!--', '  templateType: page', '  isAvailableForNewContent: true', '  label: Flexible page', '-->', '{% extends "./layouts/base.html" %}', '', '{% block body %}', '  {% dnd_area "main_content" label="Main content" %}',
  ...secs.map((f) => fs.readFileSync(B('sections', f), 'utf8').replace(/\r\n/g, '\n').replace(/\s+$/, '')),
  '  {% end_dnd_area %}', '{% endblock body %}', ''].join(nl);
fs.writeFileSync(T('templates/flexible-page.html'), tpl);

for (const name of ORDER) {
  const d = T('modules', `${name}.module`);
  if (!fs.existsSync(d)) { console.log(`no module: ${name}`); continue; }
  for (const j of ['fields.json', 'meta.json']) JSON.parse(fs.readFileSync(path.join(d, j), 'utf8'));
  for (const e of ['module.css', 'module.js']) if (fs.existsSync(path.join(d, e)) && fs.readFileSync(path.join(d, e), 'utf8').trim()) fail(`${name}/${e} is not empty`);
}
const all = fs.readFileSync(T('css/main.css'), 'utf8');
if ((all.match(/{/g) || []).length !== (all.match(/}/g) || []).length) fail('main.css braces');
console.log(`css sections: ${blocks.length}, js parts: ${jsParts.length}, page sections: ${secs.length} (${secs.join(', ')})`);
