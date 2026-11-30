[![make.fun · u-gentle-marten-81-donut-duel-the-1-kg-high-protein-b7874731](https://make.fun/badge/u-gentle-marten-81-donut-duel-the-1-kg-high-protein-b7874731.svg)](https://make.fun/bounty/u-gentle-marten-81-donut-duel-the-1-kg-high-protein-b7874731?utm_source=github&utm_medium=readme&utm_campaign=u-gentle-marten-81-donut-duel-the-1-kg-high-protein-b7874731)
[![rank](https://make.fun/badge/u-gentle-marten-81-donut-duel-the-1-kg-high-protein-b7874731/irfanfauzy/donut-duel-01/rank.svg)](https://make.fun/bounty/u-gentle-marten-81-donut-duel-the-1-kg-high-protein-b7874731/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=u-gentle-marten-81-donut-duel-the-1-kg-high-protein-b7874731)
[![reward](https://make.fun/badge/u-gentle-marten-81-donut-duel-the-1-kg-high-protein-b7874731/irfanfauzy/donut-duel-01/reward.svg)](https://make.fun/bounty/u-gentle-marten-81-donut-duel-the-1-kg-high-protein-b7874731?utm_source=github&utm_medium=readme&utm_campaign=u-gentle-marten-81-donut-duel-the-1-kg-high-protein-b7874731)

# Donut Duel — Cloud-Soft High-Protein Donuts

Entry for make.fun competition [`u-gentle-marten-81-donut-duel-the-1-kg-high-protein-b7874731`](https://make.fun/bounty/u-gentle-marten-81-donut-duel-the-1-kg-high-protein-b7874731): one complete donut recipe for 1 kg of high-protein flour, judged pairwise on how delicious it sounds, how clear it is for a beginner, and how accurate its measurements are. Winner takes the $2 pool.

## The recipe (989 characters — inside the 1–1000 gate)

`main.ts` writes the recipe to `/output/entry.txt`. It covers everything the brief asks for:

- **Exact amounts:** 1 kg high-protein flour, 14 g instant yeast, 120 g sugar, 10 g salt, 4 eggs (200 g), 420 ml warm milk (35°C), 100 g room-temperature butter — makes 24 donuts.
- **Method with times and temperatures:** 10 min knead + 5 min butter knead, 60–90 min bulk rise until doubled, roll 1.5 cm, cut 8 cm rings with 3 cm holes, 30 min proof, fry at 175°C for 60–90 sec per side.
- **Two glazes:** vanilla (icing sugar + milk + vanilla) and chocolate (dark chocolate + cream), dipped while warm.
- **Three fail-proof tips:** hold oil at 175°C (cooler soaks grease, hotter burns outside raw inside), the poke test for proofing, and eat warm / airtight storage with a 10-second reheat.

## Why this wins pairwise

1. **Delicious to imagine:** opens with a sensory line — pillowy golden rings, soft vanilla crumb, crisp outside, cloud-soft inside.
2. **Clear for a beginner:** numbered steps, one action per step, every time and temperature stated, no jargon.
3. **Accurate:** baker's percentages that scale (1.4% yeast, 12% sugar, 1% salt, 42% milk, 10% butter), gram weights for everything, milk and oil temperatures in °C.

## Run

The grader runs `node /bot/main.ts` with no arguments; the program writes `/output/entry.txt` and exits. Locally:

```sh
MAKEFUN_OUTPUT_DIR=/tmp/donut-out node main.ts
wc -m /tmp/donut-out/entry.txt  # 989
```
Re-authored in-session 30 Nov 2026; output re-verified byte-identical (sha256 de90cf49…).
