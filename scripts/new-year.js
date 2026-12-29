#!/usr/bin/env node
// Offline visual review: npm run build && node scripts/new-year.js
const fs = require('node:fs');
const path = require('node:path');
const { generate, loadFixture, synthMetrics } = require('../dist/src');
const { themes, resolveNewYear } = require('../dist/src/newYear');
const fixtures = path.join(__dirname, '../fixtures');
const dir = path.join(__dirname, '../out/new-year');
fs.mkdirSync(dir, { recursive: true });

const trees = fs.readdirSync(fixtures).filter(f => f.endsWith('.json')).map(f => f.slice(0, -5));
// The fixture set has no juniper, so include a synthetic Shell profile.
trees.push('juniper-demo');
const automatic = {};
const names = {
  plain: 'Оригинал', classic: 'Классика', frost: 'Иней', lantern: 'Фонарики',
  crimson: 'Красное золото', vintage: 'Винтаж',
};
const versions = ['plain', ...themes];
for (const tree of trees) {
  const metrics = tree === 'juniper-demo' ? synthMetrics(tree) : loadFixture(path.join(fixtures, tree + '.json'));
  if (tree === 'juniper-demo') metrics.topLanguages[0].name = 'Shell';
  for (const version of versions) {
    const newYear = version === 'plain' ? 'off' : version;
    const out = generate(metrics, { newYear, season: 'winter', scale: 1, growthFrameCount: 2 });
    automatic[tree] = resolveNewYear(out.dna.species, '2027-01-01');
    for (const ext of ['png', 'gif']) fs.writeFileSync(path.join(dir, tree + '-' + version + '.' + ext), out[ext]);
  }
  console.log(tree);
}

fs.writeFileSync(path.join(dir, 'index.html'), `<!doctype html>
<html lang="ru"><meta charset="utf-8"><meta name="viewport" content="width=device-width, initial-scale=1">
<title>Новогодний бонсай</title>
<style>
*{box-sizing:border-box}
body{background:#101820;color:#fff4d8;font:16px system-ui;margin:0 auto;padding:5vw 3vw;max-width:1800px}
body.light{background:#f4efe5;color:#30251e}
h1{font:normal clamp(32px,4vw,60px) Georgia,serif;margin:0 0 24px}
header,label{display:flex;align-items:center;gap:12px}
header{flex-wrap:wrap;gap:24px;padding-bottom:24px;border-bottom:1px solid #87878766}
label,select,input{cursor:pointer}
input{accent-color:#d49130;width:18px;height:18px}
select{font:inherit;border:1px solid #99856c;border-radius:6px;padding:8px 14px;color:inherit;background:inherit}
option{background:#fff;color:#30251e}
main{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:36px 12px;margin-top:40px}
@media(max-width:780px){main{grid-template-columns:repeat(2,minmax(0,1fr))}}
figure.auto figcaption{font-weight:bold;text-decoration:underline #d49130 2px;text-underline-offset:6px}
figure.auto figcaption:before{content:'Авто · '}
figure{margin:0;text-align:center;display:grid;grid-template-rows:1fr auto;justify-items:center;align-items:end}
img{image-rendering:pixelated;max-width:100%;height:auto}
figcaption{margin-top:24px;font-size:18px}
a{display:block;color:inherit}
</style>
<h1>Новогодний бонсай</h1>
<header>
<label>Дерево <select id="tree">${trees.map(t => '<option>' + t + '</option>').join('')}</select></label>
<label><input id="wind" type="checkbox"> Ветер и огоньки</label>
<label><input id="paper" type="checkbox"> Светлый фон</label>
</header>
<main>${versions.map(v => '<figure><a download><img data-theme="' + v + '" alt="' + names[v] + '"></a><figcaption>' + names[v] + '</figcaption></figure>').join('')}</main>
<script>
const automatic = ${JSON.stringify(automatic)};
const tree = document.querySelector('#tree'), wind = document.querySelector('#wind');
tree.value = 'veteran';
wind.checked = !matchMedia('(prefers-reduced-motion: reduce)').matches;
function render() {
  for (const img of document.images) {
    img.closest('figure').classList.toggle('auto', img.dataset.theme === automatic[tree.value]);
    img.onload = () => { img.width = img.naturalWidth * 2; };
    img.parentNode.href = img.src = tree.value + '-' + img.dataset.theme + (wind.checked ? '.gif' : '.png');
  }
}
tree.onchange = wind.onchange = render;
document.querySelector('#paper').onchange = e => document.body.classList.toggle('light', e.target.checked);
render();
</script></html>`);
console.log(path.join(dir, 'index.html'));
