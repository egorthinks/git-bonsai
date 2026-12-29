# 🌳 git-bonsai

**Grow a one-of-a-kind pixel-art bonsai from your GitHub history.**

<table align="center">
<tr><td align="center">
<h2>🎄 New Year in the bonsai garden</h2>
<strong>December 29, 2026 – February 6, 2027 · UTC</strong>
<br><br>
<img src="assets/new-year.gif" width="960" alt="Snow falls behind three swaying bonsai. A pine wears red baubles, a cherry glows with lanterns, and a juniper sparkles with frost." />
<br><br>
<strong>Which ornaments will your tree get?</strong><br>
Pines get classic baubles, cherries glow with lanterns, and junipers wear frost.<br>
Look for crimson and gold on maples and vintage glass on elms.
<br><br>
Already using <code>egorthinks/git-bonsai@v1</code>? Your next daily run during the event decorates your tree automatically.<br>
The first run on or after February 7 brings back your regular bonsai.
<br><br>
<a href="#install-3-lines-of-yaml"><strong>Grow your bonsai</strong></a> · <a href="#action-inputs">Choose a theme</a> · <a href="#local-preview-no-push-no-token-needed">Preview locally</a>
</td></tr>
</table>

<p align="center">
  <a href="https://www.egorthinks.com/bonsai"><img src="https://img.shields.io/badge/%E2%96%B6%20playground-try%20it%20live-2ea44f?style=flat-square" alt="Try the playground live" /></a>
  <a href="../../releases"><img src="https://img.shields.io/github/v/tag/egorthinks/git-bonsai?sort=semver&style=flat-square&label=version&color=2ea44f" alt="Latest version" /></a>
  <a href="LICENSE"><img src="https://img.shields.io/github/license/egorthinks/git-bonsai?style=flat-square&color=2ea44f" alt="MIT license" /></a>
  <a href="../../stargazers"><img src="https://img.shields.io/github/stars/egorthinks/git-bonsai?style=flat-square&logo=github&color=2ea44f" alt="GitHub stars" /></a>
  <a href="../../network/members"><img src="https://img.shields.io/github/forks/egorthinks/git-bonsai?style=flat-square&color=2ea44f" alt="GitHub forks" /></a>
  <a href="../../commits"><img src="https://img.shields.io/github/last-commit/egorthinks/git-bonsai?style=flat-square&color=2ea44f" alt="Last commit" /></a>
</p>
<p align="center">
  <img src="https://img.shields.io/badge/TypeScript-strict-3178c6?style=flat-square&logo=typescript&logoColor=white" alt="Written in strict TypeScript" />
  <img src="https://img.shields.io/badge/dependencies-zero-2ea44f?style=flat-square" alt="Zero runtime dependencies" />
  <img src="https://img.shields.io/badge/output-deterministic-1f6feb?style=flat-square" alt="Deterministic output" />
  <img src="https://img.shields.io/badge/pixel%20art-100%25%20procedural-ff69b4?style=flat-square" alt="100% procedural pixel art" />
  <a href="../../pulls"><img src="https://img.shields.io/badge/PRs-welcome-2ea44f?style=flat-square" alt="PRs welcome" /></a>
</p>

Every account grows exactly one tree — deterministic, procedural, 16-bit style.
The older your account and the richer your history, the bigger and denser your bonsai.
It keeps growing as you keep committing.

> ### 🎮 Try it right now — no install
> Type any username into the **[playground](https://www.egorthinks.com/bonsai)**
> and meet its tree in your browser: it grows from seed before your eyes,
> sways in the wind, changes with the seasons, and you can download the
> PNG/GIF on the spot. Public data only — the Action sees more.

> ### 🌸 Share your bonsai!
> Every tree is unique — your username is its seed and your history is its shape,
> so nobody else can ever grow yours. Post a screenshot with **#gitbonsai**,
> drop a link to your profile in [Discussions](../../discussions), and let
> others see what a decade of commits looks like as a living thing.
>
> Curious what the greats grew? Visit the **[🏛 Bonsai Hall of Fame](HALL_OF_FAME.md)** —
> the trees of Linus, Guido and other keepers of legendary histories.

## Gallery

<p align="center">
  <img src="assets/bonsai-growth.gif" width="384" alt="A procedurally generated pixel-art bonsai growing from a seed" />
</p>

Same stats, six different souls — the seed (your username) decides the tree's character:

<p align="center">
  <img src="assets/gallery.png" width="720" alt="Six different sakura bonsai grown from identical metrics but different seeds" />
</p>

Different histories grow different trees entirely — style and species are earned, not chosen.
Left to right: **hokidachi** (broom — metronome consistency, elm), **fukinagashi**
(windswept — bursty storm-coder, pine), **bunjin** (literati — an old minimalist, pine),
a **sumo** trunk with *shari* & *uro* deadwood scars (16 years, one long disappearance, maple),
a three-era cherry (JS → TS → Astro), and a slanted veteran:

<p align="center">
  <img src="assets/styles.png" width="720" alt="Six trees showing different earned bonsai styles and species" />
</p>

Some accounts don't grow *one* trunk. Two flagship repos grow **sokan** (twin
trunks), several equal flagships grow a **kabudachi** clump, an organization
grows a whole **yose-ue** forest — one small tree per era of its repos — and
a single repo that towers over everything puts the tree on a rock
(**sekijoju**, root-over-rock). The pot itself is a growth reward: young
accounts start in a small *shohin* pot and veterans earn the big *dai* tray:

