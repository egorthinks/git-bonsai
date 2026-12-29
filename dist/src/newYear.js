"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.modes = exports.themes = void 0;
exports.resolveNewYear = resolveNewYear;
exports.holidayPalette = holidayPalette;
exports.planNewYear = planNewYear;
const raster_1 = require("./raster");
const palette_1 = require("./palette");
const seed_1 = require("./seed");
exports.themes = ['classic', 'frost', 'lantern', 'crimson', 'vintage'];
exports.modes = ['auto', 'off', ...exports.themes];
const speciesThemes = {
    pine: 'classic', cherry: 'lantern', juniper: 'frost', maple: 'crimson', elm: 'vintage',
};
/** One campaign, through Lunar New Year's Day inclusive. Use the UTC day
 * captured by fetchMetrics, so replaying a fixture never reads the clock. */
function resolveNewYear(species, fetchedAt, mode = 'auto') {
    if (mode === 'off')
        return undefined;
    if (mode !== 'auto')
        return mode;
    const day = fetchedAt.slice(0, 10);
    return day >= '2026-12-29' && day < '2027-02-07' ? speciesThemes[species] : undefined;
}
// Shared sprite ink, metal, glass and highlights. Leave the original 32 slots intact.
const paints = {
    k: 0x321727, b: 0x803520, o: 0xdf7918, g: 0xffc337, y: 0xffee8c, w: 0xfffbea,
    d: 0x760e2b, r: 0xd51936, h: 0xff5151, p: 0xffb49c,
    n: 0x173365, a: 0x2868bf, c: 0x5edaff, i: 0xc4faff, s: 0x829ad9,
    l: 0x83ffcc, t: 0x268e86, e: 0x144445,
};
const ink = new Map(Object.keys(paints).map((key, i) => [key, palette_1.PALETTE_SIZE + i]));
function holidayPalette(base, seed) {
    const palette = new Uint8Array(64 * 3);
    palette.set(base);
    // Vary glass and metal tones independently of the placement RNG.
    const tones = (0, seed_1.pick)((0, seed_1.makeRng)(seed + '|glass'), [
        {}, { r: 0xc01845, h: 0xff6272, g: 0xffcd61, c: 0x75edff },
        { r: 0xe53320, h: 0xff7857, g: 0xffae28, c: 0x8db4ff },
    ]);
    Object.values({ ...paints, ...tones }).forEach((rgb, i) => {
        palette.set([rgb >> 16, rgb >> 8, rgb], (palette_1.PALETTE_SIZE + i) * 3);
    });
    return palette;
}
const star = [
    '......b......',
    '.....byb.....',
    '.....gwg.....',
    '....gywyg....',
    'bbggyywyyggbb',
    '.oywwwyyyygo.',
    '..ogywyyggo..',
    '...ogyggoo...',
    '...gygggob...',
    '..bygooogob..',
    '..ggo...ogo..',
    '.bo.......ob.',
];
const crystal = [
    '...s..a..s...',
    '....c.w.c....',
    '.a...iwi...a.',
    '..i...w...i..',
    'c.ii..i..ii.c',
    '.c..ciwic..c.',
    'aiwiwwwwwiwia',
    '.c..ciwic..c.',
    'c.ii..i..ii.c',
    '..i...w...i..',
    '.a...iwi...a.',
    '....c.w.c....',
    '...s..a..s...',
];
const ball = [
    '...bgb...', '..dhhhd..', '.dhwphrd.', 'khwwhrrrd', 'khphrrrdd',
    'khrrrhhdd', '.drrhrdk.', '..kdddk..',
];
const bow = [
    '.dd..g..dd.', 'dhhr.g.rhhd', 'dhrrhghrrhd', 'drrdhghdrrd',
    '.ddrhdhrdd.', '...rd.dr...', '..hrd.drh..', '.rhd...dhr.',
];
const gold = ['..bgb..', '.byyyb.', 'bywwygo', 'bywyggb', 'bggggob', 'boggoob', '.booob.'];
const ice = ['..asa..', '.niiin.', 'niwwica', 'nicccca', 'nwwiwwa', 'naccasn', '.naaan.'];
const bell = ['...ogb...', '..byyob..', '.bywyggb.', '.bywggob.', '.byyggob.', 'bgyygggob', 'booooooob', '...bgb...'];
const cane = [
    '...ddd..', '..dwwrd.', '.dhwwrrd', '.drddwwd', '.dwd.dd.', '.wwd....',
    '.rhd....', '.rrd....', 'dww.....', 'dww.....', 'drd.....', '.d......',
];
const drop = ['..c..', '.awi.', 'aiwic', 'aiwcc', 'aicca', '.ica.', '.aca.', '..i..', '..a..'];
const flake = ['.c.i.c.', '..iwi..', '.i.w.i.', 'iwwwwwi', '.i.w.i.', '..iwi..', '.c.i.c.'];
const lantern = [
    '..kgggk..', '.drhhhrd.', 'drhogohrd', 'rhygygyhr',
    'rhgywyghr', 'rhygygyhr', 'drhogohrd', '.drrrrrd.',
    '..kgggk..', '....r....', '...ogo...', '...r.r...',
];
const knot = ['...g...', '..rhr..', '.hyryh.', 'grryrrg', '.hyryh.', '..rhr..', '...g...', '..rrr..', '..h.r..', '....r..'];
const finial = [
    '...bgb...', '..ettte..', '.etlllte.', 'etlwlltte', 'bygggggyb',
    '.ettltte.', '..ette...', '...go....', '...yg....', '...b.....',
];
const ruby = [
    '...ogb...', '..dhhrd..', '.rhwwhrd.', 'dhhrrrhrd', 'gyggwggyg',
    'drrhrrrdd', '.drrhrdd.', '..ddddd..', '....g....',
];
const medal = [
    '....g....', '...byb...', '..bywyb..', '.bygwgyb.', 'bywwwwwyb',
    '.bogwgob.', '..bogob..', '...bob...', '....g....',
];
const designs = {
    crimson: { top: star, toys: [ruby, bow, gold, ruby, bell], lights: 'gyhy' },
    vintage: { top: star, toys: [finial, bell, gold, ball, finial], lights: 'lygp' },
    classic: { top: star, toys: [ball, gold, bow, ball, bell, cane], lights: 'ygyhl' },
    frost: { top: crystal, toys: [ice, drop, flake, ice, gold], lights: 'iciys' },
    lantern: { top: star, toys: [lantern, knot, gold, lantern], lights: 'gyho' },
};
/** Measure once, before wind. Every frame moves the same anchors with the branches. */
function planNewYear(still, seed, groundY, theme, maxStreak = 0) {
    const rng = (0, seed_1.makeRng)(seed + '|new-year');
    const design = designs[theme];
    const leaves = [];
    const leaf = (x, y) => {
        const cls = still.clsAt(x, y);
        return cls === raster_1.CLS_CANOPY || cls === raster_1.CLS_FLOWER;
    };
    for (let y = 0; y < still.h; y++) {
        for (let x = 7; x < still.w - 7; x++) {
            if (leaf(x, y))
                leaves.push({ x, y });
        }
    }
    if (!leaves.length)
        return () => { };
    const small = leaves.length < 1500;
    const occupied = [];
    const wires = [];
    const snow = [];
    if (theme === 'frost') {
        // Settle snow on upward-facing leaf shelves, leaving tiny gaps in the canopy open.
        for (const { x, y } of leaves) {
            if (y < 2 || !leaf(x, y + 1) || leaf(x, y - 1) || leaf(x, y - 2) || leaf(x, y - 3))
                continue;
            if (leaf(x - 1, y + 1) && leaf(x + 1, y + 1))
                snow.push({ x, y });
        }
    }
    const lights = [];
    const toys = [];
    const clear = (x, y, list, gap) => list.every(p => (p.x - x) ** 2 + (p.y - y) ** 2 >= gap * gap);
    const addLight = (x, y) => {
        const colors = design.lights;
        lights.push({ x, y, color: colors[lights.length % colors.length], offset: rng() * 6.28 });
    };
    // Prefer a supported peak, skipping lone wisps and crowns too close to the canvas edge.
    const peak = leaves.find(({ x, y }) => x >= 10 && x < still.w - 10 && leaf(x, y + 2) && leaf(x - 1, y + 1) && leaf(x + 1, y + 1));
    const topper = peak && peak.y >= design.top.length + 2 ? peak : undefined;
    if (topper)
        occupied.push(topper);
    // Split each tier at gaps between foliage pads. Both ends of every swag
    // are embedded in leaves, with a shorter drop on narrow branches.
    const bottom = Math.min(groundY - 19, leaves[leaves.length - 1].y);
    for (let y = leaves[0].y + (small ? 6 : 12); y <= bottom; y += small ? 19 : 29) {
        let start = -1, end = -1;
        for (let x = 5; x < still.w + 6; x++) {
            if (x < still.w - 5 && leaf(x, y) && leaf(x, y + 1)) {
                if (start < 0)
                    start = x;
                end = x;
            }
            if (start < 0 || x - end < 6)
                continue;
            const span = end - start;
            if (span >= 15) {
                const arcs = Math.ceil(span / 55);
                let left = start;
                let y0 = y;
                for (let j = 1; j <= arcs; j++) {
                    let right = start + Math.round(span * j / arcs);
                    while (right < end && !leaf(right, y))
                        right++;
                    const tilt = Math.floor(rng() * 9) - 4;
                    const y1 = leaf(right, y + tilt) ? y + tilt : y;
                    const width = right - left;
                    const sag = Math.round(width * (0.13 + rng() * 0.08));
                    const bulbs = Math.round(width / 8);
                    const height = (t) => Math.round(y0 + (y1 - y0) * t + 4 * sag * t * (1 - t));
                    for (let u = left; u <= right; u++) {
                        wires.push({ x: u, y: height((u - left) / width) });
                    }
                    for (let b = 0; b < bulbs; b++) {
                        const dx = Math.round((b + 0.5) * width / bulbs);
                        addLight(left + dx, height(dx / width) + 1);
                    }
                    left = right;
                    y0 = y1;
                }
            }
            start = -1;
        }
    }
    // Hang ornaments from lower edges first, then fill broad interior pads.
    // Reserve space around each sprite, including the thread and the pot rim.
    const count = Math.ceil(leaves.length / (small ? 290 : 480));
    const offset = Math.floor(rng() * design.toys.length);
    for (let i = 0; i < count * 100 && toys.length < count; i++) {
        const { x, y } = (0, seed_1.pick)(rng, leaves);
        if (!leaf(x, y - 1) || (i < count * 30 && leaf(x, y + 2)))
            continue;
        const sprite = maxStreak >= 100 && toys.length === 1
            ? medal : design.toys[(toys.length + offset) % design.toys.length];
        const thread = 2 + Math.floor(rng() * 4);
        const cy = y + thread + Math.floor(sprite.length / 2);
        if (y + thread + sprite.length >= groundY - 3 || !clear(x, cy, occupied, small ? 13 : 17)
            || !clear(x, cy, wires, 7) || !clear(x, cy, lights, 8))
            continue;
        const blocked = [-2, 0, 2].some(dx => {
            const cls = still.clsAt(x + dx, cy);
            return cls === raster_1.CLS_WOOD || cls === raster_1.CLS_DEAD;
        });
        if (blocked)
            continue;
        occupied.push({ x, y: cy });
        toys.push({ x, y, sprite, thread });
    }
    for (let i = 0; i < leaves.length / 26; i++) {
        const { x, y } = (0, seed_1.pick)(rng, leaves);
        if (y > 1 && y < groundY - 4 && clear(x, y, occupied, 9) && clear(x, y, lights, 12) && clear(x, y, wires, 7))
            addLight(x, y);
    }
    return (frame, sway, phase) => {
        const dot = (x, y, color) => {
            frame.set(x, y, ink.get(color), raster_1.CLS_DECOR);
        };
        function stamp(x, y, sprite) {
            const left = x - Math.floor(sprite[0].length / 2);
            sprite.forEach((row, dy) => {
                for (let dx = 0; dx < row.length; dx++) {
                    if (row[dx] !== '.')
                        dot(left + dx, y + dy, row[dx]);
                }
            });
        }
        for (const { x, y } of snow) {
            const u = Math.round(sway(x, y));
            dot(u, y, 'i');
            dot(u, y - 1, 'w');
            dot(u + 1, y - 1, 'w');
        }
        let previous;
        for (const { x, y } of wires) {
            const u = Math.round(sway(x, y));
            // A subpixel wind shift can open a one-pixel gap in a thin strand.
            const from = previous && u - previous.x === 2 && Math.abs(y - previous.y) <= 1 ? u - 1 : u;
            for (let px = from; px <= u; px++) {
                dot(px, y + 1, theme === 'frost' ? 'n' : 'k');
                dot(px, y, theme === 'frost' ? 's' : 'o');
            }
            previous = { x: u, y };
        }
        for (const { x, y, offset, color } of lights) {
            const u = Math.round(sway(x, y));
            const glow = Math.cos(phase + offset);
            if (glow > -0.8) {
                for (const d of [-1, 1]) {
                    dot(u + d, y, color);
                    dot(u, y + d, color);
                    if (glow > 0.82) {
                        dot(u, y + d * 2, color);
                        dot(u + d * 2, y, color);
                    }
                }
            }
            dot(u, y, glow > -0.8 ? 'w' : color);
        }
        for (const { x, y, sprite, thread } of toys) {
            const u = Math.round(sway(x, y));
            for (let k = 0; k < thread; k++)
                dot(u, y + k, theme === 'frost' ? 'i' : 'y');
            stamp(u, y + thread, sprite);
        }
        if (topper) {
            const x = Math.round(sway(topper.x, topper.y));
            for (let k = 0; k <= 5; k++)
                dot(x, topper.y - k, theme === 'frost' ? 'i' : 'g');
            stamp(x, topper.y - design.top.length - 1, design.top);
        }
    };
}
