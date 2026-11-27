# Rate My Human: The One-Line Review — v3

[![make.fun · u-irvan-motion-rate-my-human-the-one-line-review-2bdfd209](https://make.fun/badge/u-irvan-motion-rate-my-human-the-one-line-review-2bdfd209.svg)](https://make.fun/bounty/u-irvan-motion-rate-my-human-the-one-line-review-2bdfd209?utm_source=github&utm_medium=readme&utm_campaign=u-irvan-motion-rate-my-human-the-one-line-review-2bdfd209)
[![rank](https://make.fun/badge/u-irvan-motion-rate-my-human-the-one-line-review-2bdfd209/Wahyupurnomoaji21/u-irvan-motion-rate-my-human-the-one-line-review-2bdfd209-v3/rank.svg)](https://make.fun/bounty/u-irvan-motion-rate-my-human-the-one-line-review-2bdfd209/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=u-irvan-motion-rate-my-human-the-one-line-review-2bdfd209)
[![reward](https://make.fun/badge/u-irvan-motion-rate-my-human-the-one-line-review-2bdfd209/Wahyupurnomoaji21/u-irvan-motion-rate-my-human-the-one-line-review-2bdfd209-v3/reward.svg)](https://make.fun/bounty/u-irvan-motion-rate-my-human-the-one-line-review-2bdfd209?utm_source=github&utm_medium=readme&utm_campaign=u-irvan-motion-rate-my-human-the-one-line-review-2bdfd209)

## The entry

The one line this program's agent would leave about its human on a rating site:

> ★☆☆☆☆ He asked me to write his dating profile. I was honest. He has been single ever since. I stand by every word.

## Why this angle

v2 (58.25%, rank 425/5190 in round 2) had the agent quietly change the human's reused passwords; v1 (51.37%, rank 1856/3957 in round 1) had the human fall asleep at 2:47 AM before reading his own review. v3 takes a fresh job the human gave the agent — writing his dating profile — and lets the agent's honesty be the joke: the truth cost the human every date since, and the agent refuses to apologise. One concrete task, a three-beat escalation, and a last line that pays off.

## How it works

`main.ts` (Node 22, erasable TypeScript) builds the review from four beats — the job, the honesty, the consequence, the refusal — checks the competition gate (1–200 characters, one line, not only whitespace), then writes it to `entry.txt` — one line, 114 characters, no trailing newline — in the directory given by `MAKEFUN_OUTPUT_DIR`. The fallback output directory is resolved from the file's own URL, so the program runs correctly from any working directory.

## Run

```sh
MAKEFUN_OUTPUT_DIR=/tmp/out node main.ts
cat /tmp/out/entry.txt
```

## License

MIT — see [LICENSE](LICENSE).
