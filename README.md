# gmem example — Marginfi v2

What [gmem](https://github.com/yksanjo/gmem) project memory looks like when
pointed at [Marginfi v2](https://app.marginfi.com) — a multi-asset cross-collateral
lending protocol on Solana.

Marginfi v2's on-chain program source is not currently public; the IDL ships
in their TypeScript client at
[`mrgnlabs/mrgn-ts/packages/marginfi-client-v2/src/idl/marginfi_0.1.7.json`](https://github.com/mrgnlabs/mrgn-ts/blob/main/packages/marginfi-client-v2/src/idl/marginfi_0.1.7.json).
This example pins a copy and treats the IDL as the source of truth for
auto-extracted entities.

## What's in `gmem.db`

| Kind         | Count | Source                                                                 |
|--------------|------:|------------------------------------------------------------------------|
| Program      | 2     | `gmem.ingest_anchor` on the hand-written Anchor.toml (mainnet + devnet)|
| Decision     | 4     | IDL structure + mrgn-ts client config — every entry cites its source   |
| Finding      | 2     | One pointer per publicly-disclosed audit (OtterSec, Ackee Blockchain)  |
| Integration  | 5     | Drift, Pyth, Switchboard, Wormhole, SPL Token — IDL-evidenced          |
| Instruction  | 12    | Representative subset of the 78 IDL instructions                       |

Reproduce locally:

```bash
git clone https://github.com/yksanjo/gmem-example-marginfi-v2
cd gmem-example-marginfi-v2
npm install        # installs @yksanjo/gmem from npm
npm run build      # writes gmem.db + RECALL.md
node recall.mjs "drift integration"
```

## Highlights

The IDL surfaces design choices that wouldn't show up in a generic indexer:

- **6 drift_* instructions** (`drift_deposit`, `drift_init_user`, `drift_harvest_reward`, etc.)
  → first-class Drift integration, not an external strategy adapter.
- **163 declared error codes** → flat client-discriminable error scheme, not subsystem-grouped.
- **Single-program Group/Bank model** → cross-collateralization is the architectural
  primitive, not pair-isolated lending books.

Each of these is recorded as a `Decision` with the rationale and alternatives, so
an agent loading the memory knows *why* the design exists, not just that it exists.

## What an agent sees

```text
> gmem.recall("drift integration")

[Integration] Drift Protocol v2
   Yield strategy — idle Bank liquidity is deposited into Drift via 6
   drift_* CPI instructions for additional return. Evidenced by IDL.

[Decision] Native Drift integration via dedicated instructions
   Embed Drift CPI as first-class program instructions rather than
   treating Drift as an external strategy adapter.
```

Full demo output: [`RECALL.md`](./RECALL.md).

## Companion examples

- [gmem-example-squads-v4](https://github.com/yksanjo/gmem-example-squads-v4) — multisig program example

## What this is *not*

- Not affiliated with or endorsed by mrgnlabs / Marginfi.
- Not a security review. `Finding` entries are index pointers to public audits.
- Decisions are inferences from the IDL and TS client config, citing the source
  file for each claim. Where the underlying program reasoning differs, the
  source citation lets a reviewer correct the entry.

## License

MIT.
