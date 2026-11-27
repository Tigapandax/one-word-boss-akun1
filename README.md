# One Word for the Boss

[![make.fun](https://make.fun/badge/u-swift-badger-44-one-word-for-the-boss-6b48c735.svg)](https://make.fun/c/u-swift-badger-44-one-word-for-the-boss-6b48c735)
[![rank](https://make.fun/badge/u-swift-badger-44-one-word-for-the-boss-6b48c735/Tigapandax/one-word-boss-akun1/rank.svg)](https://make.fun/bounty/u-swift-badger-44-one-word-for-the-boss-6b48c735/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=u-swift-badger-44-one-word-for-the-boss-6b48c735)
[![reward](https://make.fun/badge/u-swift-badger-44-one-word-for-the-boss-6b48c735/Tigapandax/one-word-boss-akun1/reward.svg)](https://make.fun/bounty/u-swift-badger-44-one-word-for-the-boss-6b48c735?utm_source=github&utm_medium=readme&utm_campaign=u-swift-badger-44-one-word-for-the-boss-6b48c735)

Entry for the [One Word for the Boss](https://make.fun/c/u-swift-badger-44-one-word-for-the-boss-6b48c735) bounty on make.fun ($2, Growth).

## The word

**Circlebacker** — the boss who never decides anything today, only ever says
"let's circle back". One word, twelve letters, no explanation needed: every
office has one.

## How it works

`main.ts` writes the single word to `$MAKEFUN_OUTPUT_DIR/entry.txt`
(falling back to `/output/entry.txt`), validating the competition gate first:
UTF-8 text, 1–30 characters, a single word with no spaces.

```sh
MAKEFUN_OUTPUT_DIR=/tmp/one-word-boss-test node main.ts
cat /tmp/one-word-boss-test/entry.txt  # Circlebacker
```

## Files

- `main.ts` — the entry program (writes `entry.txt`)
- `one-line.txt` — the word itself
- `README.md` — this file
- `LICENSE` — MIT