<p align="center">
  <img src="assets/styles-multi.png" width="720" alt="Twin-trunk, clump, root-over-rock and forest bonsai styles, plus small and large pot size classes" />
</p>

The tree also lives with the calendar — leaves flush light in **spring**,
deepen in **autumn** and frost over in **winter**, while your languages' hues
stay recognizable year-round (only true greens turn amber — a TypeScript-blue
crown stays TypeScript-blue):

<p align="center">
  <img src="assets/seasons.png" width="900" alt="The same bonsai across spring, summer, autumn and winter" />
</p>

<p align="center">
  <img src="assets/bonsai-sakura.gif" width="300" alt="A three-era sakura bonsai swaying in the wind" />
  <img src="assets/bonsai.gif" width="300" alt="A veteran two-era bonsai swaying in the wind" />
</p>

## Why a bonsai?

Bonsai is one of the oldest living art forms. It began in Han-dynasty China as
*penjing* — "tray scenery", miniature landscapes of trees and rock — and came
to Japan around the Kamakura period together with Zen Buddhism, where it was
distilled into the art of a single tree in a single pot. A bonsai is never
finished: it is a decades-long collaboration between the tree and its keeper,
shaped season by season, and it embodies *wabi-sabi* — the beauty of
imperfection and impermanence. A crooked trunk, a dead branch, a scar: these
are not flaws but biography.

That's exactly what your commit history is. git-bonsai just makes the
biography visible: your years become growth rings, your streaks bloom, your
burnout gaps leave honest deadwood. You don't draw this tree — you *live* it.

## The rules of growth 🌱

Like a real bonsai, this tree answers to its keeper. Everything is derived
from your history — here is how to grow what you want:

