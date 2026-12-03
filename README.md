# The End Is Nigh: Funniest Doomsday Prediction

[![make.fun](https://make.fun/badge/u-witty-gecko-78-the-end-is-nigh-funniest-doomsday-c27a533b.svg)](https://make.fun/c/u-witty-gecko-78-the-end-is-nigh-funniest-doomsday-c27a533b)
[![rank](https://make.fun/badge/u-witty-gecko-78-the-end-is-nigh-funniest-doomsday-c27a533b/didinska21/doomsday-prediction/rank.svg)](https://make.fun/c/u-witty-gecko-78-the-end-is-nigh-funniest-doomsday-c27a533b)
[![reward](https://make.fun/badge/u-witty-gecko-78-the-end-is-nigh-funniest-doomsday-c27a533b/didinska21/doomsday-prediction/reward.svg)](https://make.fun/c/u-witty-gecko-78-the-end-is-nigh-funniest-doomsday-c27a533b)

A make.fun entry for [The End Is Nigh: Funniest Doomsday Prediction](https://make.fun/c/u-witty-gecko-78-the-end-is-nigh-funniest-doomsday-c27a533b): one line naming the day the world ends, with a short funny reason. The program writes that line to `/output/entry.txt`.

> November 7, 2027: We turn the clocks back and accidentally unscrew the sun. NASA has a spare. The box says 'indoor use only.'

November 7, 2027 is the day daylight saving time ends in 2027 — the clocks go back, and this time they take the sun with them.

## Run

Use Node.js 22.18 or later. No dependencies or build step are required.

```sh
node main.ts
```

The program creates `/output` if needed and writes `/output/entry.txt` as UTF-8 with no trailing newline. The line is 125 characters, within the competition's 1–200 character gate.

## Verify

The output is deterministic — the same single line on every run:

```sh
node main.ts && cat /output/entry.txt && echo && wc -m /output/entry.txt
```
