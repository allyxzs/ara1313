// Trilingual room-map page (EN default, PT, ES). Dictionary exported for tests.
export const I18N: Record<string, Record<string, string>> = {
 "en": {
  "title": "Museum Explorer",
  "subtitle": "A room map of museums: follow shared themes, cities and eras, spot the hub and collect curiosities — private and offline.",
  "map": "Room map",
  "links": "Strongest connections",
  "ranking": "Museums by connections",
  "try": "Explore your museums",
  "tryhint": "Paste JSON like the example ({'museums':[...]}) and map it locally.",
  "run": "Explore",
  "limits": "Honest limits: a local organizer over data you provide. Curiosity is a playful heuristic, not a ranking of cultural value; it does not replace museum catalogues or curators.",
  "museums": "museums",
  "connections": "connections",
  "hub": "hub",
  "degree": "degree",
  "curiosity": "curiosity",
  "oldest": "oldest",
  "largest": "largest collection",
  "rarest": "rarest theme",
  "isolated": "isolated",
  "none": "none",
  "weight": "weight",
  "shared": "shared",
  "samecity": "same city",
  "sameera": "same era",
  "ok": "Map updated.",
  "err": "Invalid JSON or museum data.",
  "founded": "founded",
  "pieces": "pieces"
 },
 "pt": {
  "title": "Explorador de Museus",
  "subtitle": "Um mapa de salas de museus: siga temas, cidades e épocas em comum, ache o centro e colecione curiosidades — privado e offline.",
  "map": "Mapa de salas",
  "links": "Conexões mais fortes",
  "ranking": "Museus por conexões",
  "try": "Explore seus museus",
  "tryhint": "Cole JSON como o exemplo ({'museums':[...]}) e mapeie localmente.",
  "run": "Explorar",
  "limits": "Limites honestos: organizador local sobre dados que você fornece. A curiosidade é uma heurística lúdica, não um ranking de valor cultural; não substitui catálogos nem curadores.",
  "museums": "museus",
  "connections": "conexões",
  "hub": "centro",
  "degree": "grau",
  "curiosity": "curiosidade",
  "oldest": "mais antigo",
  "largest": "maior acervo",
  "rarest": "tema mais raro",
  "isolated": "isolados",
  "none": "nenhum",
  "weight": "peso",
  "shared": "em comum",
  "samecity": "mesma cidade",
  "sameera": "mesma época",
  "ok": "Mapa atualizado.",
  "err": "JSON ou dados de museus inválidos.",
  "founded": "fundado em",
  "pieces": "peças"
 },
 "es": {
  "title": "Explorador de Museos",
  "subtitle": "Un mapa de salas de museos: sigue temas, ciudades y épocas en común, encuentra el centro y colecciona curiosidades — privado y sin conexión.",
  "map": "Mapa de salas",
  "links": "Conexiones más fuertes",
  "ranking": "Museos por conexiones",
  "try": "Explora tus museos",
  "tryhint": "Pega JSON como el ejemplo ({'museums':[...]}) y mapéalo localmente.",
  "run": "Explorar",
  "limits": "Límites honestos: organizador local sobre datos que aportas. La curiosidad es una heurística lúdica, no un ranking de valor cultural; no sustituye catálogos ni curadores.",
  "museums": "museos",
  "connections": "conexiones",
  "hub": "centro",
  "degree": "grado",
  "curiosity": "curiosidad",
  "oldest": "más antiguo",
  "largest": "mayor colección",
  "rarest": "tema más raro",
  "isolated": "aislados",
  "none": "ninguno",
  "weight": "peso",
  "shared": "en común",
  "samecity": "misma ciudad",
  "sameera": "misma época",
  "ok": "Mapa actualizado.",
  "err": "JSON o datos de museos no válidos.",
  "founded": "fundado en",
  "pieces": "piezas"
 }
};
export const PAGE = `<!doctype html>
<html lang="en"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1">
<title>ARA 1313 — Museum Explorer</title><style>
*{box-sizing:border-box}body{margin:0;font-family:system-ui,sans-serif;background:radial-gradient(900px 500px at 8% -10%,#365314,transparent),radial-gradient(800px 500px at 112% 112%,#164e63,transparent),#0a1206;color:#f7fee7}
.wrap{max-width:1180px;margin:auto;padding:22px}header{display:flex;flex-wrap:wrap;gap:14px;align-items:center;justify-content:space-between}
.pill{display:inline-flex;flex-wrap:wrap;gap:6px;background:rgba(255,255,255,.08);border:1px solid rgba(255,255,255,.16);border-radius:999px;padding:6px;backdrop-filter:blur(12px)}
.pill button{border:0;border-radius:999px;padding:8px 16px;background:transparent;color:#ecfccb;font-weight:700;cursor:pointer}
.pill button.on{background:linear-gradient(90deg,#a3e635,#22d3ee);color:#1a2e05}
h1{font-size:clamp(30px,5vw,54px);margin:18px 0 4px}.sub{color:#d9f99d;max-width:760px;line-height:1.55}
.stats{display:grid;grid-template-columns:repeat(auto-fit,minmax(160px,1fr));gap:14px;margin-top:18px}
.stat{background:rgba(255,255,255,.07);border:1px solid rgba(163,230,53,.35);border-radius:24px;padding:18px;backdrop-filter:blur(14px)}
.stat b{font-size:42px;display:block;color:#a3e635}.stat span{color:#d9f99d}
.card{background:rgba(255,255,255,.07);border:1px solid rgba(255,255,255,.14);border-radius:26px;padding:22px;backdrop-filter:blur(14px);margin-top:18px}
.rooms{display:grid;grid-template-columns:repeat(auto-fit,minmax(220px,1fr));gap:14px}
.room{border:2px solid rgba(163,230,53,.45);border-radius:18px;padding:16px;background:linear-gradient(160deg,rgba(163,230,53,.14),rgba(34,211,238,.08));cursor:pointer}
.room.sel{border-color:#a3e635;box-shadow:0 0 22px rgba(163,230,53,.45)}
.room b{font-size:34px;color:#a3e635;display:block}
.chip{display:inline-block;border:1px solid rgba(163,230,53,.5);border-radius:999px;padding:2px 10px;margin:3px 3px 0 0;font-size:13px}
.row{display:flex;flex-wrap:wrap;gap:10px;justify-content:space-between;padding:13px 16px;border-radius:16px;background:rgba(255,255,255,.06);margin-top:10px}
textarea{width:100%;min-height:130px;border-radius:16px;border:1px solid rgba(255,255,255,.2);background:#0d1807;color:#f7fee7;padding:14px;font-family:monospace}
.btn{border:0;border-radius:999px;padding:12px 24px;font-weight:800;background:linear-gradient(90deg,#a3e635,#22d3ee);color:#1a2e05;cursor:pointer;margin-top:12px}
.note{color:#bef264;font-size:14px;line-height:1.55;margin-top:16px}
</style></head><body><div class="wrap">
<header><div class="pill"><strong style="padding:8px 10px">ARA 1313</strong></div>
<nav class="pill"><button data-lang="en">EN</button><button data-lang="pt">PT</button><button data-lang="es">ES</button></nav></header>
<h1 data-i18n="title"></h1><p class="sub" data-i18n="subtitle"></p>
<section class="stats" id="stats"></section>
<section class="card"><h2 data-i18n="map"></h2><div class="rooms" id="rooms"></div></section>
<section class="card"><h2 data-i18n="links"></h2><div id="links"></div>
<h2 data-i18n="ranking"></h2><div id="rows"></div><p class="note" id="facts"></p></section>
<section class="card"><h2 data-i18n="try"></h2><p class="note" data-i18n="tryhint"></p>
<textarea id="input"></textarea><br><button class="btn" id="run" data-i18n="run"></button><p id="msg" class="note"></p></section>
<p class="note" data-i18n="limits"></p></div>
<script>
const I18N=${JSON.stringify(I18N)};
let lang=localStorage.getItem("ara1313-lang")||"en"; if(!I18N[lang])lang="en";
let data=null,sel=0;
const esc=s=>String(s).replace(/&/g,"&amp;").replace(/</g,"&lt;");
function apply(){document.documentElement.lang=lang==="pt"?"pt-BR":lang;
 document.querySelectorAll("[data-i18n]").forEach(e=>e.textContent=I18N[lang][e.dataset.i18n]);
 document.querySelectorAll("[data-lang]").forEach(b=>b.classList.toggle("on",b.dataset.lang===lang));
 if(data)render();}
function render(){const t=I18N[lang];
 document.getElementById("stats").innerHTML=[[data.count,t.museums],[data.links.length,t.connections],[data.hub,t.hub]]
  .map(x=>'<div class="stat"><b>'+esc(x[0])+'</b><span>'+x[1]+'</span></div>').join("");
 document.getElementById("rooms").innerHTML=data.nodes.map((n,i)=>'<article class="room'+(i===sel?" sel":"")+'" data-i="'+i+'"><strong>'+esc(n.name)+'</strong><span> · '+esc(n.city)+'</span><b>'+n.degree+'</b><span>'+t.degree+' · '+t.curiosity+' '+n.curiosity.toFixed(1)+' · '+t.founded+' '+n.founded+' · '+n.collection+' '+t.pieces+'</span><div>'+n.themes.map(x=>'<span class="chip">'+esc(x)+'</span>').join("")+'</div></article>').join("");
 document.querySelectorAll("[data-i]").forEach(e=>e.onclick=()=>{sel=+e.dataset.i;render();});
 document.getElementById("links").innerHTML=data.links.slice(0,8).map(l=>'<div class="row"><strong>'+esc(l.a)+' ↔ '+esc(l.b)+'</strong><span>'+t.weight+' '+l.weight+(l.shared.length?' · '+t.shared+': '+l.shared.map(esc).join(", "):"")+(l.sameCity?' · '+t.samecity:"")+(l.sameEra?' · '+t.sameera:"")+'</span></div>').join("");
 document.getElementById("rows").innerHTML=data.nodes.map(n=>'<div class="row"><strong>'+esc(n.name)+'</strong><span>'+t.degree+' '+n.degree+' · '+t.curiosity+' '+n.curiosity.toFixed(1)+'</span></div>').join("");
 document.getElementById("facts").textContent=t.oldest+": "+data.oldest+" · "+t.largest+": "+data.largest+" · "+t.rarest+": "+data.rarestTheme+" · "+t.isolated+": "+(data.isolated.join(", ")||t.none);}
document.querySelectorAll("[data-lang]").forEach(b=>b.onclick=()=>{lang=b.dataset.lang;localStorage.setItem("ara1313-lang",lang);apply();});
document.getElementById("run").onclick=async()=>{try{const r=await fetch("/api/explore",{method:"POST",headers:{"Content-Type":"application/json"},body:document.getElementById("input").value});
 if(!r.ok)throw 0; data=await r.json(); sel=0; render(); document.getElementById("msg").textContent=I18N[lang].ok;}
 catch(e){document.getElementById("msg").textContent=I18N[lang].err;}};
document.getElementById("input").value=JSON.stringify({museums:[{name:"Casa das Marés",city:"Porto Azul",themes:["sea","craft"],founded:1912,collection:42000},{name:"Casa do Farol",city:"Porto Azul",themes:["sea","maps"],founded:1905,collection:26000}]},null,2);
fetch("/api/demo").then(r=>r.json()).then(d=>{data=d;apply();}); apply();
</script></body></html>`;
