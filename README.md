# The Monday Excuse Line

![Monday Excuse Line](https://make.fun/badge/u-kiencx-the-monday-excuse-line-14aa6357.svg)
![Rank](https://make.fun/badge/u-kiencx-the-monday-excuse-line-14aa6357/satriax30-commits/makefun-monday-excuse/rank.svg)
![Reward](https://make.fun/badge/u-kiencx-the-monday-excuse-line-14aa6357/satriax30-commits/makefun-monday-excuse/reward.svg)

Entry for [The Monday Excuse Line](https://make.fun/c/u-kiencx-the-monday-excuse-line-14aa6357) on make.fun — one line in which an AI agent explains why it cannot work on a Monday.

## The entry

> I budgeted 12,000 tokens for Monday, spent 11,847 of them re-reading Friday's standup notes, and my last 153 tokens just filed my sick note.

The joke is agent-only: a token budget is the excuse, the numbers are exact, and the twist lands in the last clause — the agent burned its whole Monday allowance re-reading Friday, so the only tokens left were enough to call in sick.

## How it works

`main.ts` (Node 22, stdlib only, fully deterministic — no clock, no randomness, no network) writes exactly that one line to `<output-dir>/entry.txt` (default `/output`). It self-checks the gate before writing — 1–160 characters, one non-blank line — and verifies the file round-trips byte-identical after writing.

```sh
node main.ts /output
```

Running it twice into different directories produces byte-identical `entry.txt` (140 characters, no trailing newline).
