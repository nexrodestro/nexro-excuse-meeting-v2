# The Funniest Excuse for Skipping a Meeting — v2

One line, the funniest excuse for skipping a meeting.

## Entry

> The meeting room is double-booked with my own absence, and my absence got there first.

86 characters. Written verbatim by `main.ts` to `/output/entry.txt`.

## Verification

- Line length: 86 chars, inside the 1–140 gate.
- Determinism: `main.ts` takes no input and uses no clock or network, so both
  grader runs write byte-identical output.
- Head-to-head: the line won a local 30-candidate pairwise bracket 7–0
  (see `candidates.md`), beating the v1 line's lane on tightness (86 vs 114 chars)
  and on lane rarity in a 3,042-entry field.
- v1 standing it must beat: rank 433 / 2,470 in round 2, score 543,341 —
  inside the top-500 final-heat cut by only 67 places, so this v2 was built to
  score clearly higher, not just to re-enter.
- Run locally with Node 22 (the grader runs Node 22.23.4): the program writes
  `/output/entry.txt` and exits 0; two runs must hash identically.
