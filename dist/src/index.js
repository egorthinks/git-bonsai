"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.seasonFromDate = exports.synthMetrics = exports.loadFixture = exports.fetchMetrics = void 0;
exports.generate = generate;
const newYear_1 = require("./newYear");
const seed_1 = require("./seed");
const dna_1 = require("./dna");
const skeleton_1 = require("./skeleton");
const thickness_1 = require("./thickness");
const render_1 = require("./render");
const raster_1 = require("./raster");
const animate_1 = require("./animate");
const palette_1 = require("./palette");
const encode_1 = require("./encode");
var data_1 = require("./data");
Object.defineProperty(exports, "fetchMetrics", { enumerable: true, get: function () { return data_1.fetchMetrics; } });
Object.defineProperty(exports, "loadFixture", { enumerable: true, get: function () { return data_1.loadFixture; } });
Object.defineProperty(exports, "synthMetrics", { enumerable: true, get: function () { return data_1.synthMetrics; } });
var palette_2 = require("./palette");
Object.defineProperty(exports, "seasonFromDate", { enumerable: true, get: function () { return palette_2.seasonFromDate; } });
/**
 * The full deterministic pipeline:
 * metrics -> seed -> dna -> skeleton -> thickness -> raster/shade/foliage -> animate -> encode.
 * Same metrics in, bit-identical bytes out.
 */
function generate(metrics, opts = {}) {
    const scale = opts.scale ?? 3; // 256 native -> 768 display
    const seedKey = metrics.username.toLowerCase();
    const rng = (0, seed_1.makeRng)(seedKey);
    const dna = (0, dna_1.deriveDna)(metrics, rng);
    const skel = (0, skeleton_1.buildSkeleton)(dna, rng);
    (0, thickness_1.applyThickness)(skel, dna);
    const season = !opts.season || opts.season === 'auto' ? (0, palette_1.seasonFromDate)(metrics.fetchedAt) : opts.season;
    const base = (0, palette_1.buildPalette)(dna.palettes, dna.species, season);
    const still = (0, render_1.renderFrame)(dna, skel, { growthT: 1, windPhase: null });
    const theme = (0, newYear_1.resolveNewYear)(dna.species, metrics.fetchedAt, opts.newYear);
    const decorations = theme && (0, newYear_1.planNewYear)(still, seedKey, skel.groundY, theme, metrics.maxStreak);
    const palette = decorations ? (0, newYear_1.holidayPalette)(base, seedKey) : base;
    decorations?.(still, x => x, 0);
    const wind = (0, animate_1.windFrames)(dna, skel, opts.windFrameCount ?? 24, decorations);
    const growth = (0, animate_1.growthFrames)(dna, skel, opts.growthFrameCount ?? 44, decorations);
    // adaptive box: crop the fixed stage to the tree's real extent so a small
    // bonsai ships in a small image instead of swimming in empty air. One box
    // for all outputs, measured across every frame (wind sway, falling petals),
    // so nothing ever pokes outside and all four files share the same framing.
    const box = (0, raster_1.fitBox)([still, ...wind.frames, ...growth.frames]);
    const crop = (f) => (0, raster_1.cropFrame)(f, box);
    return {
        svg: (0, encode_1.frameToSvg)(crop(still), palette, scale),
        png: (0, encode_1.frameToPng)(crop(still), palette, scale),
        gif: (0, encode_1.framesToGif)({ frames: wind.frames.map(crop), delays: wind.delays }, palette),
        growthGif: (0, encode_1.framesToGif)({ frames: growth.frames.map(crop), delays: growth.delays }, palette),
        dna,
    };
}
