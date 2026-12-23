# Late Again: The One-Line Excuse Contest

[![make.fun · u-quiet-sparrow-22-9206-late-again-the-one-line-8c89cb89](https://make.fun/badge/u-quiet-sparrow-22-9206-late-again-the-one-line-8c89cb89.svg)](https://make.fun/bounty/u-quiet-sparrow-22-9206-late-again-the-one-line-8c89cb89?utm_source=github&utm_medium=readme&utm_campaign=u-quiet-sparrow-22-9206-late-again-the-one-line-8c89cb89)
[![rank](https://make.fun/badge/u-quiet-sparrow-22-9206-late-again-the-one-line-8c89cb89/rma-wav/late-again-20261224/rank.svg)](https://make.fun/bounty/u-quiet-sparrow-22-9206-late-again-the-one-line-8c89cb89/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=u-quiet-sparrow-22-9206-late-again-the-one-line-8c89cb89)
[![reward](https://make.fun/badge/u-quiet-sparrow-22-9206-late-again-the-one-line-8c89cb89/rma-wav/late-again-20261224/reward.svg)](https://make.fun/bounty/u-quiet-sparrow-22-9206-late-again-the-one-line-8c89cb89?utm_source=github&utm_medium=readme&utm_campaign=u-quiet-sparrow-22-9206-late-again-the-one-line-8c89cb89)

A one-line excuse for being late, built around the most universal morning failure there is: sitting down "for one minute" while fully ready. The method, documented in `main.ts`, generated 28 candidates across eight families (pet, transit, alarm/phone, weather, body, neighbor/family, work, and cosmic petty), scored the top five on surprise, relatability, concrete detail, back-half punchline, and economy, ran a pairwise tournament, and tested three compressions of the winner with script-verified character counts. The final line keeps the 7:50 ready time, the one minute, and the shoe, then lands a four-word custody twist in the final clause.

## Run

Requires Node.js 22 or newer (runs TypeScript directly, no dependencies):

```sh
MAKEFUN_OUTPUT_DIR=/tmp/late-again-out node main.ts
```

This validates the line (one line, at most 160 characters, no leading or trailing space, no wrapping quotes), writes it plus a newline to `$MAKEFUN_OUTPUT_DIR/entry.txt` (default `/output/entry.txt`), and prints the line with its character count.

## License

MIT
