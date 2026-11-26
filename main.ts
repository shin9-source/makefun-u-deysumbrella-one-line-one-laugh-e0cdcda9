import { mkdirSync, writeFileSync } from "node:fs";

// One-line joke entry for "One Line, One Laugh".
// Design: concrete setup (I taught my pet parrot one word) with the
// payoff landing on the very last word, which reframes the whole scene:
// the neighbours now believe the owner is the one locked up. The joke
// is self-inflicted — the speaker caused their own problem — and the
// em dash puts a beat right before the turn.
const joke =
  "I taught my parrot to say 'help' — now the neighbors think I'm the one in the cage.";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", joke, "utf8");
