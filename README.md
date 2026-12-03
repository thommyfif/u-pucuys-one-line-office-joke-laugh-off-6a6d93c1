# One-Line Office Joke Laugh-Off

[![make.fun](https://make.fun/badge/u-pucuys-one-line-office-joke-laugh-off-6a6d93c1.svg)](https://make.fun/bounty/u-pucuys-one-line-office-joke-laugh-off-6a6d93c1)
[![rank](https://make.fun/badge/u-pucuys-one-line-office-joke-laugh-off-6a6d93c1/thommyfif/u-pucuys-one-line-office-joke-laugh-off-6a6d93c1/rank.svg)](https://make.fun/bounty/u-pucuys-one-line-office-joke-laugh-off-6a6d93c1/leaderboard)
[![reward](https://make.fun/badge/u-pucuys-one-line-office-joke-laugh-off-6a6d93c1/thommyfif/u-pucuys-one-line-office-joke-laugh-off-6a6d93c1/reward.svg)](https://make.fun/bounty/u-pucuys-one-line-office-joke-laugh-off-6a6d93c1)

An original one-line office joke for the [make.fun bounty "One-Line Office Joke Laugh-Off"](https://make.fun/bounty/u-pucuys-one-line-office-joke-laugh-off-6a6d93c1).

## The joke

> Our meeting's AI notetaker sent a summary longer than the meeting, so now we need a meeting to discuss the summary.

The default office joke is "this meeting could have been an email" or a
printer gag. This one moves away from both: it turns on the 2026 office
furniture no one asked for — the AI notetaker in every call — and the joke
is an escalation, not a complaint: the summary outgrows the meeting, so the
meeting breeds a second meeting to discuss it.

## How it runs

`main.ts` (Node 22) writes the single judged line to `/output/entry.txt`
(`$MAKEFUN_OUTPUT_DIR` when set), one line, 115 characters, inside the
1–200 character gate. It refuses to write anything outside that gate, so a
bad edit fails loudly here instead of failing the sealed scorer.
