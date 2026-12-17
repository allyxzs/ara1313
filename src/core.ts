// ARA 1313 Museum Explorer — connection graph + curiosities. Pure, offline.
export interface Museum { name: string; city: string; themes: string[]; founded: number; collection: number; }
export interface Link { a: string; b: string; weight: number; shared: string[]; sameCity: boolean; sameEra: boolean; }
export interface Node { name: string; city: string; degree: number; curiosity: number; themes: string[]; founded: number; collection: number; }
export interface Result {
  count: number; links: Link[]; nodes: Node[]; hub: string; isolated: string[];
  themes: { theme: string; museums: number }[]; oldest: string; largest: string; rarestTheme: string;
  strongest: Link | null; cities: { city: string; museums: number }[];
}
export const REFERENCE_YEAR = 2026;
export const DEMO: Museum[] = [
  {
    "name": "Casa das Marés",
    "city": "Porto Azul",
    "themes": [
      "sea",
      "craft",
      "photography"
    ],
    "founded": 1912,
    "collection": 42000
  },
  {
    "name": "Museu do Trilho",
    "city": "Serra Alta",
    "themes": [
      "rail",
      "photography",
      "industry"
    ],
    "founded": 1935,
    "collection": 18000
  },
  {
    "name": "Oficina da Memória",
    "city": "Porto Azul",
    "themes": [
      "craft",
      "oral-history",
      "industry"
    ],
    "founded": 1928,
    "collection": 9500
  },
  {
    "name": "Jardim de Pedra",
    "city": "Vale Seco",
    "themes": [
      "geology",
      "sea",
      "botany"
    ],
    "founded": 1897,
    "collection": 61000
  },
  {
    "name": "Arquivo do Vento",
    "city": "Serra Alta",
    "themes": [
      "aviation",
      "photography",
      "maps"
    ],
    "founded": 1951,
    "collection": 7300
  },
  {
    "name": "Casa do Farol",
    "city": "Porto Azul",
    "themes": [
      "sea",
      "maps",
      "oral-history"
    ],
    "founded": 1905,
    "collection": 26000
  }
];
const round1 = (v: number): number => Math.round(v * 10) / 10;
export function validate(input: unknown): Museum[] {
  const list = Array.isArray(input) ? input : (input as { museums?: unknown })?.museums;
  if (!Array.isArray(list) || list.length === 0) throw new Error("expected {museums:[...]} with at least one museum");
  const seen = new Set<string>();
  return list.map((raw, i) => {
    const m = raw as Museum;
    if (!m || typeof m.name !== "string" || !m.name.trim()) throw new Error(`museum ${i}: name required`);
    if (seen.has(m.name)) throw new Error(`duplicate museum: ${m.name}`);
    seen.add(m.name);
    if (typeof m.city !== "string" || !m.city.trim()) throw new Error(`${m.name}: city required`);
    if (!Array.isArray(m.themes) || m.themes.length === 0 || m.themes.some((t) => typeof t !== "string" || !t.trim()))
      throw new Error(`${m.name}: themes must be a non-empty string list`);
    if (!Number.isInteger(m.founded) || m.founded < 1000 || m.founded > REFERENCE_YEAR)
      throw new Error(`${m.name}: founded must be a year up to ${REFERENCE_YEAR}`);
    if (typeof m.collection !== "number" || !(m.collection >= 0)) throw new Error(`${m.name}: collection must be >= 0`);
    return { name: m.name, city: m.city, themes: [...new Set(m.themes.map((t) => t.trim().toLowerCase()))].sort(),
             founded: m.founded, collection: m.collection };
  });
}
export function curiosity(m: Museum): number {
  const v = 2 + m.themes.length * 1.2 + Math.min(3, m.collection / 20000) + Math.min(2, (REFERENCE_YEAR - m.founded) / 100);
  return round1(Math.min(10, v));
}
export function explore(input: unknown): Result {
  const ms = validate(input);
  const links: Link[] = []; const degree = new Map<string, number>(ms.map((m) => [m.name, 0]));
  for (let i = 0; i < ms.length; i++) for (let j = i + 1; j < ms.length; j++) {
    const a = ms[i], b = ms[j];
    const shared = a.themes.filter((t) => b.themes.includes(t)).sort();
    const sameCity = a.city === b.city, sameEra = Math.abs(a.founded - b.founded) <= 25;
    const weight = shared.length * 2 + (sameCity ? 1 : 0) + (sameEra ? 1 : 0);
    if (weight > 0 && (shared.length > 0 || sameCity)) {
      links.push({ a: a.name, b: b.name, weight, shared, sameCity, sameEra });
      degree.set(a.name, (degree.get(a.name) ?? 0) + 1); degree.set(b.name, (degree.get(b.name) ?? 0) + 1);
    }
  }
  links.sort((x, y) => y.weight - x.weight || x.a.localeCompare(y.a) || x.b.localeCompare(y.b));
  const nodes: Node[] = ms.map((m) => ({ name: m.name, city: m.city, degree: degree.get(m.name) ?? 0,
    curiosity: curiosity(m), themes: m.themes, founded: m.founded, collection: m.collection }))
    .sort((x, y) => y.degree - x.degree || y.curiosity - x.curiosity || x.name.localeCompare(y.name));
  const countBy = (vals: string[]) => { const c = new Map<string, number>();
    for (const v of vals) c.set(v, (c.get(v) ?? 0) + 1); return c; };
  const themeCounts = countBy(ms.flatMap((m) => m.themes));
  const themes = [...themeCounts].map(([theme, museums]) => ({ theme, museums }))
    .sort((x, y) => y.museums - x.museums || x.theme.localeCompare(y.theme));
  const cities = [...countBy(ms.map((m) => m.city))].map(([city, museums]) => ({ city, museums }))
    .sort((x, y) => y.museums - x.museums || x.city.localeCompare(y.city));
  const byFounded = [...ms].sort((x, y) => x.founded - y.founded || x.name.localeCompare(y.name));
  const byCollection = [...ms].sort((x, y) => y.collection - x.collection || x.name.localeCompare(y.name));
  return { count: ms.length, links, nodes, hub: nodes[0].name,
    isolated: nodes.filter((n) => n.degree === 0).map((n) => n.name), themes, cities,
    oldest: byFounded[0].name, largest: byCollection[0].name,
    rarestTheme: themes.length ? [...themes].sort((x, y) => x.museums - y.museums || x.theme.localeCompare(y.theme))[0].theme : "",
    strongest: links[0] ?? null };
}
