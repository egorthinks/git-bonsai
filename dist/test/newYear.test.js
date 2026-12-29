"use strict";
var __createBinding = (this && this.__createBinding) || (Object.create ? (function(o, m, k, k2) {
    if (k2 === undefined) k2 = k;
    var desc = Object.getOwnPropertyDescriptor(m, k);
    if (!desc || ("get" in desc ? !m.__esModule : desc.writable || desc.configurable)) {
      desc = { enumerable: true, get: function() { return m[k]; } };
    }
    Object.defineProperty(o, k2, desc);
}) : (function(o, m, k, k2) {
    if (k2 === undefined) k2 = k;
    o[k2] = m[k];
}));
var __setModuleDefault = (this && this.__setModuleDefault) || (Object.create ? (function(o, v) {
    Object.defineProperty(o, "default", { enumerable: true, value: v });
}) : function(o, v) {
    o["default"] = v;
});
var __importStar = (this && this.__importStar) || (function () {
    var ownKeys = function(o) {
        ownKeys = Object.getOwnPropertyNames || function (o) {
            var ar = [];
            for (var k in o) if (Object.prototype.hasOwnProperty.call(o, k)) ar[ar.length] = k;
            return ar;
        };
        return ownKeys(o);
    };
    return function (mod) {
        if (mod && mod.__esModule) return mod;
        var result = {};
        if (mod != null) for (var k = ownKeys(mod), i = 0; i < k.length; i++) if (k[i] !== "default") __createBinding(result, mod, k[i]);
        __setModuleDefault(result, mod);
        return result;
    };
})();
Object.defineProperty(exports, "__esModule", { value: true });
const node_test_1 = require("node:test");
const assert = __importStar(require("node:assert/strict"));
const path = __importStar(require("node:path"));
const index_1 = require("../src/index");
const newYear_1 = require("../src/newYear");
const raster_1 = require("../src/raster");
(0, node_test_1.test)('holiday rendering is deterministic and uses a larger GIF palette only when needed', () => {
    const metrics = (0, index_1.loadFixture)(path.join(__dirname, '../../fixtures/veteran.json'));
    const opts = { windFrameCount: 3, growthFrameCount: 3, scale: 1 };
    const plain = (0, index_1.generate)(metrics, opts);
    assert.equal(plain.gif[10] & 7, 4);
    const pictures = new Set();
    for (const newYear of newYear_1.themes) {
        const a = (0, index_1.generate)(metrics, { ...opts, newYear });
        const b = (0, index_1.generate)(metrics, { ...opts, newYear });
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
    assert.equal(pictures.size, newYear_1.themes.length);
});
(0, node_test_1.test)('ornaments stay with isolated foliage, follow sway and leave the pot clear', () => {
    function pads() {
        const f = new raster_1.Frame(160, 100);
        for (let x = 0; x < f.w; x++) {
            f.set(x, 90, 10, raster_1.CLS_POT);
            if ((x >= 10 && x <= 54) || (x >= 100 && x <= 145)) {
                for (let y = 30; y < 85; y++)
                    f.set(x, y, 18, raster_1.CLS_CANOPY);
            }
        }
        return f;
    }
    for (const theme of newYear_1.themes) {
        const still = pads(), moved = pads();
        const draw = (0, newYear_1.planNewYear)(still, 'test', 90, theme);
        draw(still, x => x, 0);
        draw(moved, x => x + 2, 0);
        assert.ok(still.cls.includes(raster_1.CLS_DECOR));
        still.cls.forEach((cls, i) => {
            if (cls !== raster_1.CLS_DECOR)
                return;
            const x = i % still.w;
            assert.ok(x < 65 || x > 90);
            assert.ok(i < 88 * still.w);
            assert.equal(moved.color[i + 2], still.color[i]);
        });
    }
});
(0, node_test_1.test)('the 2026/27 event selects one theme per species and expires permanently', () => {
    const expected = {
        pine: 'classic', maple: 'crimson', cherry: 'lantern', juniper: 'frost', elm: 'vintage',
    };
    for (const species of Object.keys(expected)) {
        assert.equal((0, newYear_1.resolveNewYear)(species, '2026-12-28'), undefined);
        assert.equal((0, newYear_1.resolveNewYear)(species, '2026-12-29'), expected[species]);
        assert.equal((0, newYear_1.resolveNewYear)(species, '2027-01-01', 'auto'), expected[species]);
        assert.equal((0, newYear_1.resolveNewYear)(species, '2027-02-06'), expected[species]);
        assert.equal((0, newYear_1.resolveNewYear)(species, '2027-02-07'), undefined);
        assert.equal((0, newYear_1.resolveNewYear)(species, '2027-12-31'), undefined);
    }
});
(0, node_test_1.test)('default generation matches the chosen theme during the event and undecorated output afterwards', () => {
    const fixture = (0, index_1.loadFixture)(path.join(__dirname, '../../fixtures/veteran.json'));
    const opts = { windFrameCount: 3, growthFrameCount: 3, scale: 1 };
    const lastDay = { ...fixture, fetchedAt: '2027-02-06' };
    const nextDay = { ...fixture, fetchedAt: '2027-02-07' };
    const festive = (0, index_1.generate)(lastDay, opts);
    assert.deepEqual(festive, (0, index_1.generate)(lastDay, { ...opts, newYear: 'lantern' }));
    assert.notDeepEqual(festive.png, (0, index_1.generate)(lastDay, { ...opts, newYear: 'off' }).png);
    assert.deepEqual((0, index_1.generate)(nextDay, opts), (0, index_1.generate)(nextDay, { ...opts, newYear: 'off' }));
});
