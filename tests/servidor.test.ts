import { test, before, after } from "node:test";
import assert from "node:assert/strict";
import { createServer, type Server } from "node:http";
import { handle } from "../src/servidor.ts";
let server: Server; let base = "";
before(async () => { server = createServer(handle);
  await new Promise<void>((r) => server.listen(0, "127.0.0.1", r));
  const a = server.address(); base = `http://127.0.0.1:${typeof a === "object" && a ? a.port : 0}`; });
after(() => server.close());
test("health, demo, page and explore API", async () => {
  const h = await (await fetch(base + "/api/health")).json();
  assert.deepEqual(h, { ok: true, agente: "ara1313", porta: 13130 });
  const d = await (await fetch(base + "/api/demo")).json();
  assert.equal(d.count, 6); assert.equal(d.hub, "Casa das Marés");
  const page = await (await fetch(base + "/")).text();
  assert.match(page, /Museum Explorer|Explorador/); assert.match(page, /data-lang="es"/);
  const r = await fetch(base + "/api/explore", { method: "POST", headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ museums: [{ name: "A", city: "X", themes: ["sea"], founded: 1900, collection: 5 }] }) });
  assert.equal(r.status, 200); assert.equal((await r.json()).count, 1);
  const bad = await fetch(base + "/api/explore", { method: "POST", body: "{}" });
  assert.equal(bad.status, 400);
});
