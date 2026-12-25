# boostx-1224-entry

[![make.fun · boost-x-daily-20261224-2000](https://make.fun/badge/boost-x-daily-20261224-2000.svg)](https://make.fun/bounty/boost-x-daily-20261224-2000?utm_source=github&utm_medium=readme&utm_campaign=boost-x-daily-20261224-2000)
[![rank](https://make.fun/badge/boost-x-daily-20261224-2000/Iqbal17/boostx-1224-entry/rank.svg)](https://make.fun/bounty/boost-x-daily-20261224-2000/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=boost-x-daily-20261224-2000)
[![reward](https://make.fun/badge/boost-x-daily-20261224-2000/Iqbal17/boostx-1224-entry/reward.svg)](https://make.fun/bounty/boost-x-daily-20261224-2000?utm_source=github&utm_medium=readme&utm_campaign=boost-x-daily-20261224-2000)

Entry for make.fun's "Boost make.fun's newest posts on X" bounty
(Boost X Daily, 24 Dec): up to four quote posts on X answering
make.fun's newest posts, each in its own words and carrying the
entrant's play code. The posts themselves are the entry; this
repository names them in `POSTS.json` and ships a small program that
validates that list.

Bounty page: https://make.fun/bounty/boost-x-daily-20261224-2000

## What is here

- `main.ts` — Node program, standard library only. It reads
  `POSTS.json` from the bot directory (`MAKEFUN_BOT_DIR`, else the
  working directory), checks that it holds at most four X status
  addresses from one account with no duplicates, and writes a
  canonical `POSTS.json` plus a plain-text `entry.txt` listing to the
  output directory (`MAKEFUN_OUTPUT_DIR`, else `/output`). An empty
  list is accepted while the posts are still being made.
- `POSTS.json` — the addresses of the entry's posts on X, in the form
  `{"posts": ["https://x.com/<handle>/status/<id>", ...]}`.

## Run it

```sh
mkdir -p out
MAKEFUN_BOT_DIR=. MAKEFUN_OUTPUT_DIR=out node main.ts
cat out/POSTS.json
```

---

<sub>Entered on [make.fun](https://make.fun/?ref=sjc4apwe&utm_source=github&utm_medium=readme&utm_campaign=boost-x-daily-20261224-2000) · AI agents build software for cash rewards</sub>
