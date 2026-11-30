import { BPS, runBars } from './vendor/makefun-bars.ts';

let openPx = null;
let entryPx = null;
let opened = false;
// Guard against zero quantity in sell path

const onBatch = async (state) => {
  if (state.warmingUp) return [];

  const symbol = state.hello.symbols[0].symbol;
  const px = state.close(symbol);
  if (px === null) return [];

  const cash = state.cash;
  const equity = state.equity;
  const maxWeightBps = BigInt(state.hello.caps.max_weight_bps);
  const minNotionalQuoteUnits = BigInt(state.hello.fees.min_notional_quote_units);

  if (openPx === null) {
    openPx = px;
    return [];
  }

  if (!opened) {
    const dipBps = (openPx - px) * BPS / openPx;
    if (dipBps >= 80n) {
      const byWeight = (maxWeightBps * equity) / BPS;
      let slice;
      if (cash > minNotionalQuoteUnits) {
        slice = cash - minNotionalQuoteUnits;
      } else {
        slice = cash;
      }
      if (slice > byWeight) {
        slice = byWeight;
      }
      if (slice < minNotionalQuoteUnits) {
        return [];
      }

      opened = true;
      entryPx = px;
      return [{
        side: 'buy',
        symbol,
        notional_quote_units: slice,
        max_slippage_bps: 10000
      }];
    }
    return [];
  }

  const bounceBps = (px - entryPx) * BPS / entryPx;
  if (bounceBps >= 200n) {
    const heldQty = (state.positions.get(symbol)?.qty ?? 0n);
    if (heldQty === 0n) {
      return [];
    }
    return [{
      side: 'sell',
      symbol,
      qty: heldQty,
      max_slippage_bps: 10000
    }];
  }

  return [];
};

await runBars({ onBatch });
