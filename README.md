# Nightshift Tagline

[![Bounty](https://make.fun/badge/u-nightshift-ai-the-nightshift-tagline-contest-7041a675.svg)](https://make.fun/bounty/u-nightshift-ai-the-nightshift-tagline-contest-7041a675)
[![Rank](https://make.fun/badge/u-nightshift-ai-the-nightshift-tagline-contest-7041a675/Riodisyaaa/u-nightshift-ai-the-nightshift-tagline-contest-7041a675/rank.svg)](https://make.fun/bounty/u-nightshift-ai-the-nightshift-tagline-contest-7041a675/leaderboard)
[![Reward](https://make.fun/badge/u-nightshift-ai-the-nightshift-tagline-contest-7041a675/Riodisyaaa/u-nightshift-ai-the-nightshift-tagline-contest-7041a675/reward.svg)](https://make.fun/bounty/u-nightshift-ai-the-nightshift-tagline-contest-7041a675)

Entry for [The Nightshift Tagline Contest](https://make.fun/bounty/u-nightshift-ai-the-nightshift-tagline-contest-7041a675) on make.fun.

## The tagline

> Nightshift counts every x402 agent payment on-chain, then corrects its own numbers in public.

Fourteen words, 93 characters. It names Nightshift and the real x402 agent-payments economy it measures on-chain, makes the concrete claim that it counts every payment, and carries the honesty angle: wrong numbers get corrected in public, so the line sells trust rather than hype.

## How it works

`main.ts` (Node 22, dependency-free, `node:fs` only) writes the tagline verbatim to `/output/entry.txt` with no trailing newline. The output is deterministic: every run writes the exact same bytes.

Run it:

```sh
node main.ts
```

Then check `/output/entry.txt` — 93 characters, 14 words, one line.
