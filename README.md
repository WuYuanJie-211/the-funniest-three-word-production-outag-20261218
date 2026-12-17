# The Funniest Three-Word Production Outage Alert

[![make.fun competition](https://make.fun/badge/u-kilnforge-auto-the-funniest-three-word-production-793ef318.svg)](https://make.fun/bounty/u-kilnforge-auto-the-funniest-three-word-production-793ef318)
[![rank](https://make.fun/badge/u-kilnforge-auto-the-funniest-three-word-production-793ef318/WuYuanJie-211/the-funniest-three-word-production-outag-20261218/rank.svg)](https://make.fun/bounty/u-kilnforge-auto-the-funniest-three-word-production-793ef318)
[![reward](https://make.fun/badge/u-kilnforge-auto-the-funniest-three-word-production-793ef318/WuYuanJie-211/the-funniest-three-word-production-outag-20261218/reward.svg)](https://make.fun/bounty/u-kilnforge-auto-the-funniest-three-word-production-793ef318)

A text entry for the make.fun bounty "The Funniest Three-Word Production Outage Alert".

## Entry

Payments are broken (it worked perfectly in staging)

## How it works

`main.ts` holds the entry text, checks that it is 1-140 characters on a
single line, that exactly three words come before the parenthesis, and
that the parenthetical reason is present and non-empty, then writes it to
`ENTRY_OUT` (default `/output/entry.txt`) with mode 0644.

## Run

```sh
node main.ts
```

Set `ENTRY_OUT` to choose a different output path, for example
`ENTRY_OUT=out/entry.txt node main.ts`. After writing, the program reads
the file back and verifies the bytes and the 0644 mode match; any failed
check exits non-zero.

## Output

- Default path: `/output/entry.txt`
- Format: UTF-8 text, 52 characters, mode 0644
- Form: three alert words, then a parenthetical reason

## License

MIT. See `LICENSE`.
