// Local HTTP server: 127.0.0.1:13130 only.
import { createServer, type IncomingMessage, type ServerResponse } from "node:http";
import { explore, DEMO } from "./core.ts";
import { PAGE } from "./pagina.ts";
export const PORT = 13130;
function send(res: ServerResponse, code: number, type: string, body: string): void {
  res.writeHead(code, { "Content-Type": type }); res.end(body);
}
export function handle(req: IncomingMessage, res: ServerResponse): void {
  const url = req.url ?? "/";
  if (req.method === "GET" && url.startsWith("/api/health"))
    return send(res, 200, "application/json", JSON.stringify({ ok: true, agente: "ara1313", porta: PORT }));
  if (req.method === "GET" && url.startsWith("/api/demo"))
    return send(res, 200, "application/json", JSON.stringify(explore({ museums: DEMO })));
  if (req.method === "POST" && url.startsWith("/api/explore")) {
    let body = ""; req.on("data", (c) => { body += c; if (body.length > 1_000_000) req.destroy(); });
    req.on("end", () => { try { send(res, 200, "application/json", JSON.stringify(explore(JSON.parse(body)))); }
      catch (e) { send(res, 400, "application/json", JSON.stringify({ error: String((e as Error).message) })); } });
    return;
  }
  if (req.method === "GET" && (url === "/" || url.startsWith("/index")))
    return send(res, 200, "text/html; charset=utf-8", PAGE);
  send(res, 404, "application/json", JSON.stringify({ error: "not found" }));
}
export function serve(): void {
  createServer(handle).listen(PORT, "127.0.0.1", () =>
    console.log(`ARA 1313 Museum Explorer at http://127.0.0.1:${PORT}`));
}
