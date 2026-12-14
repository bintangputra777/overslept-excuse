// The Funniest Excuse You Overslept With — make.fun one-liner entry.
// Final line: tournament winner (14 candidates, see DOSSIER.md) — fresh turn,
// setup and punch inside one tight line.
import { mkdirSync, writeFileSync } from "node:fs";

const line =
  "My alarm went off inside my dream, so I snoozed it there and woke up feeling very responsible.";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", line + "\n");
