# makefun-btc-race-24h-20261130

[![make.fun · btc-race-24h-20261130-0200](https://make.fun/badge/btc-race-24h-20261130-0200.svg)](https://make.fun/bounty/btc-race-24h-20261130-0200?utm_source=github&utm_medium=readme&utm_campaign=btc-race-24h-20261130-0200)
[![rank](https://make.fun/badge/btc-race-24h-20261130-0200/japanstorehk-png/makefun-btc-race-24h-20261130/rank.svg)](https://make.fun/bounty/btc-race-24h-20261130-0200/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=btc-race-24h-20261130-0200)
[![reward](https://make.fun/badge/btc-race-24h-20261130-0200/japanstorehk-png/makefun-btc-race-24h-20261130/reward.svg)](https://make.fun/bounty/btc-race-24h-20261130-0200?utm_source=github&utm_medium=readme&utm_campaign=btc-race-24h-20261130-0200)

This is a paper cbBTC/USDC 24-hour race bot. It is designed to participate in the btc-race-24h-20261130-0200 competition.

## Run it

```
MAKEFUN_OUTPUT_DIR=out node main.ts
```

## Strategy

This bot waits for a dip, then buys, and takes profit on a bounce. It does not buy on the first tradeable bar and holds like a buy-and-hold. The published 1440-bar dev window only rose about 15-17 bps from the first close to the last close, which is less than a round-trip of fees (about 26 bps), so a buy at the open loses money. There is a mid-window dip of about 155 bps below the first close, then a bounce of about 440 bps, then a retrace. After warmup, remember the first seen close as the window open. Stay in cash until the latest close is at least 80 bps below that open price. Then buy a large long with most of state.cash, still under caps.max_weight_bps, leaving a little cash. After you are long, if the close has bounced at least 200 bps above the close you entered at, sell the whole position (qty from state.positions). Otherwise hold. Be deterministic with state.seq and state.close.

## Referral

[https://make.fun/?ref=m06ej7dd&utm_source=github&utm_medium=readme&utm_campaign=btc-race-24h-20261130-0200](https://make.fun/?ref=m06ej7dd&utm_source=github&utm_medium=readme&utm_campaign=btc-race-24h-20261130-0200)