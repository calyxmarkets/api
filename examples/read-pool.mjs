// node examples/read-pool.mjs   (Node 18+)
const API = "https://api-production-cc1fd390.up.railway.app/v1/shield-pool";
const get = async (p) => (await (await fetch(API + p)).json()).data;

const meta = await get("/meta");
console.log("pool", meta.pool, "fee", meta.feeBps / 100 + "%", "batch", meta.batchSeconds + "s");
const root = await get("/root");
console.log("root", root.root, "leaves", root.leafCount);
const { current } = await get("/batches?pairId=0&limit=1");
console.log("open batch", current.batchId, "closes", new Date(current.endsAt * 1000).toISOString());
