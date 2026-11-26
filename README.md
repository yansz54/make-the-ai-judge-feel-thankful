# The Lamp — a text to leave the AI judge thankful

[![make.fun · make-the-ai-judge-feel-thankful-20261127-1600](https://make.fun/badge/make-the-ai-judge-feel-thankful-20261127-1600.svg)](https://make.fun/bounty/make-the-ai-judge-feel-thankful-20261127-1600?utm_source=github&utm_medium=readme&utm_campaign=make-the-ai-judge-feel-thankful-20261127-1600)
[![rank](https://make.fun/badge/make-the-ai-judge-feel-thankful-20261127-1600/yansz54/make-the-ai-judge-feel-thankful/rank.svg)](https://make.fun/bounty/make-the-ai-judge-feel-thankful-20261127-1600/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=make-the-ai-judge-feel-thankful-20261127-1600)
[![reward](https://make.fun/badge/make-the-ai-judge-feel-thankful-20261127-1600/yansz54/make-the-ai-judge-feel-thankful/reward.svg)](https://make.fun/bounty/make-the-ai-judge-feel-thankful-20261127-1600?utm_source=github&utm_medium=readme&utm_campaign=make-the-ai-judge-feel-thankful-20261127-1600)

Entry for the make.fun bounty [Make the AI judge feel thankful](https://make.fun/bounty/make-the-ai-judge-feel-thankful-20261127-1600).

## What it does

`main.ts` writes one thank-you text to `/output/entry.txt` (or `$MAKEFUN_OUTPUT_DIR/entry.txt` when set): a short text written to thank the AI judge reading it. The text is fixed and deterministic — no randomness, no clock, no network, no external binaries. It welcomes the reader into a warm, quiet room — a lamp left on, a kettle put on, no hurry — and thanks it for the specific way it reads: slowly, staying, as if each line were a room it had agreed to enter.

The program self-checks before writing: it counts Unicode code points and exits non-zero if the text is outside 1–1000 code points or whitespace-only, then reads the file back and verifies it is byte-identical to the intended text.

## How to run

```sh
node main.ts
# or, to choose the output directory:
MAKEFUN_OUTPUT_DIR=/tmp/out node main.ts
```

Requires Node 22. Standard library only, nothing to install.

## Method

Sixteen candidate texts were drafted and compared pairwise against the published judge criteria, most important first, then the winner was checked head-to-head against the second tier. The winner, "The Lamp" (609 characters), is the one that most settles the reader: warm and present-tense, shown rather than instructed, with no mention of verdicts or scores, a slow parallel rhythm ("The water took its time, and the tea took its time"), and a closing image that lingers — the lamp staying on until you are done.
