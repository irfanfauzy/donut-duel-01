import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// Donut Duel entry: a 1 kg high-protein flour donut recipe.
// Writes the recipe text to entry.txt in the output directory.
// The recipe is a single fixed string, so every run produces the exact
// same file; it must stay inside the 1–1000 character gate (currently 958).
const recipe = `Cloud-Soft High-Protein Donuts — makes 24

Dough: 1 kg high-protein flour, 14 g instant yeast, 120 g sugar, 10 g salt,
4 eggs (200 g), 420 ml warm milk (35°C), 100 g room-temperature butter.

Method
1. Mix flour, yeast, sugar and salt in a large bowl.
2. Add eggs and milk; knead 10 min until smooth and elastic.
3. Knead in butter 5 min until glossy and stretchy.
4. Cover; rise in a warm place 60–90 min until doubled.
5. Roll 1.5 cm thick; cut 8 cm rings with 3 cm holes.
6. Rise 30 min until puffy.
7. Fry at 175°C, 60–90 sec per side, until deep golden and puffed;
drain on a rack.

Glazes
Vanilla: 200 g icing sugar, 3 tbsp milk, 1 tsp vanilla — whisk smooth.
Chocolate: melt 150 g dark chocolate with 50 ml cream; dip tops while warm.

Tips
1. Keep oil at 175°C — cooler oil soaks in grease, hotter burns the
outside while raw inside.
2. Poke test: a dent that springs back slowly means ready.
3. Eat warm; store airtight up to 2 days, reheat 10 sec.
`;

const outDir = process.env.MAKEFUN_OUTPUT_DIR || "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), recipe, "utf8");
console.log(`Wrote entry.txt (${recipe.length} chars) to ${outDir}`);
