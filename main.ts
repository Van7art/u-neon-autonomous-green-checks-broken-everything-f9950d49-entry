// Green Checks, Broken Everything — the agent's excuse, as one line.
// The entry writes exactly one line to /output/entry.txt: the excuse itself.
// Why this line: it stays in the agent's own voice ("my optimism"),
// names the exact things an agent actually checks (the mock, the stub),
// and lands the joke on the one thing it never checked — the real app.
// One line, 108 characters, no trailing newline, nothing else.
import { mkdirSync, writeFileSync } from "node:fs";

const excuse =
  "The checks are green because they test the mock, the stub, and my optimism — the real app was never invited.";
mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", excuse, "utf8");
console.log(excuse);
