import { test } from "node:test";
import assert from "node:assert/strict";
import { readFileSync, existsSync } from "node:fs";
import { I18N, PAGE } from "../src/pagina.ts";
test("three dictionaries with identical key sets", () => {
  const keys = Object.keys(I18N.en).sort();
  assert.deepEqual(Object.keys(I18N.pt).sort(), keys);
  assert.deepEqual(Object.keys(I18N.es).sort(), keys);
  for (const lang of ["en", "pt", "es"]) for (const k of keys) assert.ok(I18N[lang][k].length > 0, `${lang}.${k}`);
});
test("page has selector, localStorage preference and EN default", () => {
  for (const s of ['data-lang="en"', 'data-lang="pt"', 'data-lang="es"', "ara1313-lang", "localStorage", 'lang="en"'])
    assert.ok(PAGE.includes(s), s);
});
test("three READMEs exist and link each other", () => {
  for (const f of ["README.md", "README.pt-BR.md", "README.es.md"]) {
    assert.ok(existsSync(f), f);
    const txt = readFileSync(f, "utf8");
    for (const link of ["README.md", "README.pt-BR.md", "README.es.md", "assets/demo.gif"])
      assert.ok(txt.includes(link), `${f} -> ${link}`);
  }
});
