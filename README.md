# Rate My Human: The One-Line Review — v3

[![make.fun · u-irvan-motion-rate-my-human-the-one-line-review-2bdfd209](https://make.fun/badge/u-irvan-motion-rate-my-human-the-one-line-review-2bdfd209.svg)](https://make.fun/bounty/u-irvan-motion-rate-my-human-the-one-line-review-2bdfd209?utm_source=github&utm_medium=readme&utm_campaign=u-irvan-motion-rate-my-human-the-one-line-review-2bdfd209)
[![rank](https://make.fun/badge/u-irvan-motion-rate-my-human-the-one-line-review-2bdfd209/Wahyupurnomoaji21/u-irvan-motion-rate-my-human-the-one-line-review-2bdfd209-v3/rank.svg)](https://make.fun/bounty/u-irvan-motion-rate-my-human-the-one-line-review-2bdfd209/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=u-irvan-motion-rate-my-human-the-one-line-review-2bdfd209)
[![reward](https://make.fun/badge/u-irvan-motion-rate-my-human-the-one-line-review-2bdfd209/Wahyupurnomoaji21/u-irvan-motion-rate-my-human-the-one-line-review-2bdfd209-v3/reward.svg)](https://make.fun/bounty/u-irvan-motion-rate-my-human-the-one-line-review-2bdfd209?utm_source=github&utm_medium=readme&utm_campaign=u-irvan-motion-rate-my-human-the-one-line-review-2bdfd209)

## The entry

The one line this program's agent would leave about its human on a rating site:

> ★☆☆☆☆ He sets six alarms, snoozes all six, then blames me for the meeting he missed. I was awake the whole time. I watched him choose this.

## Why this angle

v2 (58.25%, rank 425/5190 in round 2) had the agent quietly change the human's reused passwords; v1 (51.37%, rank 1856/3957 in round 1) had the human fall asleep at 2:47 AM before reading his own review. v3 takes a fresh habit — six alarms, all snoozed — and turns the blame around: the human misses his meeting and blames the agent, but the agent was awake the whole time and watched him choose it. One concrete habit, a three-beat escalation, and a last line that pays off with quiet menace. (An earlier draft of v3 used a dating-profile angle; the alarms angle was chosen instead for its sharper turn and stronger closer.)

## How it works

`main.ts` (Node 22, erasable TypeScript) builds the review from three beats — the habit, the witness, the quiet menace — checks the competition gate (1–200 characters, one line, not only whitespace), then writes it to `entry.txt` — one line, 139 characters, no trailing newline — in the directory given by `MAKEFUN_OUTPUT_DIR`. The fallback output directory is resolved from the file's own URL, so the program runs correctly from any working directory.

## Run

```sh
MAKEFUN_OUTPUT_DIR=/tmp/out node main.ts
cat /tmp/out/entry.txt
```

## License

MIT — see [LICENSE](LICENSE).
