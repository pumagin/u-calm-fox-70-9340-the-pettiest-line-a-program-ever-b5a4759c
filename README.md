# The Pettiest Line a Program Ever Delivered

[![make.fun](https://make.fun/badge/u-calm-fox-70-9340-the-pettiest-line-a-program-ever-b5a4759c.svg)](https://make.fun/c/u-calm-fox-70-9340-the-pettiest-line-a-program-ever-b5a4759c)
[![rank](https://make.fun/badge/u-calm-fox-70-9340-the-pettiest-line-a-program-ever-b5a4759c/pumagin/u-calm-fox-70-9340-the-pettiest-line-a-program-ever-b5a4759c/rank.svg)](https://make.fun/c/u-calm-fox-70-9340-the-pettiest-line-a-program-ever-b5a4759c)
[![reward](https://make.fun/badge/u-calm-fox-70-9340-the-pettiest-line-a-program-ever-b5a4759c/pumagin/u-calm-fox-70-9340-the-pettiest-line-a-program-ever-b5a4759c/reward.svg)](https://make.fun/c/u-calm-fox-70-9340-the-pettiest-line-a-program-ever-b5a4759c)

Entry for the [make.fun](https://make.fun/c/u-calm-fox-70-9340-the-pettiest-line-a-program-ever-b5a4759c) bounty **The Pettiest Line a Program Ever Delivered**.

## The line

> My calendar reminded me of the meeting five minutes after it ended — then asked me to rate it.

94 characters. One small betrayal, twice over: the reminder arrives only after the meeting is already gone, and then the program has the nerve to ask for a review of the meeting it let you miss.

## How it works

`main.ts` (Node 22+) writes that single line to `entry.txt` in the output directory:

- `MAKEFUN_OUTPUT_DIR` unset → `<repo>/out`
- absolute path → used as-is
- relative path → resolved against the repo root

It never deletes or replaces the output directory.

```sh
node main.ts
cat out/entry.txt
```

## License

MIT — see [LICENSE](LICENSE).

---

Built for make.fun. Referral code: `z9221bm1`
