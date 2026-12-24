// Sala de batalha do Valentes: repassa mensagens entre quem criou a sala (lugar 0) e os convidados.
// Não guarda nada em disco. Quem entra já foi conferido pelo servidor do jogo.
import { DurableObject } from "cloudflare:workers";
const MAX = 6;
export class MyDurableObject extends DurableObject {
  constructor(ctx, env) { super(ctx, env); this.conta = new Map(); ctx.setWebSocketAutoResponse(new WebSocketRequestResponsePair("p", "P")); }
  dentro(menos) { return this.ctx.getWebSockets().filter((w) => w !== menos && w.readyState === 1).map((w) => ({ w, a: w.deserializeAttachment() })).filter((x) => x.a && !x.a.fora); }
  diz(w, x) { try { w.send("!" + JSON.stringify(x)); } catch {} }
  lista(menos) { const l = this.dentro(menos), x = { t: "lista", l: l.map((q) => ({ s: q.a.slot, ...q.a.info })).sort((a, b) => a.s - b.s) }; for (const q of l) this.diz(q.w, x); }
  tira(w, motivo) { const a = w.deserializeAttachment(); if (a) w.serializeAttachment({ ...a, fora: 1 }); this.diz(w, { t: "erro", m: motivo }); try { w.close(4000, "fim"); } catch {} }
  async fetch(req) {
    if (req.headers.get("upgrade") !== "websocket") return new Response("sala", { status: 426 });
    const { j, cod, criar, info } = JSON.parse(decodeURIComponent(req.headers.get("x-sala") ?? "%7B%7D")), [cli, srv] = Object.values(new WebSocketPair());
    let l = this.dentro(); const dono = l.find((x) => x.a.slot === 0); let erro = "";
    if (!j || !info) erro = "Entrada inválida.";
    else if (criar) { if (l.length) erro = "Tente criar a sala de novo."; }
    else if (!dono) erro = "Sala não encontrada. Confira o código com quem criou.";
    else if (dono.a.j === j) erro = "Esta conta já é a dona da sala. Use outra conta neste aparelho.";
    else if (dono.a.jogando) erro = "A batalha já começou. Tente de novo quando ela acabar.";
    else { const velho = l.find((x) => x.a.j === j); if (velho) { this.tira(velho.w, "Você entrou por outro aparelho."); l = this.dentro(velho.w); } if (l.length >= MAX) erro = "A sala está cheia."; }
    if (erro) { srv.accept(); this.diz(srv, { t: "erro", m: erro }); srv.close(4000, "fim"); return new Response(null, { status: 101, webSocket: cli }); }
    let slot = 0; if (!criar) for (slot = 1; l.some((x) => x.a.slot === slot);) slot++;
    this.ctx.acceptWebSocket(srv); srv.serializeAttachment({ j, slot, info }); this.diz(srv, { t: "oi", slot, cod }); this.lista();
    return new Response(null, { status: 101, webSocket: cli });
  }
  webSocketMessage(w, m) {
    const a = w.deserializeAttachment(); if (!a || a.fora || typeof m !== "string" || !m) return;
    const s = Math.floor(Date.now() / 1000), c = this.conta.get(w); if (!c || c.s !== s) this.conta.set(w, { s, n: 1 }); else if (++c.n > 60) { if (c.n > 400) this.tira(w, "Mensagens demais."); return; }
    if (a.slot === 0) {
      if (m === "#1" || m === "#0") return w.serializeAttachment({ ...a, jogando: m === "#1" });
      if (m[0] !== "{" || m.length > 20000) return;
      for (const x of this.dentro(w)) try { x.w.send(m); } catch {}
    } else if (m[0] === "{" && m.length <= 400) { const d = this.dentro(w).find((x) => x.a.slot === 0); if (d) try { d.w.send(a.slot + ":" + m); } catch {} }
  }
  sai(w) {
    this.conta.delete(w); const a = w.deserializeAttachment(); if (!a || a.fora) return; w.serializeAttachment({ ...a, fora: 1 });
    if (a.slot === 0) for (const x of this.dentro(w)) this.tira(x.w, "Quem criou a sala saiu."); else this.lista(w);
  }
  webSocketClose(w) { this.sai(w); try { w.close(1000, "fim"); } catch {} }
  webSocketError(w) { this.sai(w); }
}
export default { fetch: () => new Response("Valentes: salas de batalha.") };
