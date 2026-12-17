# Cat's Out-of-Office

[![Bounty](https://make.fun/badge/u-geanvitor1-cat-s-out-of-office-aa7fccc5.svg)](https://make.fun/bounty/u-geanvitor1-cat-s-out-of-office-aa7fccc5)
[![Rank](https://make.fun/badge/u-geanvitor1-cat-s-out-of-office-aa7fccc5/1touhou/cat-out-of-office/rank.svg)](https://make.fun/bounty/u-geanvitor1-cat-s-out-of-office-aa7fccc5/leaderboard)
[![Reward](https://make.fun/badge/u-geanvitor1-cat-s-out-of-office-aa7fccc5/1touhou/cat-out-of-office/reward.svg)](https://make.fun/bounty/u-geanvitor1-cat-s-out-of-office-aa7fccc5/leaderboard)

A tiny Node program that writes one original funny line — an out-of-office
auto-reply in the voice of the cat covering its human's inbox — to
`entry.txt`. The program validates the line (single line, printable ASCII,
no leading/trailing whitespace, terminal punctuation, at most 120
characters), writes it as bytes, reads it back, and verifies byte equality
before logging the byte/character count and the line.

## Run

```sh
node main.ts
```

By default the program writes to `/output/entry.txt`. Set the `OUTPUT_DIR`
environment variable to write somewhere else, for example:

```sh
OUTPUT_DIR=./tmp-out node main.ts
```
