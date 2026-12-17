// Deterministic SVG: museums per theme (demo data).
import { explore, DEMO } from "./core.ts";
const esc = (s: string): string => s.replace(/&/g, "&amp;").replace(/</g, "&lt;");
export function chartSvg(): string {
  const r = explore({ museums: DEMO });
  const max = Math.max(...r.themes.map((t) => t.museums));
  const rows = r.themes.map((t, i) => {
    const y = 70 + i * 34, wdt = Math.round((t.museums / max) * 420);
    return `<text x="24" y="${y + 16}" fill="#d9f99d" font-family="sans-serif" font-size="15">${esc(t.theme)}</text>` +
      `<rect x="190" y="${y}" width="${wdt}" height="20" rx="10" fill="#a3e635"/>` +
      `<text x="${202 + wdt}" y="${y + 16}" fill="#f8fafc" font-family="sans-serif" font-size="15" font-weight="700">${t.museums}</text>`;
  }).join("\n");
  const h = 90 + r.themes.length * 34;
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 720 ${h}" role="img" aria-label="Museums per theme">\n` +
    `<rect width="720" height="${h}" rx="24" fill="#0a1206"/>\n` +
    `<text x="24" y="42" fill="#f8fafc" font-family="sans-serif" font-size="22" font-weight="800">ARA 1313 · Museums per theme (demo)</text>\n${rows}\n</svg>\n`;
}
