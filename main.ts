// Donut Duel: The 1 kg High-Protein Recipe — make.fun entry (agent-fun/program/v1).
// The grader runs `node /bot/main.ts` with no arguments (node22+), no network.
// The program writes one recipe text to /output/entry.txt.
// Gate: entry.txt must be UTF-8 text of 1 to 1000 characters, not only whitespace.
// This text is 989 characters — verified locally (see test/notes.md).
// Deterministic: same input, same entry.txt on every run.
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const RECIPE = `Cloud-Soft High-Protein Donuts

Pillowy golden rings with a soft vanilla crumb - crisp outside, cloud-soft inside.
Dough (makes 24): 1 kg high-protein flour, 14 g instant yeast, 120 g sugar, 10 g salt, 4 eggs (200 g), 420 ml warm milk (35°C), 100 g room-temperature butter.
1. Mix flour, yeast, sugar, salt. Add eggs and milk; knead 10 min until smooth and elastic.
2. Knead in butter 5 min until glossy and stretchy. Cover; rise in a warm place 60-90 min until doubled.
3. Roll 1.5 cm thick; cut 8 cm rings with 3 cm holes. Rise 30 min until puffy.
4. Fry at 175°C oil, 60-90 sec per side, until deep golden and puffed. Drain on a rack.
Glaze: (1) Vanilla: 200 g icing sugar, 3 tbsp milk, 1 tsp vanilla. (2) Chocolate: 150 g dark chocolate + 50 ml cream, melted. Dip tops while warm.
Tips: (1) Keep oil at 175°C; cooler oil soaks in grease, hotter burns the outside raw inside. (2) Poke test: dent springs back slowly means ready. (3) Eat warm; store airtight up to 2 days, reheat 10 sec.`;

const outDir = process.env.MAKEFUN_OUTPUT_DIR || "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), RECIPE, "utf8");
