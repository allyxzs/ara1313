import { test } from "node:test";
import assert from "node:assert/strict";
import { explore, curiosity, validate, DEMO } from "../src/core.ts";
import { chartSvg } from "../src/grafico.ts";
test("demo map: hub, links and facts", () => {
  const r = explore({ museums: DEMO });
  assert.equal(r.count, 6); assert.equal(r.hub, "Casa das Marés");
  assert.equal(r.oldest, "Jardim de Pedra"); assert.equal(r.largest, "Jardim de Pedra");
  assert.equal(r.isolated.length, 0); assert.ok(r.links.length >= 10);
  assert.equal(r.strongest?.weight, Math.max(...r.links.map((l) => l.weight)));
});
test("curiosity rewards themes, collection and age, capped at 10", () => {
  const small = { name: "A", city: "X", themes: ["sea"], founded: 2020, collection: 0 };
  const big = { name: "B", city: "X", themes: ["sea", "maps", "craft"], founded: 1800, collection: 999999 };
  assert.ok(curiosity(big) > curiosity(small)); assert.ok(curiosity(big) <= 10);
});
test("isolated museum has degree zero", () => {
  const r = explore({ museums: [
    { name: "A", city: "X", themes: ["sea"], founded: 1900, collection: 1 },
    { name: "B", city: "Y", themes: ["rail"], founded: 1901, collection: 1 }] });
  assert.deepEqual(r.isolated.sort(), ["A", "B"]); assert.equal(r.links.length, 0);
});
test("same city alone creates a link; era boosts weight", () => {
  const r = explore({ museums: [
    { name: "A", city: "X", themes: ["sea"], founded: 1900, collection: 1 },
    { name: "B", city: "X", themes: ["rail"], founded: 1910, collection: 1 }] });
  assert.equal(r.links.length, 1); assert.equal(r.links[0].weight, 2);
});
test("validation rejects duplicates, bad years and empty themes", () => {
  assert.throws(() => validate({ museums: [] }));
  assert.throws(() => validate({ museums: [
    { name: "A", city: "X", themes: ["sea"], founded: 1900, collection: 1 },
    { name: "A", city: "Y", themes: ["rail"], founded: 1900, collection: 1 }] }));
  assert.throws(() => validate({ museums: [{ name: "A", city: "X", themes: [], founded: 1900, collection: 1 }] }));
  assert.throws(() => validate({ museums: [{ name: "A", city: "X", themes: ["sea"], founded: 3000, collection: 1 }] }));
});
test("chart is deterministic SVG with theme bars", () => {
  assert.equal(chartSvg(), chartSvg()); assert.match(chartSvg(), /photography/);
});
