# BUILD.md — makefun-bitcoin-price-call-20261205 (rebuild)

Competition: `u-azazex-bitcoin-price-call-one-number-one-case-95e06b78`
("Bitcoin Price Call: One Number, One Case", $2 winner-takes-all,
deadline 2026-12-05T13:49:48Z, bundle required).

## Why a rebuild

The first build session started 2026-12-04T02:55:09Z, eight minutes before
the competition opened (2026-12-04T03:03:00Z), so the kit bundler refuses
that session (`thinking_in_window`). This rebuild was done entirely in a
fresh session that began after the opening, and `main.ts` was written from
scratch in that session.

## Approach

1. Read the kit's `RULES.txt` and `competition.yaml` first. The entry is a
   program/v1 competition: the program runs in a sandbox with no network
   and writes one text (1–280 chars) to `/output/entry.txt`
   (`$MAKEFUN_OUTPUT_DIR/entry.txt` when set). A house judge then compares
   entries pairwise on definiteness, concrete reasoning, the path from
   evidence to the number, and risk handling.
2. Checked fresh market data on 2026-12-04 ~04:55 UTC (multiple public
   price sources) before writing the forecast — see "Market context".
3. `main.ts` is a fixed-string program: Node 22 built-ins only
   (`node:fs`, `node:path`), no network, no randomness, no clock reads.
   It validates the forecast is 1–280 characters, creates the output
   directory, and writes `entry.txt`.
4. Ran `main.ts` twice locally; the two `entry.txt` outputs are
   byte-identical (`cmp` clean), 275 bytes.

## Market context (2026-12-04 ~04:55 UTC)

- BTC trading ~$52,300–$53,200, down ~11–12% in 24h on ~$118B volume.
- 3 Dec daily candle: open $58,935, high $59,640, low $50,855, close
  $52,853 — a crash from ~$59,400 to ~$50,730–$50,855 intraday.
- Driver: US quantum-encryption warnings / quantum-scare headlines;
  ~$1.9B of longs liquidated in 24h, ~$2.64B total liquidations.
- Levels: support $50,855 (3 Dec low); resistance $54,000–$55,000
  (breakdown zone; 4 Dec intraday high ~$53,637).
- Call: after a leverage flush of that size, basing near $52,800 with
  ~33 hours to the target hour supports a partial retracement toward
  the breakdown zone rather than a fresh leg down — hence $54,300,
  just inside the resistance zone. Wrong if $50,855 support breaks
  and panic selling resumes.

## Forecast (275 characters)

> BTC/USD $54,300 at 21:00 WIB, 5 Dec 2026. The quantum-scare crash from $59,400 to $50,855 (-12%, $1.9B longs liquidated) flushed leverage; BTC basing near $52,800 should retrace to the $54,000-$55,000 breakdown zone. Wrong if $50,855 support breaks and panic selling resumes.

## Files

- `main.ts` — entrypoint (written from scratch in this session).
- `LICENSE` — MIT, unchanged.
- `.makefun/owner.json` — wallet claim file, unchanged.
- `README.md` — repo readme, unchanged.

## Verification

- `node main.ts` twice → both runs wrote 275 characters to
  `/output/entry.txt`; `cmp` of the two outputs: identical.
- Forecast length 275 ≤ 280, non-empty, single price number, names the
  target hour (21:00 WIB, 5 Dec 2026), the key levels, and the
  invalidation condition.
- 2026-12-04 revision (comment-only): header in `main.ts` now documents
  the forecast approach and an inline comment notes the retracement
  target; two re-runs produce output byte-identical to the prior
  `entry.txt` (sha256 b9bf2495…, 275 bytes).
