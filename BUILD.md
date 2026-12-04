# BUILD.md — makefun-bitcoin-price-call-20261205

Competition: `u-azazex-bitcoin-price-call-one-number-one-case-95e06b78`
("Bitcoin Price Call: One Number, One Case", $2 winner-takes-all,
deadline 2026-12-05T13:49:48Z). Built in a single recorded Muse session
started after the competition opened (2026-12-04T03:03:00Z).

## The forecast (277 characters, 279 bytes)

> BTC/USD $54,050 at 21:00 WIB (14:00 UTC), 5 Dec 2026. The quantum-scare
> crash ran $59,400→$50,730; daily RSI 19 is deeply oversold, so a
> short-covering bounce is due. A 38% retracement of the plunge gives
> $54,050, just under $54,759 resistance. Wrong if $51,176 support breaks.

## Market data it is based on (checked 4 Dec 2026, ~02:55 UTC / 10:55 CST)

- BTC ~$52,700 (CoinGlass $52,368.5 at 10:15 CST; Coinbase $52,748 at
  00:11 UTC; Finnhub $51,932.68 at 02:43 UTC), down ~11–12% in 24h.
- The crash: previous close ~$59,372, intraday low $50,730–$50,823 —
  the lowest since August 2024. 24h range $50,730–$59,565.
- Driver: US quantum-encryption warnings — eight tech giants backed
  faster post-quantum migration — wiped ~$200B off crypto market cap,
  liquidations topped $2.64B, exchange inflows rose to 67,848 BTC.
- Levels (Borearis, 4 Dec): pivot $52,024, support $51,176 / $50,671,
  resistance $54,759. Daily RSI 19 (deeply oversold), price below its
  20-day average ($60,834) and below the lower Bollinger band ($55,578).
- Macro ahead: US November nonfarm payrolls land 4 Dec 21:30 UTC
  (expected 86k vs 165k prior) — a volatility event before the target hour.

Sources: CoinGlass, Coinbase, Finnhub, Borearis (via web search,
4 Dec 2026).

## Why this number

- **$54,050 is a 38.2% Fibonacci retracement** of the $59,400 → $50,730
  plunge ($50,730 + 0.382 × $8,670 ≈ $54,042, rounded to $54,050).
  It is a concrete, checkable derivation from the named crash, not a
  round-number guess.
- **Direction — a bounce, not a new low:** RSI 19 is extreme oversold
  territory and the crash was news-driven (quantum scare), which
  typically mean-reverts faster than a fundamentals-driven selloff.
  Short covering after a −12% day usually carries price part-way back
  before the trend resumes.
- **Why not higher:** $54,759 is the first intraday resistance and the
  lower Bollinger band sits at $55,578; the downtrend is intact, so a
  full retracement to $56k+ in ~27 hours is unlikely. $54,050 stops
  just under resistance, which is where a bounce stalls.
- **Risk handling:** the entry names its invalidation — a break of
  $51,176 support (then $50,700) would mean the bounce thesis is wrong
  and new lows follow instead.

## How it was built

- `main.ts` (Node 22, standard library only) holds the forecast as a
  fixed string and writes it byte-for-byte to
  `$MAKEFUN_OUTPUT_DIR/entry.txt` (default `/output/entry.txt`). No
  network, no randomness, no clock — deterministic. It reads the file
  back, verifies it matches, and fails if the text is outside 1–280
  characters.
- Validated locally: two runs with `MAKEFUN_OUTPUT_DIR` produce
  byte-identical `entry.txt` (277 chars / 279 bytes).
- `LICENSE` is MIT. `.makefun/owner.json` names the entry wallet.
  `README.md` follows the requirements' readme_template.
