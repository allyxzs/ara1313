#!/usr/bin/env node
// ARA 1313 Museum Explorer CLI: demo | explore <file.json> | grafico | serve | --version [--lang en|pt|es]
import { readFileSync } from "node:fs";
import { explore, DEMO, type Result } from "./core.ts";
import { chartSvg } from "./grafico.ts";
import { serve } from "./servidor.ts";
const args = process.argv.slice(2);
const li = args.indexOf("--lang"); const lang = li >= 0 ? args[li + 1] : "en";
const TITLES: Record<string, string> = {
  en: "ARA 1313 — Museum Explorer (demo, 2026-12-17)",
  pt: "ARA 1313 — Explorador de Museus (demo, 2026-12-17)",
  es: "ARA 1313 — Explorador de Museos (demo, 2026-12-17)" };
function show(r: Result): void {
  console.log(TITLES[lang] ?? TITLES.en);
  for (const n of r.nodes)
    console.log(`- ${n.name.padEnd(20)} degree ${n.degree} curiosity ${n.curiosity.toFixed(1)} ${n.city} ${n.founded} [${n.themes.join(", ")}]`);
  for (const l of r.links.slice(0, 5))
    console.log(`  link ${l.a} <-> ${l.b} weight ${l.weight} shared [${l.shared.join(", ")}]`);
  console.log(`${r.count} museums · ${r.links.length} connections · hub ${r.hub} · oldest ${r.oldest} · largest ${r.largest} · rarest theme ${r.rarestTheme} · isolated ${r.isolated.join(", ") || "none"}`);
}
const cmd = args[0] ?? "demo";
try {
  if (cmd === "--version" || cmd === "version") console.log("ara1313 1.0.0");
  else if (cmd === "demo") show(explore({ museums: DEMO }));
  else if (cmd === "explore" || cmd === "explorar") {
    if (!args[1]) throw new Error("usage: ara1313 explore exemplo/museus.json");
    show(explore(JSON.parse(readFileSync(args[1], "utf8"))));
  } else if (cmd === "grafico") process.stdout.write(chartSvg());
  else if (cmd === "serve") serve();
  else { console.error("commands: demo | explore <file.json> | grafico | serve | --version [--lang en|pt|es]"); process.exit(2); }
} catch (e) { console.error(`error: ${(e as Error).message}`); process.exit(1); }
