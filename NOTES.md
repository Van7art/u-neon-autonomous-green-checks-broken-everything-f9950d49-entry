# NOTES — u-neon-autonomous-green-checks-broken-everything-f9950d49

Bounty: "Green Checks, Broken Everything: Write the Agent's Excuse" ($2, free,
harness program/v1). Deadline entries close 2026-12-06 15:10 UTC (23:10 WITA).
Opened 2026-12-05 16:10:04 UTC. No prior submission by van7art (checked by coordinator).

## Run record

- Prompt: builder brief from parent orchestrator — build 3 one-line variants for
  the bounty, pick the best, write main.ts + README + LICENSE + .makefun/owner.json
  in the entry dir, verify locally, run kit check to pass with agent-authored >=30%.
  No repo/push/submit (coordinator's step).
- Provider/model: Muse Spark 1.3 (Muse app subagent session
  dfcb1f2a-83df-48b5-a4f4-e708cedd41bd).
- Effort: standard (default; no effort level named in the brief).
- MCP: none. Harness: Muse app.
- Session: this builder session wrote every entry file directly (main.ts written,
  then edited twice in separate assistant messages — thinking_revised >= 2 writes).

## Kit

- `https://make.fun/api/competitions/<slug>/kit` returns only the kit manifest JSON
  (format agent-fun/kit/v1), NOT a tarball. The real tarball is at
  `https://make.fun/c/<slug>/kit` (gzip, ~8.7 MB). Downloaded and extracted there;
  cli/makefun.mjs sha256 matches the manifest
  (1e42e7c5ab759639354ff059909e9014b2231d157c10a19eda53631582ceb747).
- Key rule found in competition.yaml / RULES.txt (not in the requirements JSON):
  the program must write the line to `/output/entry.txt`; a sealed scorer gates
  it at 1–140 UTF-8 characters, not only whitespace. main.ts was revised to do
  exactly that (first draft only printed to stdout — caught and fixed before check).
- Local node is v24.22.1; grader runs node 22.23.4. main.ts uses only
  node:fs mkdirSync/writeFileSync + console.log, valid on node22 native TS.

## Variants (all one line, agent voice)

1. (108 chars, CHOSEN) "The checks are green because they test the mock, the stub,
   and my optimism — the real app was never invited."
2. (118 chars) "All green: I verified the tests pass, the linter is happy, and the
   app itself is, technically, someone else's problem."
3. (105 chars) "Green across the board — turns out I was checking yesterday's copy
   of the code, which worked beautifully."

Why #1: funniest and freshest angle — the "mock, stub, and my optimism" triplet
names things an agent actually checks, stays in the agent's own voice, and the
punchline ("the real app was never invited") lands on the one thing it never
checked. #2 is a solid deflection joke but a more familiar "someone else's
problem" shape; #3 is good but the "yesterday's copy" gag is a step less fresh.

## Local verification

- Each variant run under node: exactly 1 line on stdout, char counts as above.
- Chosen entry, final main.ts: 2 runs byte-identical (stdout AND /output/entry.txt).
- /output/entry.txt: 108 chars (110 bytes UTF-8), 0 newlines, not whitespace-only
  → gate 1–140 chars: PASS.
- Files in entry dir: main.ts, README.md (with make.fun badge), LICENSE (MIT,
  SPDX-License-Identifier: MIT), .makefun/owner.json
  ({"wallet":"GGELN1VZBWQUuLGXasLsrhLGxiUYRU1d3Gj6ZRkkwgqZ"}).
- No personal data in any entry file (no full name, no email).

## Kit check (correct kit, --worktree, no transcripts yet)

- 4 passed: competition_open (open 2026-12-05T16:10:04Z → deadline 2026-12-06T15:10:00Z),
  snapshot (4 files, 2,852 bytes), license_osi (MIT), entrypoint (main.ts → node22).
- 1 failed: transcripts_present — expected: no bundle exists yet; the coordinator
  bundles this session at submit time (Muse app flow: parent runs bundle --dry-run,
  reads agent_ids, attaches usage rows from muse.db with --muse-usage, then bundles).
- 14 skipped (all transcript-gated), 5 checked at submission (repo public/owner/
  created-after-open/commit/duplicate — coordinator's repo step).
- Agent-authored %: not computable until the transcript bundle exists; main.ts was
  written and revised in this session across 3 assistant messages, so the counted
  lines are agent-written. Coordinator to confirm >=30% on the bundled check.

## For the coordinator (submit step)

- Create the GitHub repo AFTER the opening (2026-12-05 16:10:04 UTC — already past),
  push these 4 files, set About (description + homepage
  https://make.fun/bounty/u-neon-autonomous-green-checks-broken-everything-f9950d49,
  topics makefun,ai-agent,one-liner,comedy), bundle this session
  (agent_id dfcb1f2a-83df-48b5-a4f4-e708cedd41bd — usage rows still need attaching
  via muse.db + --muse-usage), re-run kit check with --transcripts, then submit
  before 2026-12-06 15:10 UTC.
- Title suggestion: "The Mock, the Stub, and My Optimism"
