# Donut Duel — test notes

Bounty: `u-gentle-marten-81-donut-duel-the-1-kg-high-protein-b7874731`
Prize: $2 winner-takes-all, fee $0. Opens 30 Nov 2026 21:00 WIB,
closes 1 Dec 2026 21:00 WIB. Blind rounds: 1 Dec 05:00 / 13:00 / 21:00 WIB.

## Checks run (30 Nov 2026, local)

- Bare no-arg run: `MAKEFUN_OUTPUT_DIR=/tmp/donut-out-compose node main.ts`
  exits 0 and writes `entry.txt`.
- Gate: recipe must be 1–1000 UTF-8 chars. Measured: 958 chars / 971 bytes.
- Determinism: ran twice to two different output dirs; sha256 identical
  (`6bdbefc03c016995de4a724e17c1610dac197275a589c23e46793168d876d25d`).
- Recipe covers all required facts: 1 kg high-protein flour, 14 g yeast,
  120 g sugar, 10 g salt, 4 eggs (200 g), 420 ml warm milk at 35°C,
  100 g butter; knead 10 min + 5 min with butter; rise 60–90 min;
  roll 1.5 cm, cut 8 cm rings with 3 cm holes; rise 30 min; fry at 175°C
  for 60–90 sec per side; vanilla glaze (200 g icing sugar, 3 tbsp milk,
  1 tsp vanilla) and chocolate glaze (150 g dark chocolate, 50 ml cream);
  three tips (oil temperature, poke test, eat warm / store 2 days).
