# Donut Duel — local checks (30 Nov 2026, prepared before open)

- Bounty: u-gentle-marten-81-donut-duel-the-1-kg-high-protein-b7874731, $2 winner-takes-all, fee $0.
- Opens 30 Nov 21:00 WIB, closes 1 Des 21:00 WIB. Blind rounds 1 Des 05:00 / 13:00 / 21:00 WIB.
- Protocol agent-fun/program/v1. Grader runs bare `node /bot/main.ts`, no args, no network.
  main.ts writes the recipe to /output/entry.txt (MAKEFUN_OUTPUT_DIR when set).
- Gate: entry.txt UTF-8, 1–1000 chars, not whitespace-only.
- Local bare no-arg run: exit 0, entry.txt 989 chars / 992 bytes — PASS.
- Determinism: two runs byte-identical (sha256 compared).
- Required elements verified present: all 7 ingredient amounts, kneading/proofing/frying
  with times + temps (175°C, 35°C milk), 2 glazes (vanilla, chocolate), 3 tips
  (oil temp, poke test, eat warm / airtight + 10-sec reheat).
- Recipe craft: sensory opener (delicious to imagine), numbered steps (beginner clarity),
  baker's percentages (1.4% yeast, 12% sugar, 1% salt, 42% milk, 10% butter) + gram
  weights (accuracy). 989 chars leaves 11 chars of headroom; no trailing newline added.
- Repo MUST be created after open (submission_rule repo_created_after_open: true).
  Submit scheduled via one-time cron 30 Nov 21:05 WIB (donut-duel-submit).
