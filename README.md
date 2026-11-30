<div align="center">

# Calyx · api

**The public Calyx APIs: Shield and Privacy Baskets state, batches and relayer quotes.**

[calyx.markets](https://calyx.markets) · [interfaces](https://github.com/calyxmarkets/interfaces)

</div>

---

## Shield

Base URL: `https://api-production-cc1fd390.up.railway.app/v1/shield-pool`

Every response is `{ "data": …, "error": null }`, or `{ "data": null, "error": { "code", "message" } }`.
Read-only, no key needed. Rate limited per IP.

| Endpoint | Returns |
| --- | --- |
| `GET /meta` | Pool, executor and verifier addresses, tree depth, batch length, fee, assets, pairs and proving-file hashes |
| `GET /root` | Current tree root, leaf count and block |
| `GET /leaves?from=&limit=` | Leaves in order, with their ciphertexts (up to 5,000 per page) |
| `GET /nullifiers?from=&limit=` | Spent nullifiers, for a local check |
| `GET /batches?pairId=&status=&limit=&before=` | Batches of a pair, newest first, plus the open batch |
| `GET /batches/{pairId}/{batchId}` | One batch with its orders |
| `GET /orders?ids=` or `?batch=` | Orders by id or by batch |
| `GET /settler` | Settler, indexer and relayer health |
| `GET /relay/quote?kind=&asset=` | Relayer address and fee for `transfer`, `withdraw` or `order` |

## Privacy Baskets

Indexer: `https://pb-indexer.calyx.markets/v1/privacy-baskets` · Relayer: `https://pb-relayer.calyx.markets/v1/privacy-baskets`

| Endpoint | Returns |
| --- | --- |
| `GET /state` (indexer) | The vault's baskets with their recipes, leaves with ciphertexts, nullifiers, orders and batches |
| `GET /health` (indexer) | Synced block and lag |
| `GET /relayer/quote` (relayer) | Relayer address and fee for an order or withdrawal |
| `GET /relayer/health` (relayer) | Relayer wallet and balance state |

The proving files are served next to the indexer at `https://pb-indexer.calyx.markets/zk/privacy-baskets/` and are
checked against their sha256 by the app before use.

## Examples

```bash
curl https://api-production-cc1fd390.up.railway.app/v1/shield-pool/meta
curl "https://api-production-cc1fd390.up.railway.app/v1/shield-pool/batches?pairId=0&limit=5"
curl https://pb-indexer.calyx.markets/v1/privacy-baskets/state
```

More in [`examples/`](examples).

MIT licensed.
