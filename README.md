<div align="center">

# Calyx · api

**The public Shield API: pool state, batches, orders and relayer quotes.**

[calyx.markets](https://calyx.markets) · [interfaces](https://github.com/calyxmarkets/interfaces)

</div>

---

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

## Examples

```bash
curl https://api-production-cc1fd390.up.railway.app/v1/shield-pool/meta
curl "https://api-production-cc1fd390.up.railway.app/v1/shield-pool/batches?pairId=0&limit=5"
```

More in [`examples/`](examples).

MIT licensed.
