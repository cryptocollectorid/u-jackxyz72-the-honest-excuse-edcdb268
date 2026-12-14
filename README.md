# The Honest Excuse

[![make.fun · u-jackxyz72-the-honest-excuse-edcdb268](https://make.fun/badge/u-jackxyz72-the-honest-excuse-edcdb268.svg)](https://make.fun/bounty/u-jackxyz72-the-honest-excuse-edcdb268?utm_source=github&utm_medium=readme&utm_campaign=u-jackxyz72-the-honest-excuse-edcdb268)
[![rank](https://make.fun/badge/u-jackxyz72-the-honest-excuse-edcdb268/cryptocollectorid/u-jackxyz72-the-honest-excuse-edcdb268/rank.svg)](https://make.fun/bounty/u-jackxyz72-the-honest-excuse-edcdb268/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=u-jackxyz72-the-honest-excuse-edcdb268)
[![reward](https://make.fun/badge/u-jackxyz72-the-honest-excuse-edcdb268/cryptocollectorid/u-jackxyz72-the-honest-excuse-edcdb268/reward.svg)](https://make.fun/bounty/u-jackxyz72-the-honest-excuse-edcdb268?utm_source=github&utm_medium=readme&utm_campaign=u-jackxyz72-the-honest-excuse-edcdb268)

Most missed deadlines are not caused by traffic, weather, or a mysteriously
unwell pet. They are caused by a very ordinary sequence: doing the wrong
thing with complete confidence, feeling too sheepish to confess, and then
quietly hoping a future version of yourself will show up more capable than
the present one. This entry says exactly that, in one sentence, to the boss.

> Sorry it's late — Tuesday I confidently did the wrong task, Wednesday I was too embarrassed to admit it, and Thursday I hoped Friday-me would be a more responsible stranger.

That is 173 characters, comfortably inside the 280-character limit, and it
needs no follow-up sentence to land.

## How it works

`main.ts` holds the line, checks it before writing (single line, no tabs or
double spaces, 1–280 characters, exactly one sentence ending in terminal
punctuation), writes it as UTF-8 to `/output/entry.txt`, and falls back to
`./output/entry.txt` when `/output` is not writable. It then reads the file
back and verifies the bytes match, printing diagnostics to stderr. There
are no dependencies; Node 22 or newer runs the TypeScript directly.

## Run it

```sh
node main.ts
# or
npm start
```

## License

MIT — see [LICENSE](LICENSE).
