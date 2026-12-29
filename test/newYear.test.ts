import { test } from 'node:test';
import * as assert from 'node:assert/strict';
import * as path from 'node:path';
import { generate, loadFixture } from '../src/index';
import { planNewYear, resolveNewYear, themes } from '../src/newYear';
import { Frame, CLS_CANOPY, CLS_DECOR, CLS_POT } from '../src/raster';

test('holiday rendering is deterministic and uses a larger GIF palette only when needed', () => {
  const metrics = loadFixture(path.join(__dirname, '../../fixtures/veteran.json'));
  const opts = { windFrameCount: 3, growthFrameCount: 3, scale: 1 };
  const plain = generate(metrics, opts);
  assert.equal(plain.gif[10] & 7, 4);
  const pictures = new Set<string>();
  for (const newYear of themes) {
    const a = generate(metrics, { ...opts, newYear });
    const b = generate(metrics, { ...opts, newYear });
    assert.deepEqual(a, b);
    assert.deepEqual(a.dna, plain.dna);
    assert.notDeepEqual(a.png, plain.png);
    pictures.add(a.svg);
    for (const gif of [a.gif, a.growthGif]) {
      assert.equal(gif[10] & 7, 5);
      assert.equal(gif.readUInt16LE(6), a.png.readUInt32BE(16));
      assert.equal(gif.readUInt16LE(8), a.png.readUInt32BE(20));
    }
  }
  assert.equal(pictures.size, themes.length);
});

test('ornaments stay with isolated foliage, follow sway and leave the pot clear', () => {
  function pads() {
    const f = new Frame(160, 100);
    for (let x = 0; x < f.w; x++) {
      f.set(x, 90, 10, CLS_POT);
      if ((x >= 10 && x <= 54) || (x >= 100 && x <= 145)) {
        for (let y = 30; y < 85; y++) f.set(x, y, 18, CLS_CANOPY);
      }
    }
    return f;
  }
  for (const theme of themes) {
    const still = pads(), moved = pads();
    const draw = planNewYear(still, 'test', 90, theme);
    draw(still, x => x, 0);
    draw(moved, x => x + 2, 0);
    assert.ok(still.cls.includes(CLS_DECOR));
    still.cls.forEach((cls, i) => {
      if (cls !== CLS_DECOR) return;
      const x = i % still.w;
      assert.ok(x < 65 || x > 90);
      assert.ok(i < 88 * still.w);
      assert.equal(moved.color[i + 2], still.color[i]);
    });
  }
});

test('the 2026/27 event selects one theme per species and expires permanently', () => {
  const expected = {
    pine: 'classic', maple: 'crimson', cherry: 'lantern', juniper: 'frost', elm: 'vintage',
  } as const;
  for (const species of Object.keys(expected) as (keyof typeof expected)[]) {
    assert.equal(resolveNewYear(species, '2026-12-28'), undefined);
    assert.equal(resolveNewYear(species, '2026-12-29'), expected[species]);
    assert.equal(resolveNewYear(species, '2027-01-01', 'auto'), expected[species]);
    assert.equal(resolveNewYear(species, '2027-02-06'), expected[species]);
    assert.equal(resolveNewYear(species, '2027-02-07'), undefined);
    assert.equal(resolveNewYear(species, '2027-12-31'), undefined);
  }
});

test('default generation matches the chosen theme during the event and undecorated output afterwards', () => {
  const fixture = loadFixture(path.join(__dirname, '../../fixtures/veteran.json'));
  const opts = { windFrameCount: 3, growthFrameCount: 3, scale: 1 };
  const lastDay = { ...fixture, fetchedAt: '2027-02-06' };
  const nextDay = { ...fixture, fetchedAt: '2027-02-07' };
  const festive = generate(lastDay, opts);
  assert.deepEqual(festive, generate(lastDay, { ...opts, newYear: 'lantern' }));
  assert.notDeepEqual(festive.png, generate(lastDay, { ...opts, newYear: 'off' }).png);
  assert.deepEqual(generate(nextDay, opts), generate(nextDay, { ...opts, newYear: 'off' }));
});
