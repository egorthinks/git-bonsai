#!/usr/bin/env node
// README winter vignette. Only the backdrop is specific to the banner.
const fs = require('node:fs');
const path = require('node:path');
const { tree, SIZE } = require('./pnglib');
const { loadFixture } = require('../dist/src/data');
const { holidayPalette, planNewYear, resolveNewYear } = require('../dist/src/newYear');
const { windFrames } = require('../dist/src/animate');
const { fitBox } = require('../dist/src/raster');
const { encodeGif } = require('../dist/src/gif');
const { makeRng } = require('../dist/src/seed');

const W = 536, H = 224, floor = H - 19, count = 24;
const rng = makeRng('new-year-2027');
const palette = new Uint8Array(256 * 3);
const sky = [
  0, 0x0b132b, 0x101c38, 0x142444, 0x192d50, 0x20385d, 0x28446a, 0x34537b,
  0x46628a, 0x566e93, 0x738aab, 0xabbfd6, 0xd7e7ee, 0xffefbf, 0x253a5e, 0x192d4a,
];
sky.forEach((v, i) => palette.set([v >> 16, v >> 8, v], i * 3));

function bonsai(name, center, slot) {
  const metrics = loadFixture(path.join(__dirname, '../fixtures', name + '.json'));
  // Show the infrastructure language family too, absent from the sample profiles.
  if (name === 'iron-root') metrics.topLanguages[0].name = 'Shell';
  const { frame, pal, dna, skel } = tree(metrics, 'winter');
  const theme = resolveNewYear(dna.species, '2027-01-01');
  const decor = planNewYear(frame, dna.seedKey, skel.groundY, theme, metrics.maxStreak);
  const { frames } = windFrames(dna, skel, count, decor);
  const box = fitBox(frames, 0);
  const offset = slot * 64;
  palette.set(holidayPalette(pal, dna.seedKey), offset * 3);
  const x = center - Math.floor(box.w / 2) - box.x;
  const y = floor - box.y - box.h;
  if (x + box.x < 0 || x + box.x + box.w > W || y + box.y < 0) throw Error(name + ' outside banner');
  return { frames, offset, x, y };
}

const trees = [bonsai('monolith-mike', 93, 1), bonsai('veteran', 268, 2), bonsai('iron-root', 441, 3)];
const backdrop = new Uint8Array(W * H);
for (let x = 0; x < W; x++) {
  const far = 147 + 15 * Math.sin(x / 32) + 6 * Math.sin(x / 12) + rng() * 2;
  const near = 175 + 9 * Math.sin(x / 24) + rng() * 4;
  for (let y = 0; y < H; y++) {
    let c = 1 + Math.floor(y / 23);
    if (y >= far) c = 14;
    if (y >= near) c = 15;
    if (y >= floor - 6) c = y < floor - 4 ? 12 : y < floor + 3 ? 11 : y < floor + 5 ? 9 : 14;
    if (y >= floor + 9) c = 2;
    const dx = x - 357, dy = y - 33;
    if (dx * dx + dy * dy < 169 && (dx - 5) ** 2 + (dy + 4) ** 2 > 134) c = 13;
    backdrop[y * W + x] = c;
  }
}
for (const { x } of trees) {
  for (let dy = -2; dy <= 2; dy++) {
    const radius = Math.round(69 - dy * dy * 10);
    const mid = (floor + dy) * W + x + SIZE / 2;
    backdrop.fill(9, mid - radius, mid + radius);
  }
}

for (let i = 0; i < 95; i++) {
  const pos = Math.floor(rng() * W * 122);
  if (backdrop[pos] !== 13) backdrop[pos] = rng() > 0.8 ? 12 : 9;
}

// Each row repeats after one loop of vertical travel, keeping the snowfall seamless.
const snow = Array.from({ length: 20 }, () => ({
  x: Math.floor(rng() * W), y: Math.floor(rng() * count), bright: rng() > 0.75,
}));
const frames = Array.from({ length: count }, (_, f) => {
  const pixels = backdrop.slice();
  for (const flake of snow) {
    for (let y = (flake.y + f) % count; y < floor - 6; y += count) {
      const x = flake.x + Math.round(3 * Math.sin(y / 11 + flake.x));
      if (x >= 0 && x < W) pixels[y * W + x] = flake.bright ? 12 : 9;
    }
  }
  for (const { frames, x, y, offset } of trees) {
    const colors = frames[f].color;
    for (let i = 0; i < colors.length; i++) {
      if (colors[i]) pixels[(y + Math.floor(i / SIZE)) * W + x + i % SIZE] = offset + colors[i];
    }
  }
  return pixels;
});
const gif = encodeGif(frames, W, H, palette, { delays: [10], transparentIndex: 0 });
fs.writeFileSync(path.join(__dirname, '../assets/new-year.gif'), gif);
