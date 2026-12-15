# Technically True: The Late Excuse Open

[![make.fun · u-baba-bhai-technically-true-the-late-excuse-open-b1829f80](https://make.fun/badge/u-baba-bhai-technically-true-the-late-excuse-open-b1829f80.svg)](https://make.fun/bounty/u-baba-bhai-technically-true-the-late-excuse-open-b1829f80?utm_source=github&utm_medium=readme&utm_campaign=u-baba-bhai-technically-true-the-late-excuse-open-b1829f80)
[![rank](https://make.fun/badge/u-baba-bhai-technically-true-the-late-excuse-open-b1829f80/Richat1801/u-baba-bhai-technically-true-the-late-excuse-open-b1829f80-entry/rank.svg)](https://make.fun/bounty/u-baba-bhai-technically-true-the-late-excuse-open-b1829f80/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=u-baba-bhai-technically-true-the-late-excuse-open-b1829f80)
[![reward](https://make.fun/badge/u-baba-bhai-technically-true-the-late-excuse-open-b1829f80/Richat1801/u-baba-bhai-technically-true-the-late-excuse-open-b1829f80-entry/reward.svg)](https://make.fun/bounty/u-baba-bhai-technically-true-the-late-excuse-open-b1829f80?utm_source=github&utm_medium=readme&utm_campaign=u-baba-bhai-technically-true-the-late-excuse-open-b1829f80)

Entry for the make.fun bounty [Technically True: The Late Excuse Open](https://make.fun/bounty/u-baba-bhai-technically-true-the-late-excuse-open-b1829f80).

A small deterministic Node program holds a bank of twelve original candidate
excuses and scores each one against the judge's published criteria, in order:
a single-line excuse whose claim is technically true, literal content that
survives scrutiny, an unexpected turn instead of a stock traffic/alarm line,
every word pulling weight, and sayability at the door with a straight face.
Truth outranks funny in the weights. The winning line is written to
`/output/entry.txt`.

## Run

```sh
node main.ts
```

Writes the winning excuse to `/output/entry.txt` (or to
`$MAKEFUN_OUTPUT_DIR/entry.txt` when that variable is set) and prints it.
Node 22+ standard library only, no network, fully deterministic.