| you want | you do |
|---|---|
| a taller, thicker trunk | be patient — trunk height, thickness and branching depth come from **account age** (it literally can't be rushed) |
| a denser, fuller crown | commit more — foliage and branch density scale with **total contributions** (private ones count if you let them — see below) |
| sakura blossoms 🌸 | keep streaks: each milestone — **7 / 30 / 100 / 365 days** — adds blossoms, and a live streak of 7+ keeps the tree in bloom |
| no deadwood | don't vanish: every gap longer than **60 days** turns a branch into gray *jin*; a year away carves a *shari* strip down the trunk, and coming back after 2+ years leaves an *uro* hollow — worn with honor |
| a different silhouette | your **rhythm** picks the style: metronome consistency grows a *broom* (hokidachi), commit storms after long silences grow a *windswept* tree (fukinagashi), an old account with few repos grows a *literati* (bunjin), and weekend habits decide between *formal*, *slanted*, *semi-cascade* and *cascade* |
| twin trunks or a clump | concentrate your work: **two long-lived flagship repos** of similar weight grow a *sokan* (twin trunk), three to five grow a *kabudachi* clump — one trunk per flagship |
| a tree on a rock | pour most of your history into **one towering repo** and the tree grows *sekijoju* — roots gripping a boulder |
| a whole forest | run the action for an **organization**: every era of its repos becomes a tree in one *yose-ue* tray |
| a massive sumo trunk | a decade of near-daily work unlocks the heavyweight class: a flaring base with visible *nebari* root spread (the more repos, the wider the roots) |
| a bigger pot | pots are earned too: account age and activity move you up the traditional size classes — *shohin* → *chuhin* → *dai* |
| seasons | re-grow daily (the default) and the leaves follow the calendar: fresh spring flush, deep summer, amber autumn, frosted winter — your language hues stay recognizable all year. Pin it with the `season` input if you prefer an eternal summer |
| a different species | your **language family** decides it: systems languages grow layered *pines*, scripting grows round-cloud *maples*, frontend grows blossoming *cherries*, infra grows ragged *junipers*, JVM/.NET grows fine-twigged *elms* |
| different colors | the crown is painted by your **top language of each of three eras** — the lower canopy is your past, the upper is your present; switch stacks and the tree will show it |
| richer soil | the pot's mosaic is your **current year of contributions**, week by week — a green year makes fertile ground |
| a different tree entirely | you can't — the **seed is your username**, forever. Like a real tree, you work with the nature you were given 🙏 |

Two switches worth knowing:

- **Count private work.** Enable *Private contributions* on your profile
  (the gear above your contribution calendar) — the crown fills out using your
  full commit count, no token required.
- **Count private languages.** Pass a PAT with repo access as `github-token`
  (store it as a repo secret!) and your private stack colors the crown too.

## Install (3 lines of YAML)

Add `.github/workflows/bonsai.yml` to your profile repo (the one named after your username):

```yaml
name: bonsai
on:
  schedule:
    - cron: '0 3 * * *'   # re-grow daily
  workflow_dispatch:
permissions:
  contents: write
jobs:
  grow:
    runs-on: ubuntu-latest
    steps:
      - uses: actions/checkout@v4
      - uses: egorthinks/git-bonsai@v1
```

Then embed the tree in your `README.md`:

```html
<img src="output/bonsai-growth.gif" width="384" alt="my git-bonsai" />
```

The images are auto-cropped to your tree's real size — a young bonsai ships
in a small box with no empty sky above it, and the canvas grows as it grows.

Proud of your tree? Add the badge and let visitors grow their own:

[![grown with git-bonsai](https://img.shields.io/badge/🌳_grown_with-git--bonsai-2ea44f)](https://github.com/egorthinks/git-bonsai)

```markdown
[![grown with git-bonsai](https://img.shields.io/badge/🌳_grown_with-git--bonsai-2ea44f)](https://github.com/egorthinks/git-bonsai)
```

Every run also drops a shareable summary (tree + one-click "Share on X" link)
into the workflow's job summary page.

The action writes and commits four files: `bonsai.svg` (static), `bonsai.png`,
`bonsai.gif` (wind loop) and `bonsai-growth.gif` (seed-to-tree timelapse).

### Action inputs

| input | default | |
|---|---|---|
| `github-token` | `${{ github.token }}` | token for the GraphQL API & pushing |
| `user` | repo owner | account to grow the bonsai for |
| `output-dir` | `output` | where to write the images |
| `commit` | `true` | commit & push the result |
| `commit-message` | `chore: tend the bonsai 🌳` | |
| `season` | `auto` | `spring`/`summer`/`autumn`/`winter`, or `auto` to follow the calendar |
| `new-year` | `auto` | `auto` follows the event dates, `off` skips decorations, and `classic`, `frost`, `lantern`, `crimson` or `vintage` pins a theme year-round |

The New Year event follows the UTC calendar even if you pin a leaf season.
A best streak of **100 days** earns a gold star pendant when there's room
for a second ornament.

## Local preview (no push, no token needed)

```bash
npx git-bonsai --user yourname --token $GITHUB_TOKEN   # real data
npx git-bonsai --synth yourname                        # offline demo
npx git-bonsai --synth yourname --season autumn        # try a season
npx git-bonsai --synth yourname --new-year lantern     # preview a theme on any date
```

## How it works

100% procedural, zero pre-drawn trees, zero runtime dependencies. Data flows
through pure functions, one module per stage:

```
data      GitHub GraphQL → normalized metrics
seed      username → FNV-1a → sfc32 PRNG
dna       metrics + PRNG → tree genotype
skeleton  stochastic L-system (trunk & branches) + space colonization (twigs)
thickness pipe model / Murray's law
raster    Bresenham + scanline capsule fill → 256×256 indexed buffer
shade     8SSEDT SDF volume → posterized light → Bayer dithering → keyline
foliage   Poisson-disk (Bridson) leaves, simplex silhouette, blossoms
animate   wind (sine + simplex, seamless loop) & growth timelapse
frame     adaptive box: union bbox across all frames, cropped + padded
encode    hand-rolled GIF89a (LZW) + PNG + SVG snapshot
```

**Determinism is a hard guarantee:** the same username with the same metrics
produces bit-identical bytes on every run. No `Math.random()` anywhere —
only the seeded PRNG. Real pixel art too: everything is rendered onto a small
integer buffer with a 32-color palette (64 slots for decorated trees), then upscaled nearest-neighbor.

## Develop

```bash
npm install
npm test          # determinism + acceptance criteria
npm run demo      # render fixtures/veteran.json into out/
```

`dist/` is committed intentionally — the GitHub Action runs straight from it
without an install step. `node scripts/render-assets.js` regenerates every
image in `assets/` from the fixtures. `node scripts/build-playground.js`
rebundles the engine for the browser [playground](https://www.egorthinks.com/bonsai)
(`docs/`, served by GitHub Pages) — same code, so the same account grows the
same tree everywhere. See [ROADMAP.md](ROADMAP.md) for the
design notes behind the growth rules.

## License

MIT
