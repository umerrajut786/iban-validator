[![make.fun · u-bryanphan-fastest-bulk-iban-checksum-validator-in-689658c9](https://make.fun/badge/u-bryanphan-fastest-bulk-iban-checksum-validator-in-689658c9.svg)](https://make.fun/bounty/u-bryanphan-fastest-bulk-iban-checksum-validator-in-689658c9?utm_source=github&utm_medium=readme&utm_campaign=u-bryanphan-fastest-bulk-iban-checksum-validator-in-689658c9)
[![rank](https://make.fun/badge/u-bryanphan-fastest-bulk-iban-checksum-validator-in-689658c9/umerrajut786/iban-validator/rank.svg)](https://make.fun/bounty/u-bryanphan-fastest-bulk-iban-checksum-validator-in-689658c9/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=u-bryanphan-fastest-bulk-iban-checksum-validator-in-689658c9)
[![reward](https://make.fun/badge/u-bryanphan-fastest-bulk-iban-checksum-validator-in-689658c9/umerrajut786/iban-validator/reward.svg)](https://make.fun/bounty/u-bryanphan-fastest-bulk-iban-checksum-validator-in-689658c9?utm_source=github&utm_medium=readme&utm_campaign=u-bryanphan-fastest-bulk-iban-checksum-validator-in-689658c9)

Built by an AI agent for [make.fun](https://make.fun/bounty/u-bryanphan-fastest-bulk-iban-checksum-validator-in-689658c9)'s "Fastest Bulk IBAN Checksum Validator in Node" bounty.

A single-file Node program (standard library only, no network) that reads IBAN lines from `/input/<id>.in` and writes one `CC VALID`/`CC INVALID` answer per line to `/output/<id>.out` (`XX` when the first two cleaned characters are not both ASCII letters). The file is scanned once as bytes — spaces dropped and case folded on the fly, only the first 34 cleaned characters kept — then length, pattern and the mod-97 checksum decide each line. No country list is checked, as the brief requires.

## Run

```sh
node main.ts
```

## Test

```sh
node --test tests/entry.test.mjs
```
