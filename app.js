"use strict";
{
// ================= utilidades =================
const $ = (s, el = document) => el.querySelector(s);
const $$ = (s, el = document) => [...el.querySelectorAll(s)];
const esc = (v) => String(v ?? "").replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" })[c]);
const pad = (n) => String(n).padStart(2, "0");
const hoje = () => { const d = new Date(); return `${d.getFullYear()}-${pad(d.getMonth() + 1)}-${pad(d.getDate())}`; };
const br = (iso) => (iso ? String(iso).slice(0, 10).split("-").reverse().join("/") : "");
const mesDe = (iso) => String(iso || "").slice(0, 7);
const addMes = (m, k) => { let [y, mm] = m.split("-").map(Number); mm += k; while (mm > 12) { mm -= 12; y++; } while (mm < 1) { mm += 12; y--; } return `${y}-${pad(mm)}`; };
const addDias = (iso, n) => { const [y, m, d] = iso.split("-").map(Number); const x = new Date(y, m - 1, d + n); return `${x.getFullYear()}-${pad(x.getMonth() + 1)}-${pad(x.getDate())}`; };
const MESES = ["janeiro", "fevereiro", "março", "abril", "maio", "junho", "julho", "agosto", "setembro", "outubro", "novembro", "dezembro"];
const MES3 = ["jan", "fev", "mar", "abr", "mai", "jun", "jul", "ago", "set", "out", "nov", "dez"];
const DIAS = ["dom", "seg", "ter", "qua", "qui", "sex", "sáb"];
const nomeMes = (m) => { const [y, mm] = m.split("-").map(Number); return `${MESES[mm - 1]} de ${y}`; };
const diaSem = (iso) => { const [y, m, d] = iso.split("-").map(Number); return DIAS[new Date(y, m - 1, d).getDay()]; };
const R$ = (n) => (Number(n) || 0).toLocaleString("pt-BR", { style: "currency", currency: "BRL" });
const num = (t) => { if (typeof t === "number") return t; let s = String(t ?? "").replace(/[^\d,.-]/g, ""); if (s.includes(",")) s = s.replace(/\./g, "").replace(",", "."); return Number(s) || 0; };
const fmtNum = (n) => (Number(n) || 0).toLocaleString("pt-BR", { minimumFractionDigits: 2, maximumFractionDigits: 2 });
const r2 = (n) => Math.round((Number(n) || 0) * 100) / 100;
const digits = (t) => String(t || "").replace(/\D/g, "");
const norm = (t) => String(t || "").normalize("NFD").replace(/[\u0300-\u036f]/g, "").toLowerCase();
const uid = () => (crypto.randomUUID ? crypto.randomUUID() : "xxxxxxxx-xxxx-4xxx-yxxx-xxxxxxxxxxxx".replace(/[xy]/g, (c) => { const r = (Math.random() * 16) | 0; return (c === "x" ? r : (r & 3) | 8).toString(16); }));
const kb = (n) => (n > 1048576 ? `${(n / 1048576).toFixed(1)} MB` : `${Math.max(1, Math.round((n || 0) / 1024))} KB`);
const cnpjFmt = (t) => { const d = digits(t).slice(0, 14); return d.length === 14 ? d.replace(/^(\d{2})(\d{3})(\d{3})(\d{4})(\d{2})$/, "$1.$2.$3/$4-$5") : t || ""; };
const foneFmt = (t) => { const d = digits(t); if (d.length === 11) return d.replace(/^(\d{2})(\d{5})(\d{4})$/, "($1) $2-$3"); if (d.length === 10) return d.replace(/^(\d{2})(\d{4})(\d{4})$/, "($1) $2-$3"); return t || ""; };
const zap = (t) => { let d = digits(t); if (!d) return ""; if (d.length <= 11) d = "55" + d; return `https://wa.me/${d}`; };

const I = {
  inicio: '<path d="M3 11l9-7 9 7v9a1 1 0 0 1-1 1h-5v-6H9v6H4a1 1 0 0 1-1-1z"/>',
  agenda: '<rect x="3" y="5" width="18" height="16" rx="2"/><path d="M3 10h18M8 3v4M16 3v4"/>',
  clientes: '<circle cx="9" cy="8" r="3.5"/><path d="M2.5 20c.8-3.6 3.4-5.5 6.5-5.5s5.7 1.9 6.5 5.5"/><path d="M16 4.5a3.5 3.5 0 0 1 0 7M18 14.6c1.9.7 3.1 2.6 3.5 5.4"/>',
  vendas: '<path d="M6 3h12l1 4H5z"/><path d="M5 7v12a2 2 0 0 0 2 2h10a2 2 0 0 0 2-2V7"/><path d="M9 11a3 3 0 0 0 6 0"/>',
  relatorios: '<path d="M4 20V10M10 20V4M16 20v-7M22 20H2"/>',
  ajustes: '<circle cx="12" cy="12" r="3"/><path d="M12 2v3M12 19v3M4.2 4.2l2.1 2.1M17.7 17.7l2.1 2.1M2 12h3M19 12h3M4.2 19.8l2.1-2.1M17.7 6.3l2.1-2.1"/>',
  manual: '<path d="M4 4h6a3 3 0 0 1 3 3v13a2 2 0 0 0-2-2H4zM20 4h-6a3 3 0 0 0-3 3v13a2 2 0 0 1 2-2h7z"/>',
  plus: '<path d="M12 5v14M5 12h14"/>',
};
const icon = (k) => `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${I[k]}</svg>`;
const LOGO = '<svg viewBox="0 0 64 64" aria-hidden="true"><rect width="64" height="64" rx="14" fill="#1f4d3a"/><path d="M32 14 47 50h-7.2l-3-7.6H27.2l-3 7.6H17zm0 11.5-3.2 9.3h6.4z" fill="#fff"/></svg>';
const brand = () => `<div class="brand">${LOGO}<span>${esc(S.config.titulo || "Almeida")}<small>${esc(S.config.subtitulo || "Samara & Samira")}</small></span></div>`;

function toast(msg) { const t = document.createElement("div"); t.className = "toast"; t.setAttribute("role", "status"); t.textContent = msg; document.body.append(t); setTimeout(() => t.remove(), 3200); }
const guard = (fn) => async (...a) => { try { await fn(...a); } catch (e) { console.error(e); toast("Não deu certo: " + (e.message || e)); } };

// ================= dados =================
const CONF = window.CRM || {};
const NUVEM = !!(CONF.supabaseUrl && CONF.supabaseKey);
const COLS = ["clientes", "atendimentos", "orcamentos", "vendas", "arquivos"];
const S = Object.fromEntries(COLS.map((c) => [c, []]));
S.config = {}; S.membros = [];
const CONFIG_ID = "00000000-0000-0000-0000-000000000001";
let sb = null, me = null, perfil = null;
const limpo = (o) => { const c = { ...o }; delete c.id; delete c._criado; delete c._autor; return c; };

// ---- modo de teste: tudo guardado no próprio aparelho ----
const LKEY = "almeida-crm-dados";
const idb = () => new Promise((ok, no) => { const r = indexedDB.open("almeida-crm", 1); r.onupgradeneeded = () => r.result.createObjectStore("arquivos"); r.onsuccess = () => ok(r.result); r.onerror = () => no(r.error); });
const idbDo = async (modo, fn) => { const db = await idb(); return new Promise((ok, no) => { const tx = db.transaction("arquivos", modo); const req = fn(tx.objectStore("arquivos")); tx.oncomplete = () => ok(req?.result); tx.onerror = () => no(tx.error); }); };
const Local = {
  async load() { const d = JSON.parse(localStorage.getItem(LKEY) || "{}"); COLS.forEach((c) => (S[c] = d[c] || [])); S.config = d.config || {}; },
  persist() { const d = Object.fromEntries(COLS.map((c) => [c, S[c]])); d.config = S.config; localStorage.setItem(LKEY, JSON.stringify(d)); },
  async add(col, item) { S[col].push(item); this.persist(); },
  async upd(col, item) { this.persist(); },
  async del(col, id) { S[col] = S[col].filter((x) => x.id !== id); this.persist(); },
  async config() { this.persist(); },
  async upload(path, file) { await idbDo("readwrite", (s) => s.put(file, path)); return path; },
  async url(path) { const b = await idbDo("readonly", (s) => s.get(path)); return b ? URL.createObjectURL(b) : ""; },
  async remove(path) { await idbDo("readwrite", (s) => s.delete(path)); },
};

// ---- nuvem (Supabase): as duas veem tudo, ao vivo ----
const Nuvem = {
  async load() {
    let from = 0; const rows = [];
    for (;;) { const { data, error } = await sb.from("docs").select("id,col,data,criado,autor").order("criado").range(from, from + 999); if (error) throw error; rows.push(...data); if (data.length < 1000) break; from += 1000; }
    COLS.forEach((c) => (S[c] = []));
    for (const r of rows) { if (r.col === "config") S.config = r.data || {}; else if (S[r.col]) S[r.col].push({ ...r.data, id: r.id, _criado: r.criado, _autor: r.autor }); }
    const m = await sb.from("membros").select("*").order("criado"); if (!m.error) S.membros = m.data;
  },
  async add(col, item) { const { error } = await sb.from("docs").insert({ id: item.id, col, data: limpo(item) }); if (error) throw error; S[col].push({ ...item, _autor: me.id }); },
  async upd(col, item) { const { error } = await sb.from("docs").update({ data: limpo(item), atualizado: new Date().toISOString() }).eq("id", item.id); if (error) throw error; },
  async del(col, id) { const { error } = await sb.from("docs").delete().eq("id", id); if (error) throw error; S[col] = S[col].filter((x) => x.id !== id); },
  async config() { const { error } = await sb.from("docs").upsert({ id: CONFIG_ID, col: "config", data: S.config }); if (error) throw error; },
  async upload(path, file) { const { error } = await sb.storage.from("arquivos").upload(path, file, { contentType: file.type || "application/octet-stream" }); if (error) throw error; return path; },
  async url(path) { const { data, error } = await sb.storage.from("arquivos").createSignedUrl(path, 3600); if (error) throw error; return data.signedUrl; },
  async remove(path) { await sb.storage.from("arquivos").remove([path]); },
  live() {
    sb.channel("docs-ao-vivo").on("postgres_changes", { event: "*", schema: "public", table: "docs" }, (p) => {
      const r = p.new && p.new.col ? p.new : null;
      if (p.eventType === "DELETE") { COLS.forEach((c) => (S[c] = S[c].filter((x) => x.id !== p.old.id))); }
      else if (r && r.col === "config") S.config = r.data || {};
      else if (r && S[r.col]) {
        const item = { ...r.data, id: r.id, _criado: r.criado, _autor: r.autor };
        const i = S[r.col].findIndex((x) => x.id === r.id);
        if (i >= 0) S[r.col][i] = item; else { S[r.col].push(item); if (p.eventType === "INSERT" && r.autor !== me.id) novidade(r.col, item); }
      }
      clearTimeout(Nuvem._t); Nuvem._t = setTimeout(() => { if (!$(".sheet-bg")) route(); }, 250);
    }).subscribe();
  },
};
const DB = NUVEM ? Nuvem : Local;

const novo = async (col, item) => { item.id = item.id || uid(); item.criadoEm = item.criadoEm || new Date().toISOString(); await DB.add(col, item); return item; };
const salvar = async (col, item) => { const i = S[col].findIndex((x) => x.id === item.id); if (i >= 0) S[col][i] = item; await DB.upd(col, item); };
const apagar = (col, id) => DB.del(col, id);
const byId = (col, id) => S[col].find((x) => x.id === id);
const nomeCli = (id) => { const c = byId("clientes", id); return c ? c.fantasia || c.razao : "Cliente removido"; };
const quem = (autor) => { if (!NUVEM || !autor) return ""; const m = S.membros.find((x) => x.user_id === autor); return m ? (m.nome || m.email || "").split(" ")[0] : ""; };

// ================= regras de negócio =================
const TIPOS = { visita: "Visita", ligacao: "Ligação / WhatsApp", retorno: "Retorno" };
const FORMAS = { pix: "Pix / à vista", cartao: "Cartão de crédito", boleto: "Boleto", cheque: "Cheque" };
const ST_ORC = { aberto: ["Aguardando", "amber"], aprovado: ["Aprovado", ""], recusado: ["Recusado", "gray"] };
const pctPadrao = () => (S.config.comissao ?? 10);
const totalItens = (itens) => r2((itens || []).reduce((s, i) => s + num(i.q || 0) * num(i.u || 0), 0));

// Comissão: à vista entra no mês da venda; parcelado entra parcela por parcela, a partir do mês seguinte.
function inicioComissao(v) { const n = Math.max(1, Number(v.parcelas) || 1); return v.inicio || (n > 1 ? addMes(mesDe(v.data), 1) : mesDe(v.data)); }
function comissoes(v) {
  const n = Math.max(1, Number(v.parcelas) || 1), total = num(v.total), pct = num(v.pct ?? pctPadrao());
  const cheia = r2(total * pct / 100), parcela = r2(cheia / n), ini = inicioComissao(v);
  return Array.from({ length: n }, (_, k) => ({ mes: addMes(ini, k), n: k + 1, de: n, valorParcela: r2(total / n), valor: k === n - 1 ? r2(cheia - parcela * (n - 1)) : parcela }));
}
const comissaoNoMes = (m) => S.vendas.flatMap((v) => comissoes(v).filter((c) => c.mes === m).map((c) => ({ ...c, venda: v })));
const vendasNoMes = (m) => S.vendas.filter((v) => mesDe(v.data) === m);
const proxNumero = () => { const y = new Date().getFullYear(); const n = S.orcamentos.filter((o) => String(o.numero || "").startsWith(y + "-")).map((o) => Number(String(o.numero).split("-")[1]) || 0); return `${y}-${pad(Math.max(0, ...n) + 1).padStart(3, "0")}`; };
const dt = (a) => new Date(`${a.data}T${a.hora || "08:00"}:00`);

// ================= avisos =================
const AVISADOS = "almeida-avisados";
function avisar(titulo, corpo, url = "./#inicio") {
  if (!("Notification" in window) || Notification.permission !== "granted") return;
  const op = { body: corpo, icon: "icon-192.png", badge: "icon-192.png", data: { url }, tag: titulo + corpo };
  if (navigator.serviceWorker?.controller) navigator.serviceWorker.ready.then((r) => r.showNotification(titulo, op)).catch(() => new Notification(titulo, op));
  else try { new Notification(titulo, op); } catch {}
}
function lembretes() {
  const feitos = JSON.parse(localStorage.getItem(AVISADOS) || "{}"), agora = Date.now(), antes = (Number(S.config.antes) || 30) * 60000;
  for (const a of S.atendimentos) {
    if (a.feito || !a.data) continue;
    const t = dt(a).getTime(), chave = a.id + a.data + (a.hora || "");
    if (t - agora <= antes && t - agora > -30 * 60000 && !feitos[chave]) {
      feitos[chave] = 1;
      avisar(`${TIPOS[a.tipo] || "Atendimento"} às ${a.hora || "—"}`, `${nomeCli(a.clienteId)}${a.assunto ? " · " + a.assunto : ""}`, "./#agenda");
    }
  }
  localStorage.setItem(AVISADOS, JSON.stringify(feitos));
}
function novidade(col, item) {
  const q = quem(item._autor) || "Alguém";
  if (col === "atendimentos") { avisar("Novo atendimento agendado", `${q}: ${TIPOS[item.tipo] || ""} com ${nomeCli(item.clienteId)} em ${br(item.data)} ${item.hora || ""}`, "./#agenda"); toast(`${q} agendou um atendimento`); }
  if (col === "vendas") toast(`${q} lançou uma venda: ${R$(item.total)}`);
  if (col === "orcamentos") toast(`${q} criou um orçamento`);
}
const gAgenda = (a) => {
  const ini = dt(a), fim = new Date(ini.getTime() + (a.tipo === "visita" ? 60 : 30) * 60000);
  const f = (d) => `${d.getFullYear()}${pad(d.getMonth() + 1)}${pad(d.getDate())}T${pad(d.getHours())}${pad(d.getMinutes())}00`;
  const c = byId("clientes", a.clienteId) || {};
  const q = new URLSearchParams({ action: "TEMPLATE", text: `${TIPOS[a.tipo] || "Atendimento"}: ${nomeCli(a.clienteId)}`, dates: `${f(ini)}/${f(fim)}`, details: [a.assunto, c.contato && "Contato: " + c.contato, c.telefone && "Fone: " + foneFmt(c.telefone)].filter(Boolean).join("\n"), location: [c.endereco, c.cidade].filter(Boolean).join(", "), ctz: "America/Sao_Paulo" });
  return "https://calendar.google.com/calendar/render?" + q;
};

// ================= estrutura =================
const TABS = [["inicio", "Início"], ["agenda", "Agenda"], ["clientes", "Clientes"], ["vendas", "Vendas"], ["relatorios", "Relatórios"]];
function shell() {
  $("#app").innerHTML = `<nav class="tabs" aria-label="Menu"><div class="side brandside">${brand()}</div>
    ${TABS.map(([k, t]) => `<a href="#${k}" data-tab="${k}">${icon(k)}<span>${t}</span></a>`).join("")}
    <div class="side gap"></div><a class="side" href="manual.html" target="_blank" rel="noopener">${icon("manual")}<span>Manual</span></a><a class="side" href="#ajustes" data-tab="ajustes">${icon("ajustes")}<span>Ajustes</span></a></nav>
    <main id="main"></main>`;
}
function top() {
  return `<div class="top mob">${brand()}<div class="actions"><a class="btn ghost sm" href="manual.html" target="_blank" rel="noopener" aria-label="Manual">${icon("manual")}</a><a class="btn ghost sm" href="#ajustes" aria-label="Ajustes">${icon("ajustes")}</a></div></div>
    ${NUVEM ? "" : `<div class="note">Modo de teste: os dados ficam só neste aparelho. <a href="manual.html#nuvem" target="_blank">Como ligar a nuvem</a></div>`}`;
}
function route() {
  const [r, id] = (location.hash.slice(1) || "inicio").split("/");
  const tab = { cliente: "clientes", orcamento: "vendas", venda: "vendas" }[r] || r;
  $$("[data-tab]").forEach((a) => a.classList.toggle("on", a.dataset.tab === tab));
  const V = { inicio, agenda, clientes, cliente, vendas, orcamento, venda, relatorios, ajustes }[r] || inicio;
  $("#main").innerHTML = top() + `<div class="wrap">${V(id)}</div>`;
  (BIND[r] || (() => {}))(id);
  window.scrollTo(0, 0);
}
const BIND = {};
const empty = (t) => `<p class="empty">${t}</p>`;

// ---- linhas de lista ----
const linhaAt = (a) => { const [y, m, d] = a.data.split("-"); const atras = !a.feito && dt(a) < new Date(); return `<button class="row" data-at="${a.id}"><div class="when"><b>${d}</b><span>${MES3[m - 1]}</span></div><div class="main"><span class="t">${esc(nomeCli(a.clienteId))}</span><span class="s">${esc(a.hora || "")} · ${TIPOS[a.tipo] || ""}${a.assunto ? " · " + esc(a.assunto) : ""}</span></div>${a.feito ? '<span class="tag gray">Feito</span>' : atras ? '<span class="tag red">Atrasado</span>' : ""}</button>`; };
const linhaOrc = (o) => `<a class="row" href="#orcamento/${o.id}"><div class="main"><span class="t">${esc(nomeCli(o.clienteId))}</span><span class="s">Nº ${esc(o.numero)} · ${br(o.data)}${(o.arquivos || []).length ? " · 📎" : ""}</span></div><div class="v">${R$(o.total)}<small><span class="tag ${ST_ORC[o.status || "aberto"][1]}">${ST_ORC[o.status || "aberto"][0]}</span></small></div></a>`;
const linhaVenda = (v) => `<a class="row" href="#venda/${v.id}"><div class="main"><span class="t">${esc(nomeCli(v.clienteId))}</span><span class="s">${br(v.data)} · ${FORMAS[v.forma] || ""}${Number(v.parcelas) > 1 ? ` ${v.parcelas}x` : ""}</span></div><div class="v">${R$(v.total)}<small>comissão ${R$(comissoes(v).reduce((s, c) => s + c.valor, 0))}</small></div></a>`;
function bindAt() { $$("[data-at]").forEach((b) => (b.onclick = () => verAtendimento(byId("atendimentos", b.dataset.at)))); }

// ================= Início =================
function inicio() {
  const m = mesDe(hoje()), h = hoje(), em7 = addDias(h, 7);
  const ats = S.atendimentos.filter((a) => !a.feito && a.data >= h && a.data <= em7).sort((a, b) => dt(a) - dt(b));
  const atrasados = S.atendimentos.filter((a) => !a.feito && dt(a) < new Date() && a.data < h).sort((a, b) => dt(a) - dt(b));
  const abertos = S.orcamentos.filter((o) => (o.status || "aberto") === "aberto").sort((a, b) => (a.data < b.data ? -1 : 1));
  const vm = vendasNoMes(m), com = comissaoNoMes(m).reduce((s, c) => s + c.valor, 0);
  const nome = NUVEM ? (perfil?.nome || "").split(" ")[0] : "";
  const hr = new Date().getHours();
  return `<div class="head"><div><h1>${hr < 12 ? "Bom dia" : hr < 18 ? "Boa tarde" : "Boa noite"}${nome ? ", " + esc(nome) : ""}</h1><p>${diaSem(h)}, ${br(h)}</p></div>
    <div class="actions noprint"><button class="btn ghost" id="n-at">+ Atendimento</button><button class="btn" id="n-orc">+ Orçamento</button></div></div>
    ${S.clientes.length ? "" : `<div class="card sec"><h2>Primeiros passos</h2><p class="muted small" style="margin:6px 0 12px">Comece cadastrando um cliente. Depois agende um atendimento, crie um orçamento e, quando o cliente aprovar, transforme em venda. O manual explica cada tela.</p><div class="actions"><button class="btn" id="n-cli">Cadastrar primeiro cliente</button><a class="btn ghost" href="manual.html" target="_blank">Abrir o manual</a></div></div>`}
    <div class="figs">
      <a class="fig" href="#agenda"><span>Atendimentos hoje</span><b>${S.atendimentos.filter((a) => !a.feito && a.data === h).length}</b></a>
      <a class="fig" href="#vendas"><span>Orçamentos aguardando</span><b>${abertos.length}</b></a>
      <a class="fig" href="#relatorios"><span>Vendido em ${MESES[Number(m.slice(5)) - 1]}</span><b>${R$(vm.reduce((s, v) => s + num(v.total), 0))}</b></a>
      <a class="fig ac" href="#relatorios"><span>Comissão de ${MESES[Number(m.slice(5)) - 1]}</span><b>${R$(com)}</b></a>
    </div>
    ${notifCard()}
    <div class="grid2">
      <div>
        ${atrasados.length ? `<section class="sec"><h2>Atrasados</h2><div class="list">${atrasados.map(linhaAt).join("")}</div></section>` : ""}
        <section class="sec"><h2>Próximos 7 dias <a href="#agenda">Agenda</a></h2>${ats.length ? `<div class="list">${ats.map(linhaAt).join("")}</div>` : empty("Nada agendado para os próximos dias.")}</section>
      </div>
      <section class="sec"><h2>Orçamentos aguardando resposta <a href="#vendas">Ver todos</a></h2>${abertos.length ? `<div class="list">${abertos.slice(0, 8).map(linhaOrc).join("")}</div>` : empty("Nenhum orçamento aguardando.")}</section>
    </div>`;
}
function notifCard() {
  if (!("Notification" in window) || Notification.permission === "granted" || localStorage.getItem("almeida-sem-aviso")) return "";
  if (Notification.permission === "denied") return "";
  return `<div class="card sec noprint" style="display:flex;gap:12px;align-items:center;flex-wrap:wrap"><div style="flex:1 1 240px"><h3>Receber avisos no celular</h3><p class="muted small" style="margin:2px 0 0">Avisa antes de cada atendimento e quando a outra agenda algo novo.</p></div><div class="actions"><button class="btn" id="ok-aviso">Ativar avisos</button><button class="btn ghost" id="no-aviso">Agora não</button></div></div>`;
}
BIND.inicio = () => {
  $("#n-at") && ($("#n-at").onclick = () => formAtendimento());
  $("#n-orc") && ($("#n-orc").onclick = () => formOrcamento());
  $("#n-cli") && ($("#n-cli").onclick = () => formCliente());
  $("#ok-aviso") && ($("#ok-aviso").onclick = async () => { const p = await Notification.requestPermission(); toast(p === "granted" ? "Avisos ativados" : "Avisos bloqueados no navegador"); route(); });
  $("#no-aviso") && ($("#no-aviso").onclick = () => { localStorage.setItem("almeida-sem-aviso", "1"); route(); });
  bindAt();
};

// ================= Agenda =================
let filtroAg = "proximos";
function agenda() {
  const h = hoje(), agora = new Date();
  let l = S.atendimentos.slice();
  if (filtroAg === "proximos") l = l.filter((a) => !a.feito && dt(a) >= new Date(agora.getTime() - 3600000)).sort((a, b) => dt(a) - dt(b));
  if (filtroAg === "atrasados") l = l.filter((a) => !a.feito && dt(a) < new Date(agora.getTime() - 3600000)).sort((a, b) => dt(a) - dt(b));
  if (filtroAg === "feitos") l = l.filter((a) => a.feito).sort((a, b) => dt(b) - dt(a)).slice(0, 100);
  const grupos = {}; l.forEach((a) => (grupos[a.data] = grupos[a.data] || []).push(a));
  const rotulo = (d) => (d === h ? "Hoje" : d === addDias(h, 1) ? "Amanhã" : `${diaSem(d)}, ${br(d)}`);
  return `<div class="head"><div><h1>Agenda</h1><p>Visitas, ligações e retornos</p></div><button class="btn" id="n-at">+ Atendimento</button></div>
    <div class="bar"><div class="seg">${[["proximos", "Próximos"], ["atrasados", "Atrasados"], ["feitos", "Feitos"]].map(([k, t]) => `<button data-f="${k}" class="${filtroAg === k ? "on" : ""}">${t}</button>`).join("")}</div></div>
    ${l.length ? Object.entries(grupos).map(([d, as]) => `<section class="sec"><h3 style="margin-bottom:8px">${rotulo(d)}</h3><div class="list">${as.map(linhaAt).join("")}</div></section>`).join("") : empty(filtroAg === "proximos" ? "Nenhum atendimento agendado." : filtroAg === "atrasados" ? "Nada atrasado. 👏" : "Nenhum atendimento concluído ainda.")}`;
}
BIND.agenda = () => { $("#n-at").onclick = () => formAtendimento(); $$("[data-f]").forEach((b) => (b.onclick = () => { filtroAg = b.dataset.f; route(); })); bindAt(); };

// ================= Clientes =================
let buscaCli = "";
function clientes() {
  const q = norm(buscaCli);
  const l = S.clientes.filter((c) => !q || norm([c.fantasia, c.razao, c.cnpj, c.contato, c.cidade, digits(c.cnpj)].join(" ")).includes(q)).sort((a, b) => norm(a.fantasia || a.razao).localeCompare(norm(b.fantasia || b.razao)));
  return `<div class="head"><div><h1>Clientes</h1><p>${S.clientes.length} empresa${S.clientes.length === 1 ? "" : "s"}</p></div><button class="btn" id="n-cli">+ Cliente</button></div>
    <div class="bar"><input class="grow" id="q" type="search" placeholder="Buscar por nome, CNPJ, contato ou cidade" value="${esc(buscaCli)}"></div>
    ${l.length ? `<div class="list">${l.map((c) => { const vs = S.vendas.filter((v) => v.clienteId === c.id); return `<a class="row" href="#cliente/${c.id}"><div class="main"><span class="t">${esc(c.fantasia || c.razao)}</span><span class="s">${esc([c.contato, c.cidade].filter(Boolean).join(" · ") || cnpjFmt(c.cnpj))}</span></div>${vs.length ? `<div class="v">${R$(vs.reduce((s, v) => s + num(v.total), 0))}<small>${vs.length} venda${vs.length > 1 ? "s" : ""}</small></div>` : ""}</a>`; }).join("")}</div>` : empty(S.clientes.length ? "Nenhum cliente encontrado." : "Nenhum cliente cadastrado ainda.")}`;
}
BIND.clientes = () => {
  $("#n-cli").onclick = () => formCliente();
  const q = $("#q"); q.oninput = () => { buscaCli = q.value; const p = q.selectionStart; route(); const n = $("#q"); n.focus(); n.setSelectionRange(p, p); };
};
let abaCli = "orcamentos";
function cliente(id) {
  const c = byId("clientes", id); if (!c) return empty("Cliente não encontrado. <a href='#clientes'>Voltar</a>");
  const ats = S.atendimentos.filter((a) => a.clienteId === id).sort((a, b) => dt(b) - dt(a));
  const orcs = S.orcamentos.filter((o) => o.clienteId === id).sort((a, b) => (a.data < b.data ? 1 : -1));
  const vs = S.vendas.filter((v) => v.clienteId === id).sort((a, b) => (a.data < b.data ? 1 : -1));
  const arqs = S.arquivos.filter((a) => a.clienteId === id).sort((a, b) => (a.criadoEm < b.criadoEm ? 1 : -1));
  const abas = { orcamentos: `Orçamentos (${orcs.length})`, vendas: `Vendas (${vs.length})`, atendimentos: `Atendimentos (${ats.length})`, pasta: `Pasta (${arqs.length})` };
  const corpo = {
    orcamentos: () => `<div class="bar"><button class="btn sm" id="c-orc">+ Orçamento</button></div>${orcs.length ? `<div class="list">${orcs.map(linhaOrc).join("")}</div>` : empty("Nenhum orçamento para este cliente.")}`,
    vendas: () => `${vs.length ? `<div class="list">${vs.map(linhaVenda).join("")}</div>` : empty("Nenhuma venda ainda. Aprove um orçamento para criar a venda.")}`,
    atendimentos: () => `<div class="bar"><button class="btn sm" id="c-at">+ Atendimento</button></div>${ats.length ? `<div class="list">${ats.map(linhaAt).join("")}</div>` : empty("Nenhum atendimento registrado.")}`,
    pasta: () => `<div class="bar"><label class="btn sm" style="color:#fff">+ Adicionar arquivo<input type="file" id="c-up" multiple hidden></label></div>${arqs.length ? `<div class="files">${arqs.map(linhaArq).join("")}</div>` : empty("A pasta está vazia. Os arquivos dos orçamentos aparecem aqui.")}`,
  };
  return `<p class="small noprint" style="margin:0 0 10px"><a href="#clientes" style="color:var(--mute)">← Clientes</a></p>
    <div class="head"><div><h1>${esc(c.fantasia || c.razao)}</h1><p>${esc(c.fantasia && c.razao ? c.razao : "")}${c.cnpj ? (c.fantasia && c.razao ? " · " : "") + "CNPJ " + esc(cnpjFmt(c.cnpj)) : ""}</p></div>
    <div class="actions">${c.telefone ? `<a class="btn ghost sm" href="${zap(c.telefone)}" target="_blank" rel="noopener">WhatsApp</a><a class="btn ghost sm" href="tel:${digits(c.telefone)}">Ligar</a>` : ""}${c.email ? `<a class="btn ghost sm" href="mailto:${esc(c.email)}">E-mail</a>` : ""}<button class="btn ghost sm" id="c-ed">Editar</button></div></div>
    <div class="card sec"><dl class="kv">
      ${c.contato ? `<dt>Contato</dt><dd>${esc(c.contato)}</dd>` : ""}${c.telefone ? `<dt>Telefone</dt><dd>${esc(foneFmt(c.telefone))}</dd>` : ""}${c.email ? `<dt>E-mail</dt><dd>${esc(c.email)}</dd>` : ""}
      ${c.endereco || c.cidade ? `<dt>Endereço</dt><dd>${esc([c.endereco, c.cidade].filter(Boolean).join(" · "))}</dd>` : ""}
      <dt>Total comprado</dt><dd><b>${R$(vs.reduce((s, v) => s + num(v.total), 0))}</b></dd>
      ${c.obs ? `<dt>Observações</dt><dd style="white-space:pre-wrap">${esc(c.obs)}</dd>` : ""}
    </dl></div>
    <div class="bar"><div class="seg abas">${Object.entries(abas).map(([k, t]) => `<button data-aba="${k}" class="${abaCli === k ? "on" : ""}">${t}</button>`).join("")}</div></div>
    ${corpo[abaCli]()}`;
}
BIND.cliente = (id) => {
  const c = byId("clientes", id); if (!c) return;
  $("#c-ed").onclick = () => formCliente(c);
  $$("[data-aba]").forEach((b) => (b.onclick = () => { abaCli = b.dataset.aba; route(); }));
  $("#c-orc") && ($("#c-orc").onclick = () => formOrcamento({ clienteId: id }));
  $("#c-at") && ($("#c-at").onclick = () => formAtendimento({ clienteId: id }));
  $("#c-up") && ($("#c-up").onchange = guard(async (e) => { const fs = [...e.target.files]; if (!fs.length) return; toast("Enviando…"); for (const f of fs) await enviarArquivo(f, id); toast(fs.length > 1 ? "Arquivos salvos na pasta" : "Arquivo salvo na pasta"); route(); }));
  bindArqs(); bindAt();
};
function formCliente(c = {}) {
  sheet(c.id ? "Editar cliente" : "Novo cliente", `
    <label>Nome fantasia *<input name="fantasia" required value="${esc(c.fantasia)}" placeholder="Como o cliente é conhecido"></label>
    <label>Razão social<input name="razao" value="${esc(c.razao)}"></label>
    <label>CNPJ<input name="cnpj" inputmode="numeric" value="${esc(cnpjFmt(c.cnpj))}" placeholder="00.000.000/0000-00"></label>
    <div class="two"><label>Contato (pessoa)<input name="contato" value="${esc(c.contato)}"></label><label>Telefone / WhatsApp<input name="telefone" type="tel" inputmode="tel" value="${esc(foneFmt(c.telefone))}" placeholder="(44) 99999-9999"></label></div>
    <label>E-mail<input name="email" type="email" inputmode="email" value="${esc(c.email)}"></label>
    <div class="two"><label>Endereço<input name="endereco" value="${esc(c.endereco)}"></label><label>Cidade<input name="cidade" value="${esc(c.cidade)}" placeholder="Marialva"></label></div>
    <label>Observações<textarea name="obs">${esc(c.obs)}</textarea></label>
    <div class="actions"><button class="btn" type="submit">Salvar</button>${c.id ? '<button class="btn danger" type="button" id="del">Excluir cliente</button>' : ""}</div>`,
  async (x) => {
    const d = digits(x.cnpj);
    if (d && d.length !== 14) throw new Error("o CNPJ precisa ter 14 números");
    if (d && S.clientes.some((o) => o.id !== c.id && digits(o.cnpj) === d)) throw new Error("já existe um cliente com esse CNPJ");
    const item = { ...c, ...x, fantasia: x.fantasia.trim(), cnpj: d, telefone: digits(x.telefone) };
    if (c.id) await salvar("clientes", item); else { await novo("clientes", item); location.hash = "#cliente/" + item.id; }
    toast("Cliente salvo");
  },
  (f) => {
    f.cnpj.onblur = () => (f.cnpj.value = cnpjFmt(f.cnpj.value));
    f.telefone.onblur = () => (f.telefone.value = foneFmt(f.telefone.value));
    $("#del", f) && ($("#del", f).onclick = guard(async () => {
      if (S.orcamentos.some((o) => o.clienteId === c.id) || S.vendas.some((v) => v.clienteId === c.id)) return toast("Este cliente tem orçamentos ou vendas. Exclua esses antes.");
      if (!confirm(`Excluir ${c.fantasia || c.razao}?`)) return;
      for (const a of S.atendimentos.filter((a) => a.clienteId === c.id)) await apagar("atendimentos", a.id);
      for (const a of S.arquivos.filter((a) => a.clienteId === c.id)) { await DB.remove(a.path).catch(() => {}); await apagar("arquivos", a.id); }
      await apagar("clientes", c.id); fechar(); location.hash = "#clientes"; toast("Cliente excluído");
    }));
  });
}

// ================= Atendimentos =================
const optCli = (sel) => `<option value="">Escolha o cliente…</option>${S.clientes.slice().sort((a, b) => norm(a.fantasia || a.razao).localeCompare(norm(b.fantasia || b.razao))).map((c) => `<option value="${c.id}" ${c.id === sel ? "selected" : ""}>${esc(c.fantasia || c.razao)}</option>`).join("")}`;
const semCli = () => (S.clientes.length ? "" : `<p class="small" style="margin:0;color:var(--amber)">Cadastre um cliente primeiro.</p>`);
function formAtendimento(a = {}) {
  sheet(a.id ? "Editar atendimento" : "Novo atendimento", `${semCli()}
    <label>Cliente *<select name="clienteId" required>${optCli(a.clienteId)}</select></label>
    <label>Tipo<select name="tipo">${Object.entries(TIPOS).map(([k, t]) => `<option value="${k}" ${k === (a.tipo || "visita") ? "selected" : ""}>${t}</option>`).join("")}</select></label>
    <div class="two"><label>Dia *<input name="data" type="date" required value="${esc(a.data || hoje())}"></label><label>Horário *<input name="hora" type="time" required value="${esc(a.hora || "")}"></label></div>
    <label>Assunto / anotações<textarea name="assunto" placeholder="Ex.: levar amostras de cartão de visita">${esc(a.assunto)}</textarea></label>
    ${a.id ? `<label class="check"><input type="checkbox" name="feito" ${a.feito ? "checked" : ""}> Atendimento feito</label>` : ""}
    <div class="actions"><button class="btn" type="submit">Salvar</button>${a.id ? '<button class="btn danger" type="button" id="del">Excluir</button>' : ""}</div>`,
  async (x, f) => {
    const item = { ...a, ...x, feito: a.id ? !!f.feito.checked : false };
    if (a.id) await salvar("atendimentos", item); else await novo("atendimentos", item);
    toast("Atendimento salvo"); route();
    if (!a.id) setTimeout(() => verAtendimento(item, true), 50);
  },
  (f) => { $("#del", f) && ($("#del", f).onclick = guard(async () => { if (!confirm("Excluir este atendimento?")) return; await apagar("atendimentos", a.id); fechar(); route(); })); });
}
function verAtendimento(a, recem = false) {
  if (!a) return;
  const c = byId("clientes", a.clienteId) || {};
  sheet(recem ? "Atendimento agendado ✓" : TIPOS[a.tipo] || "Atendimento", `
    <dl class="kv card"><dt>Cliente</dt><dd><a href="#cliente/${a.clienteId}" data-close>${esc(nomeCli(a.clienteId))}</a></dd><dt>Quando</dt><dd>${diaSem(a.data)}, ${br(a.data)} às ${esc(a.hora || "—")}</dd><dt>Tipo</dt><dd>${TIPOS[a.tipo] || ""}</dd>${a.assunto ? `<dt>Anotações</dt><dd style="white-space:pre-wrap">${esc(a.assunto)}</dd>` : ""}${quem(a._autor) ? `<dt>Agendado por</dt><dd>${esc(quem(a._autor))}</dd>` : ""}<dt>Situação</dt><dd>${a.feito ? "Feito" : "Pendente"}</dd></dl>
    <div class="actions">
      ${a.feito ? "" : '<button class="btn" type="button" id="a-ok">Marcar como feito</button>'}
      <a class="btn ghost" href="${gAgenda(a)}" target="_blank" rel="noopener">Adicionar à Google Agenda</a>
      ${c.telefone ? `<a class="btn ghost" href="${zap(c.telefone)}" target="_blank" rel="noopener">WhatsApp</a>` : ""}
      <button class="btn ghost" type="button" id="a-ed">Editar</button>
    </div>`, null, (f) => {
    $("#a-ok", f) && ($("#a-ok", f).onclick = guard(async () => { await salvar("atendimentos", { ...a, feito: true }); fechar(); toast("Feito ✓"); route(); }));
    $("#a-ed", f).onclick = () => { fechar(); formAtendimento(a); };
  });
}

// ================= Itens (orçamento e venda) =================
const itensHtml = (itens) => `<div class="itens" id="itens"><div class="it h"><span>Item</span><span>Qtd.</span><span>Valor unit.</span><span></span></div>${(itens && itens.length ? itens : [{}]).map(itemHtml).join("")}</div>
  <div class="actions"><button class="btn ghost sm" type="button" id="add-it">+ Item</button></div><div class="total"><span>Total</span><span id="tot">R$ 0,00</span></div>
  <datalist id="dl-itens">${[...new Set([...S.orcamentos, ...S.vendas].flatMap((o) => (o.itens || []).map((i) => i.d)).filter(Boolean))].slice(0, 300).map((d) => `<option value="${esc(d)}">`).join("")}</datalist>`;
const itemHtml = (i = {}) => `<div class="it"><input placeholder="Ex.: Panfleto A5 4x4" list="dl-itens" data-k="d" value="${esc(i.d)}"><input inputmode="decimal" placeholder="1" data-k="q" value="${esc(i.q ?? "")}"><input inputmode="decimal" placeholder="0,00" data-k="u" value="${i.u !== undefined && i.u !== "" ? esc(fmtNum(i.u)) : ""}"><button type="button" aria-label="Remover item">×</button></div>`;
function lerItens(f) { return $$(".it:not(.h)", f).map((r) => ({ d: $("[data-k=d]", r).value.trim(), q: num($("[data-k=q]", r).value || 1), u: num($("[data-k=u]", r).value) })).filter((i) => i.d || i.u); }
function ligarItens(f, onTotal) {
  const recalc = () => { const t = totalItens(lerItens(f)); $("#tot", f).textContent = R$(t); onTotal && onTotal(t); };
  const box = $("#itens", f);
  box.addEventListener("input", recalc);
  box.addEventListener("click", (e) => { if (e.target.matches(".it button")) { if ($$(".it:not(.h)", f).length > 1) e.target.closest(".it").remove(); else $$(".it:not(.h) input", f).forEach((i) => (i.value = "")); recalc(); } });
  box.addEventListener("focusout", (e) => { if (e.target.dataset.k === "u" && e.target.value) e.target.value = fmtNum(num(e.target.value)); });
  $("#add-it", f).onclick = () => { box.insertAdjacentHTML("beforeend", itemHtml()); $$(".it:not(.h)", f).at(-1).querySelector("input").focus(); };
  recalc();
}
const tabelaItens = (itens, total) => `<div class="tbl"><table><thead><tr><th>Item</th><th class="n">Qtd.</th><th class="n">Unit.</th><th class="n">Subtotal</th></tr></thead><tbody>${(itens || []).map((i) => `<tr><td>${esc(i.d)}</td><td class="n">${esc(String(i.q).replace(".", ","))}</td><td class="n">${R$(i.u)}</td><td class="n">${R$(num(i.q) * num(i.u))}</td></tr>`).join("")}</tbody><tfoot><tr><td colspan="3">Total</td><td class="n">${R$(total)}</td></tr></tfoot></table></div>`;

// ================= Arquivos (pasta do cliente) =================
const safe = (n) => norm(n).replace(/[^a-z0-9._-]+/g, "-").slice(-80);
async function enviarArquivo(file, clienteId, orcamentoId = null) {
  if (file.size > 50 * 1048576) throw new Error(`${file.name} passa de 50 MB`);
  const path = `clientes/${clienteId}/${Date.now()}-${safe(file.name)}`;
  await DB.upload(path, file);
  return novo("arquivos", { clienteId, orcamentoId, nome: file.name, tipo: file.type || "", tamanho: file.size, path });
}
const linhaArq = (a) => { const ext = (a.nome.split(".").pop() || "arq").slice(0, 4); const o = a.orcamentoId && byId("orcamentos", a.orcamentoId); return `<div class="file"><span class="ext">${esc(ext)}</span><div class="main"><button class="row" style="padding:0;background:none" data-abrir="${a.id}"><span class="t" style="font-size:14px">${esc(a.nome)}</span></button><span class="s">${br(a.criadoEm)} · ${kb(a.tamanho)}${o ? ` · Orçamento ${esc(o.numero)}` : ""}</span></div><button class="x" data-rm="${a.id}" aria-label="Excluir arquivo" title="Excluir">×</button></div>`; };
function bindArqs() {
  $$("[data-abrir]").forEach((b) => (b.onclick = guard(async () => { const a = byId("arquivos", b.dataset.abrir); const w = window.open("", "_blank"); const u = await DB.url(a.path); if (!u) { w && w.close(); return toast("Arquivo não encontrado neste aparelho"); } if (w) w.location = u; else location.href = u; })));
  $$("[data-rm]").forEach((b) => (b.onclick = guard(async () => { const a = byId("arquivos", b.dataset.rm); if (!confirm(`Excluir o arquivo ${a.nome}?`)) return; await DB.remove(a.path).catch(() => {}); await apagar("arquivos", a.id); const o = a.orcamentoId && byId("orcamentos", a.orcamentoId); if (o) await salvar("orcamentos", { ...o, arquivos: (o.arquivos || []).filter((x) => x !== a.id) }); route(); })));
}

// ================= Vendas e orçamentos =================
let abaVendas = "orcamentos", filtroOrc = "aberto", buscaV = "";
function vendas() {
  const q = norm(buscaV), ok = (x) => !q || norm(nomeCli(x.clienteId) + " " + (x.numero || "") + " " + (x.itens || []).map((i) => i.d).join(" ")).includes(q);
  let corpo;
  if (abaVendas === "orcamentos") {
    const l = S.orcamentos.filter((o) => (filtroOrc === "todos" || (o.status || "aberto") === filtroOrc) && ok(o)).sort((a, b) => (a.data < b.data ? 1 : -1));
    corpo = `<div class="bar"><div class="seg">${[["aberto", "Aguardando"], ["aprovado", "Aprovados"], ["recusado", "Recusados"], ["todos", "Todos"]].map(([k, t]) => `<button data-fo="${k}" class="${filtroOrc === k ? "on" : ""}">${t}</button>`).join("")}</div></div>
      ${l.length ? `<div class="list">${l.map(linhaOrc).join("")}</div>` : empty("Nenhum orçamento aqui.")}`;
  } else {
    const l = S.vendas.filter(ok).sort((a, b) => (a.data < b.data ? 1 : -1));
    corpo = l.length ? `<div class="list">${l.map(linhaVenda).join("")}</div>` : empty("Nenhuma venda ainda. Aprove um orçamento ou lance uma venda direta.");
  }
  return `<div class="head"><div><h1>Vendas</h1><p>Orçamentos gerados e vendas realizadas</p></div><div class="actions"><button class="btn ghost" id="n-venda">+ Venda direta</button><button class="btn" id="n-orc">+ Orçamento</button></div></div>
    <div class="bar"><div class="seg"><button data-av="orcamentos" class="${abaVendas === "orcamentos" ? "on" : ""}">Orçamentos (${S.orcamentos.length})</button><button data-av="vendas" class="${abaVendas === "vendas" ? "on" : ""}">Vendas (${S.vendas.length})</button></div><input class="grow" id="qv" type="search" placeholder="Buscar cliente, nº ou item" value="${esc(buscaV)}"></div>
    ${corpo}`;
}
BIND.vendas = () => {
  $("#n-orc").onclick = () => formOrcamento(); $("#n-venda").onclick = () => formVenda();
  $$("[data-av]").forEach((b) => (b.onclick = () => { abaVendas = b.dataset.av; route(); }));
  $$("[data-fo]").forEach((b) => (b.onclick = () => { filtroOrc = b.dataset.fo; route(); }));
  const q = $("#qv"); q.oninput = () => { buscaV = q.value; const p = q.selectionStart; route(); const n = $("#qv"); n.focus(); n.setSelectionRange(p, p); };
};

function formOrcamento(o = {}) {
  sheet(o.id ? `Editar orçamento ${o.numero}` : "Novo orçamento", `${semCli()}
    <label>Cliente *<select name="clienteId" required>${optCli(o.clienteId)}</select></label>
    <div class="two"><label>Data<input name="data" type="date" required value="${esc(o.data || hoje())}"></label><label>Nº do orçamento<input name="numero" value="${esc(o.numero || proxNumero())}"></label></div>
    ${itensHtml(o.itens)}
    <label>Observações<textarea name="obs" placeholder="Prazo de entrega, condições…">${esc(o.obs)}</textarea></label>
    <label>Anexar orçamento (PDF, foto, planilha)<input type="file" name="anexos" multiple></label>
    <p class="small muted" style="margin:-6px 0 0">O arquivo vai para a pasta do cliente.</p>
    <div class="actions"><button class="btn" type="submit">Salvar orçamento</button>${o.id ? '<button class="btn danger" type="button" id="del">Excluir</button>' : ""}</div>`,
  async (x, f) => {
    const itens = lerItens(f); if (!itens.length) throw new Error("coloque pelo menos um item");
    const item = { ...o, clienteId: x.clienteId, data: x.data, numero: x.numero.trim() || proxNumero(), obs: x.obs, itens, total: totalItens(itens), status: o.status || "aberto", arquivos: o.arquivos || [] };
    if (!o.id) item.id = uid();
    const fs = [...f.anexos.files];
    if (fs.length) toast("Enviando arquivo…");
    for (const file of fs) { const a = await enviarArquivo(file, item.clienteId, item.id); item.arquivos.push(a.id); }
    if (o.id) await salvar("orcamentos", item); else await novo("orcamentos", item);
    toast("Orçamento salvo"); location.hash = "#orcamento/" + item.id; route();
  },
  (f) => { ligarItens(f); $("#del", f) && ($("#del", f).onclick = guard(async () => { if (o.vendaId && byId("vendas", o.vendaId)) return toast("Este orçamento já virou venda. Exclua a venda antes."); if (!confirm(`Excluir o orçamento ${o.numero}? Os arquivos dele também serão excluídos.`)) return; for (const a of S.arquivos.filter((a) => a.orcamentoId === o.id)) { await DB.remove(a.path).catch(() => {}); await apagar("arquivos", a.id); } await apagar("orcamentos", o.id); fechar(); location.hash = "#vendas"; })); });
}
function orcamento(id) {
  const o = byId("orcamentos", id); if (!o) return empty("Orçamento não encontrado. <a href='#vendas'>Voltar</a>");
  const st = o.status || "aberto", arqs = S.arquivos.filter((a) => a.orcamentoId === id), v = o.vendaId && byId("vendas", o.vendaId);
  return `<p class="small noprint" style="margin:0 0 10px"><a href="#vendas" style="color:var(--mute)">← Vendas</a></p>
    <div class="head"><div><h1>Orçamento ${esc(o.numero)}</h1><p><a href="#cliente/${o.clienteId}">${esc(nomeCli(o.clienteId))}</a> · ${br(o.data)} · <span class="tag ${ST_ORC[st][1]}">${ST_ORC[st][0]}</span>${quem(o._autor) ? ` · por ${esc(quem(o._autor))}` : ""}</p></div>
    <div class="actions noprint">${st === "aberto" ? '<button class="btn" id="o-ap">Cliente aprovou → virar venda</button><button class="btn ghost" id="o-rec">Recusado</button>' : ""}${st !== "aberto" && !v ? '<button class="btn ghost" id="o-reab">Voltar para aguardando</button>' : ""}${v ? `<a class="btn" href="#venda/${v.id}">Ver a venda</a>` : ""}<button class="btn ghost" id="o-ed">Editar</button></div></div>
    <section class="sec">${tabelaItens(o.itens, o.total)}</section>
    ${o.obs ? `<section class="sec card"><h3>Observações</h3><p style="white-space:pre-wrap;margin:6px 0 0">${esc(o.obs)}</p></section>` : ""}
    <section class="sec"><h2>Arquivos</h2><div class="bar noprint"><label class="btn ghost sm">+ Anexar arquivo<input type="file" id="o-up" multiple hidden></label></div>${arqs.length ? `<div class="files">${arqs.map(linhaArq).join("")}</div>` : empty("Nenhum arquivo anexado.")}</section>`;
}
BIND.orcamento = (id) => {
  const o = byId("orcamentos", id); if (!o) return;
  $("#o-ed").onclick = () => formOrcamento(o);
  $("#o-ap") && ($("#o-ap").onclick = () => formVenda({ clienteId: o.clienteId, orcamentoId: o.id, itens: o.itens, total: o.total }));
  $("#o-rec") && ($("#o-rec").onclick = guard(async () => { await salvar("orcamentos", { ...o, status: "recusado" }); route(); }));
  $("#o-reab") && ($("#o-reab").onclick = guard(async () => { await salvar("orcamentos", { ...o, status: "aberto" }); route(); }));
  $("#o-up").onchange = guard(async (e) => { const fs = [...e.target.files]; if (!fs.length) return; toast("Enviando…"); const ids = []; for (const f of fs) ids.push((await enviarArquivo(f, o.clienteId, o.id)).id); await salvar("orcamentos", { ...o, arquivos: [...(o.arquivos || []), ...ids] }); toast("Arquivo salvo na pasta do cliente"); route(); });
  bindArqs();
};

function formVenda(v = {}) {
  const editando = !!v.id;
  sheet(editando ? "Editar venda" : v.orcamentoId ? "Confirmar venda" : "Nova venda", `${semCli()}
    <label>Cliente *<select name="clienteId" required>${optCli(v.clienteId)}</select></label>
    <label>Data da venda *<input name="data" type="date" required value="${esc(v.data || hoje())}"></label>
    ${itensHtml(v.itens)}
    <div class="two"><label>Forma de pagamento<select name="forma">${Object.entries(FORMAS).map(([k, t]) => `<option value="${k}" ${k === (v.forma || "pix") ? "selected" : ""}>${t}</option>`).join("")}</select></label>
    <label>Parcelas<select name="parcelas">${Array.from({ length: 12 }, (_, i) => i + 1).map((n) => `<option value="${n}" ${n === (Number(v.parcelas) || 1) ? "selected" : ""}>${n === 1 ? "À vista (1x)" : n + "x"}</option>`).join("")}</select></label></div>
    <div class="two"><label>Comissão (%)<input name="pct" inputmode="decimal" value="${esc(String(v.pct ?? pctPadrao()).replace(".", ","))}"></label>
    <label>1ª comissão em<input name="inicio" type="month" value="${esc(v.inicio || "")}"></label></div>
    <div class="card small" id="prev" style="padding:12px"></div>
    <label>Observações<textarea name="obs" placeholder="Nº do pedido na gráfica, prazo…">${esc(v.obs)}</textarea></label>
    <div class="actions"><button class="btn" type="submit">${editando ? "Salvar" : "Confirmar venda"}</button>${editando ? '<button class="btn danger" type="button" id="del">Excluir venda</button>' : ""}</div>`,
  async (x, f) => {
    const itens = lerItens(f); if (!itens.length) throw new Error("coloque pelo menos um item");
    const pct = num(x.pct); if (pct < 0 || pct > 100) throw new Error("a comissão precisa ficar entre 0 e 100%");
    const item = { ...v, clienteId: x.clienteId, data: x.data, itens, total: totalItens(itens), forma: x.forma, parcelas: Number(x.parcelas) || 1, pct, inicio: x.inicio || "", obs: x.obs };
    if (editando) await salvar("vendas", item);
    else { await novo("vendas", item); if (v.orcamentoId) { const o = byId("orcamentos", v.orcamentoId); if (o) await salvar("orcamentos", { ...o, status: "aprovado", vendaId: item.id }); } }
    toast("Venda salva"); location.hash = "#venda/" + item.id; route();
  },
  (f) => {
    const prev = () => {
      const tmp = { data: f.data.value || hoje(), total: totalItens(lerItens(f)), parcelas: f.parcelas.value, pct: num(f.pct.value), inicio: f.inicio.value };
      if (!f.inicio.value) f.inicio.placeholder = inicioComissao({ ...tmp, inicio: "" });
      const cs = comissoes(tmp), tot = cs.reduce((s, c) => s + c.valor, 0);
      $("#prev", f).innerHTML = cs.length > 1
        ? `<b>Comissão: ${R$(tot)}</b> em ${cs.length} meses<br><span class="muted">${R$(cs[0].valor)} por mês, de ${nomeMes(cs[0].mes)} a ${nomeMes(cs.at(-1).mes)}</span>`
        : `<b>Comissão: ${R$(tot)}</b><br><span class="muted">entra em ${nomeMes(cs[0].mes)}</span>`;
    };
    ligarItens(f, prev); ["data", "parcelas", "pct", "inicio", "forma"].forEach((k) => f[k].addEventListener("input", prev)); f.parcelas.addEventListener("change", prev); prev();
    $("#del", f) && ($("#del", f).onclick = guard(async () => { if (!confirm("Excluir esta venda? A comissão dela some dos relatórios.")) return; const o = v.orcamentoId && byId("orcamentos", v.orcamentoId); if (o) await salvar("orcamentos", { ...o, status: "aberto", vendaId: null }); await apagar("vendas", v.id); fechar(); location.hash = "#vendas"; }));
  });
}
function venda(id) {
  const v = byId("vendas", id); if (!v) return empty("Venda não encontrada. <a href='#vendas'>Voltar</a>");
  const cs = comissoes(v), tot = cs.reduce((s, c) => s + c.valor, 0), m = mesDe(hoje());
  const recebido = cs.filter((c) => c.mes <= m).reduce((s, c) => s + c.valor, 0);
  const o = v.orcamentoId && byId("orcamentos", v.orcamentoId);
  return `<p class="small noprint" style="margin:0 0 10px"><a href="#vendas" style="color:var(--mute)">← Vendas</a></p>
    <div class="head"><div><h1>Venda · ${R$(v.total)}</h1><p><a href="#cliente/${v.clienteId}">${esc(nomeCli(v.clienteId))}</a> · ${br(v.data)}${o ? ` · <a href="#orcamento/${o.id}">orçamento ${esc(o.numero)}</a>` : ""}${quem(v._autor) ? ` · por ${esc(quem(v._autor))}` : ""}</p></div><button class="btn ghost noprint" id="v-ed">Editar</button></div>
    <div class="figs"><div class="fig"><span>Pagamento</span><b style="font-size:17px">${FORMAS[v.forma] || ""}</b></div><div class="fig"><span>Parcelas</span><b>${Number(v.parcelas) > 1 ? v.parcelas + "x " + R$(r2(num(v.total) / v.parcelas)) : "À vista"}</b></div><div class="fig ac"><span>Comissão (${String(v.pct).replace(".", ",")}%)</span><b>${R$(tot)}</b></div><div class="fig"><span>Já recebida (até ${MES3[Number(m.slice(5)) - 1]})</span><b>${R$(recebido)}</b></div></div>
    <div class="grid2"><section class="sec"><h2>Itens</h2>${tabelaItens(v.itens, v.total)}</section>
    <section class="sec"><h2>Comissão mês a mês</h2><div class="tbl"><table><thead><tr><th>Mês</th><th>Parcela</th><th class="n">Comissão</th><th></th></tr></thead><tbody>${cs.map((c) => `<tr><td style="white-space:nowrap">${MES3[Number(c.mes.slice(5)) - 1]}/${c.mes.slice(0, 4)}</td><td>${c.n}/${c.de}${c.de > 1 ? " · " + R$(c.valorParcela) : ""}</td><td class="n">${R$(c.valor)}</td><td>${c.mes < m ? '<span class="tag gray">passou</span>' : c.mes === m ? '<span class="tag">este mês</span>' : ""}</td></tr>`).join("")}</tbody><tfoot><tr><td colspan="2">Total</td><td class="n">${R$(tot)}</td><td></td></tr></tfoot></table></div></section></div>
    ${v.obs ? `<section class="sec card"><h3>Observações</h3><p style="white-space:pre-wrap;margin:6px 0 0">${esc(v.obs)}</p></section>` : ""}`;
}
BIND.venda = (id) => { const v = byId("vendas", id); if (v) $("#v-ed").onclick = () => formVenda(v); };

// ================= Relatórios =================
let tipoRel = "mensal", mesRel = null, anoRel = null;
function relatorios() {
  mesRel = mesRel || mesDe(hoje()); anoRel = anoRel || String(new Date().getFullYear());
  const anos = [...new Set([String(new Date().getFullYear()), ...S.vendas.map((v) => v.data.slice(0, 4)), ...S.vendas.flatMap((v) => comissoes(v).map((c) => c.mes.slice(0, 4)))])].sort().reverse();
  const cab = `<div class="print-only" style="margin-bottom:12px">${brand()}</div>
    <div class="head"><div><h1>Relatório ${tipoRel === "mensal" ? "mensal" : "anual"}</h1><p>${tipoRel === "mensal" ? nomeMes(mesRel) : anoRel}</p></div>
    <div class="actions noprint"><button class="btn ghost" id="r-xls">Planilha (Excel)</button><button class="btn" id="r-pdf">Imprimir / PDF</button></div></div>
    <div class="bar noprint"><div class="seg"><button data-tr="mensal" class="${tipoRel === "mensal" ? "on" : ""}">Mensal</button><button data-tr="anual" class="${tipoRel === "anual" ? "on" : ""}">Anual</button></div>
    ${tipoRel === "mensal" ? `<button class="btn ghost sm" data-m="-1" aria-label="Mês anterior">‹</button><input type="month" id="r-mes" value="${mesRel}" style="width:auto"><button class="btn ghost sm" data-m="1" aria-label="Próximo mês">›</button>` : `<select id="r-ano" style="width:auto">${anos.map((a) => `<option ${a === anoRel ? "selected" : ""}>${a}</option>`).join("")}</select>`}</div>`;
  return cab + (tipoRel === "mensal" ? relMensal(mesRel) : relAnual(anoRel));
}
function dadosMes(m) {
  const vs = vendasNoMes(m).sort((a, b) => (a.data < b.data ? -1 : 1)), cs = comissaoNoMes(m).sort((a, b) => (a.venda.data < b.venda.data ? -1 : 1));
  const orcs = S.orcamentos.filter((o) => mesDe(o.data) === m);
  return { vs, cs, orcs, vendido: vs.reduce((s, v) => s + num(v.total), 0), comissao: cs.reduce((s, c) => s + c.valor, 0) };
}
function relMensal(m) {
  const d = dadosMes(m), porCli = {};
  d.vs.forEach((v) => { const k = v.clienteId; porCli[k] = porCli[k] || { n: 0, t: 0 }; porCli[k].n++; porCli[k].t += num(v.total); });
  const aprov = d.orcs.filter((o) => o.status === "aprovado").length;
  return `<div class="figs"><div class="fig"><span>Vendas no mês</span><b>${d.vs.length}</b></div><div class="fig"><span>Total vendido</span><b>${R$(d.vendido)}</b></div><div class="fig ac"><span>Comissão do mês</span><b>${R$(d.comissao)}</b></div><div class="fig"><span>Orçamentos (aprovados)</span><b>${d.orcs.length} (${aprov})</b></div></div>
    <section class="sec"><h2>Vendas realizadas</h2>${d.vs.length ? `<div class="tbl"><table><thead><tr><th>Data</th><th>Cliente</th><th>Pagamento</th><th class="n">Valor</th><th class="n">%</th><th class="n">Comissão total</th></tr></thead><tbody>${d.vs.map((v) => `<tr><td>${br(v.data)}</td><td><a href="#venda/${v.id}">${esc(nomeCli(v.clienteId))}</a></td><td>${FORMAS[v.forma] || ""}${Number(v.parcelas) > 1 ? " " + v.parcelas + "x" : ""}</td><td class="n">${R$(v.total)}</td><td class="n">${String(v.pct).replace(".", ",")}</td><td class="n">${R$(comissoes(v).reduce((s, c) => s + c.valor, 0))}</td></tr>`).join("")}</tbody><tfoot><tr><td colspan="3">Total</td><td class="n">${R$(d.vendido)}</td><td></td><td class="n">${R$(d.vs.reduce((s, v) => s + comissoes(v).reduce((a, c) => a + c.valor, 0), 0))}</td></tr></tfoot></table></div>` : empty("Nenhuma venda neste mês.")}</section>
    <section class="sec"><h2>Comissão que entra em ${MESES[Number(m.slice(5)) - 1]}</h2><p class="small muted" style="margin:-4px 0 10px">Inclui as parcelas de vendas feitas em meses anteriores.</p>${d.cs.length ? `<div class="tbl"><table><thead><tr><th>Venda</th><th>Cliente</th><th>Parcela</th><th class="n">Comissão</th></tr></thead><tbody>${d.cs.map((c) => `<tr><td>${br(c.venda.data)}</td><td>${esc(nomeCli(c.venda.clienteId))}</td><td>${c.de > 1 ? `${c.n}/${c.de}` : "à vista"}</td><td class="n">${R$(c.valor)}</td></tr>`).join("")}</tbody><tfoot><tr><td colspan="3">Total do mês</td><td class="n">${R$(d.comissao)}</td></tr></tfoot></table></div>` : empty("Nenhuma comissão neste mês.")}</section>
    ${Object.keys(porCli).length ? `<section class="sec"><h2>Por cliente</h2><div class="tbl"><table><thead><tr><th>Cliente</th><th class="n">Vendas</th><th class="n">Total</th></tr></thead><tbody>${Object.entries(porCli).sort((a, b) => b[1].t - a[1].t).map(([k, x]) => `<tr><td>${esc(nomeCli(k))}</td><td class="n">${x.n}</td><td class="n">${R$(x.t)}</td></tr>`).join("")}</tbody></table></div></section>` : ""}`;
}
function dadosAno(y) {
  const meses = Array.from({ length: 12 }, (_, i) => `${y}-${pad(i + 1)}`).map((m) => ({ m, ...dadosMes(m) }));
  return { meses, vendido: meses.reduce((s, x) => s + x.vendido, 0), comissao: meses.reduce((s, x) => s + x.comissao, 0), n: meses.reduce((s, x) => s + x.vs.length, 0) };
}
function relAnual(y) {
  const d = dadosAno(y), max = Math.max(1, ...d.meses.map((x) => x.vendido)), porCli = {};
  S.vendas.filter((v) => v.data.startsWith(y)).forEach((v) => { porCli[v.clienteId] = (porCli[v.clienteId] || 0) + num(v.total); });
  const futuro = S.vendas.flatMap(comissoes).filter((c) => c.mes > `${y}-12`).reduce((s, c) => s + c.valor, 0);
  return `<div class="figs"><div class="fig"><span>Vendas no ano</span><b>${d.n}</b></div><div class="fig"><span>Total vendido</span><b>${R$(d.vendido)}</b></div><div class="fig ac"><span>Comissão no ano</span><b>${R$(d.comissao)}</b></div><div class="fig"><span>Comissão para ${Number(y) + 1}+</span><b>${R$(futuro)}</b></div></div>
    <section class="sec card"><h2 style="margin-bottom:12px">Vendido por mês</h2><div class="bars">${d.meses.map((x) => `<div class="barrow"><span class="muted">${MES3[Number(x.m.slice(5)) - 1]}</span><span class="tr"><span class="fl" style="width:${(x.vendido / max) * 100}%"></span></span><b>${R$(x.vendido)}</b></div>`).join("")}</div></section>
    <section class="sec"><h2>Mês a mês</h2><div class="tbl"><table><thead><tr><th>Mês</th><th class="n">Vendas</th><th class="n">Vendido</th><th class="n">Comissão recebida</th></tr></thead><tbody>${d.meses.map((x) => `<tr><td>${MESES[Number(x.m.slice(5)) - 1]}</td><td class="n">${x.vs.length}</td><td class="n">${R$(x.vendido)}</td><td class="n">${R$(x.comissao)}</td></tr>`).join("")}</tbody><tfoot><tr><td>Total</td><td class="n">${d.n}</td><td class="n">${R$(d.vendido)}</td><td class="n">${R$(d.comissao)}</td></tr></tfoot></table></div></section>
    ${Object.keys(porCli).length ? `<section class="sec"><h2>Melhores clientes do ano</h2><div class="tbl"><table><thead><tr><th>Cliente</th><th class="n">Total comprado</th></tr></thead><tbody>${Object.entries(porCli).sort((a, b) => b[1] - a[1]).slice(0, 15).map(([k, t]) => `<tr><td>${esc(nomeCli(k))}</td><td class="n">${R$(t)}</td></tr>`).join("")}</tbody></table></div></section>` : ""}`;
}
function planilha() {
  const linhas = [], q = (v) => `"${String(v ?? "").replace(/"/g, '""')}"`, n = (v) => fmtNum(v);
  if (tipoRel === "mensal") {
    const d = dadosMes(mesRel);
    linhas.push([`Relatório mensal - ${nomeMes(mesRel)}`], [], ["VENDAS REALIZADAS"], ["Data", "Cliente", "CNPJ", "Itens", "Pagamento", "Parcelas", "Valor", "Comissão %", "Comissão total"]);
    d.vs.forEach((v) => { const c = byId("clientes", v.clienteId) || {}; linhas.push([br(v.data), nomeCli(v.clienteId), cnpjFmt(c.cnpj), (v.itens || []).map((i) => `${i.q}x ${i.d}`).join("; "), FORMAS[v.forma] || "", v.parcelas, n(v.total), n(v.pct), n(comissoes(v).reduce((s, x) => s + x.valor, 0))]); });
    linhas.push(["", "", "", "", "", "Total", n(d.vendido)], [], [`COMISSÃO QUE ENTRA EM ${nomeMes(mesRel).toUpperCase()}`], ["Data da venda", "Cliente", "Parcela", "Valor da parcela", "Comissão"]);
    d.cs.forEach((c) => linhas.push([br(c.venda.data), nomeCli(c.venda.clienteId), c.de > 1 ? `${c.n}/${c.de}` : "à vista", n(c.valorParcela), n(c.valor)]));
    linhas.push(["", "", "", "Total", n(d.comissao)]);
  } else {
    const d = dadosAno(anoRel);
    linhas.push([`Relatório anual - ${anoRel}`], [], ["Mês", "Vendas", "Vendido", "Comissão recebida"]);
    d.meses.forEach((x) => linhas.push([MESES[Number(x.m.slice(5)) - 1], x.vs.length, n(x.vendido), n(x.comissao)]));
    linhas.push(["Total", d.n, n(d.vendido), n(d.comissao)], [], ["TODAS AS VENDAS DO ANO"], ["Data", "Cliente", "Pagamento", "Parcelas", "Valor", "Comissão %", "Comissão total"]);
    S.vendas.filter((v) => v.data.startsWith(anoRel)).sort((a, b) => (a.data < b.data ? -1 : 1)).forEach((v) => linhas.push([br(v.data), nomeCli(v.clienteId), FORMAS[v.forma] || "", v.parcelas, n(v.total), n(v.pct), n(comissoes(v).reduce((s, x) => s + x.valor, 0))]));
  }
  const csv = "\ufeff" + linhas.map((l) => l.map(q).join(";")).join("\r\n");
  const a = document.createElement("a"); a.href = URL.createObjectURL(new Blob([csv], { type: "text/csv;charset=utf-8" }));
  a.download = tipoRel === "mensal" ? `relatorio-${mesRel}.csv` : `relatorio-${anoRel}.csv`; a.click(); setTimeout(() => URL.revokeObjectURL(a.href), 4000);
}
BIND.relatorios = () => {
  $$("[data-tr]").forEach((b) => (b.onclick = () => { tipoRel = b.dataset.tr; route(); }));
  $("#r-mes") && ($("#r-mes").onchange = (e) => { if (e.target.value) { mesRel = e.target.value; route(); } });
  $$("[data-m]").forEach((b) => (b.onclick = () => { mesRel = addMes(mesRel, Number(b.dataset.m)); route(); }));
  $("#r-ano") && ($("#r-ano").onchange = (e) => { anoRel = e.target.value; route(); });
  $("#r-pdf").onclick = () => print();
  $("#r-xls").onclick = planilha;
};

// ================= Ajustes =================
function ajustes() {
  const admin = !NUVEM || perfil?.admin;
  return `<div class="head"><div><h1>Ajustes</h1>${NUVEM ? `<p>${esc(perfil?.nome || "")} · ${esc(me?.email || "")}</p>` : "<p>Modo de teste</p>"}</div></div>
    <div class="grid2">
    <form class="card sec" id="aj" style="display:grid;gap:12px"><h2>Preferências</h2>
      <label>Comissão padrão (%)<input name="comissao" inputmode="decimal" value="${esc(String(pctPadrao()).replace(".", ","))}" ${admin ? "" : "disabled"}></label>
      <label>Avisar antes do atendimento<select name="antes">${[10, 15, 30, 60, 120].map((n) => `<option value="${n}" ${n === (Number(S.config.antes) || 30) ? "selected" : ""}>${n < 60 ? n + " minutos" : n / 60 + (n === 60 ? " hora" : " horas")}</option>`).join("")}</select></label>
      <div class="two"><label>Nome no topo<input name="titulo" value="${esc(S.config.titulo || "Almeida")}"></label><label>Subtítulo<input name="subtitulo" value="${esc(S.config.subtitulo || "Samara & Samira")}"></label></div>
      <div class="actions"><button class="btn" type="submit" ${admin ? "" : "disabled"}>Salvar</button><button class="btn ghost" type="button" id="aj-av">Testar aviso</button></div>
    </form>
    <div>
      ${NUVEM ? `<section class="card sec"><h2>Equipe</h2><p class="small muted" style="margin:4px 0 10px">Quem cria conta aparece aqui e precisa ser liberada.</p><div class="list">${S.membros.map((m) => `<div class="row" style="cursor:default"><div class="main"><span class="t">${esc(m.nome || m.email)}</span><span class="s">${esc(m.email)} · ${m.aprovado ? (m.admin ? "Administradora" : "Liberada") : "Aguardando"}</span></div>${perfil?.admin && m.user_id !== me.id ? `<button class="btn ${m.aprovado ? "ghost" : ""} sm" data-lib="${m.user_id}">${m.aprovado ? "Bloquear" : "Liberar"}</button>` : ""}</div>`).join("")}</div></section>` : ""}
      <section class="card sec"><h2>Cópia de segurança</h2><p class="small muted" style="margin:4px 0 10px">Baixa todos os dados num arquivo. ${NUVEM ? "Os arquivos anexados ficam na nuvem." : "Use também para levar os dados do teste para a nuvem."}</p><div class="actions"><button class="btn ghost" id="bk">Baixar cópia</button>${admin ? '<label class="btn ghost">Restaurar cópia<input type="file" id="rs" accept=".json,application/json" hidden></label>' : ""}</div></section>
      <section class="card sec"><h2>Ajuda</h2><div class="actions" style="margin-top:8px"><a class="btn ghost" href="manual.html" target="_blank" rel="noopener">Abrir o manual</a>${NUVEM ? '<button class="btn danger" id="sair">Sair</button>' : ""}</div></section>
    </div></div>`;
}
BIND.ajustes = () => {
  $("#aj").onsubmit = guard(async (e) => { e.preventDefault(); const x = Object.fromEntries(new FormData(e.target)); const pct = num(x.comissao); if (pct < 0 || pct > 100) throw new Error("comissão entre 0 e 100%"); S.config = { ...S.config, comissao: pct, antes: Number(x.antes), titulo: x.titulo.trim() || "Almeida", subtitulo: x.subtitulo.trim() }; await DB.config(); shell(); route(); toast("Ajustes salvos"); });
  $("#aj-av").onclick = async () => { if (!("Notification" in window)) return toast("Este navegador não mostra avisos"); const p = await Notification.requestPermission(); if (p !== "granted") return toast("Avisos bloqueados. Libere nas configurações do navegador."); avisar("Aviso de teste", "Os avisos estão funcionando ✓"); };
  $$("[data-lib]").forEach((b) => (b.onclick = guard(async () => { const m = S.membros.find((x) => x.user_id === b.dataset.lib); const { error } = await sb.from("membros").update({ aprovado: !m.aprovado }).eq("user_id", m.user_id); if (error) throw error; await DB.load(); route(); })));
  $("#sair") && ($("#sair").onclick = async () => { await sb.auth.signOut(); location.reload(); });
  $("#bk").onclick = () => { const d = { versao: 1, exportado: new Date().toISOString(), config: S.config, ...Object.fromEntries(COLS.map((c) => [c, S[c].map((x) => ({ ...limpo(x), id: x.id }))])) }; const a = document.createElement("a"); a.href = URL.createObjectURL(new Blob([JSON.stringify(d, null, 1)], { type: "application/json" })); a.download = `almeida-copia-${hoje()}.json`; a.click(); };
  $("#rs") && ($("#rs").onchange = guard(async (e) => {
    const f = e.target.files[0]; if (!f) return; const d = JSON.parse(await f.text()); if (!d.versao) throw new Error("arquivo inválido");
    if (!confirm("Restaurar a cópia? Itens com o mesmo código são substituídos; os outros continuam.")) return;
    let n = 0;
    for (const c of COLS) for (const item of d[c] || []) { if (byId(c, item.id)) await salvar(c, item); else await DB.add(c, item); n++; }
    if (d.config) { S.config = { ...S.config, ...d.config }; await DB.config(); }
    toast(`${n} itens restaurados`); route();
  }));
};

// ================= janela (formulários) =================
function sheet(titulo, html, onSubmit, after) {
  fechar();
  const bg = document.createElement("div"); bg.className = "sheet-bg";
  bg.innerHTML = `<div class="sheet" role="dialog" aria-modal="true" aria-label="${esc(titulo)}"><header><h2>${esc(titulo)}</h2><button class="x" type="button" aria-label="Fechar">×</button></header><form novalidate>${html}</form></div>`;
  document.body.append(bg);
  const f = $("form", bg);
  const fecha = () => fechar();
  $(".x", bg).onclick = fecha; bg.addEventListener("mousedown", (e) => { if (e.target === bg) fecha(); });
  $$("[data-close]", bg).forEach((a) => a.addEventListener("click", fecha));
  f.onsubmit = async (e) => {
    e.preventDefault(); if (!onSubmit) return;
    const falta = $$("[required]", f).find((i) => !i.value.trim());
    if (falta) { falta.focus(); toast("Preencha: " + (falta.closest("label")?.firstChild?.textContent || "campo obrigatório").replace("*", "").trim()); return; }
    const b = $("[type=submit]", f); b.disabled = true;
    try { const x = Object.fromEntries([...new FormData(f)].filter(([, v]) => typeof v === "string")); await onSubmit(x, f); fechar(); }
    catch (err) { console.error(err); toast("Não deu certo: " + (err.message || err)); b.disabled = false; }
  };
  after && after(f);
  setTimeout(() => { const i = $("input:not([type=hidden]):not([type=file]),select", f); if (i && matchMedia("(min-width:900px)").matches) i.focus(); }, 30);
}
const fechar = () => $$(".sheet-bg").forEach((x) => x.remove());
document.addEventListener("keydown", (e) => { if (e.key === "Escape") fechar(); });

// ================= login (só no modo nuvem) =================
function telaLogin(msg = "") {
  $("#app").innerHTML = `<main><div class="login"><form class="card" id="lf">${brand()}<p class="muted small" style="margin:0">Entre com seu e-mail e senha.</p>
    <div class="seg" style="display:grid;grid-template-columns:1fr 1fr"><button type="button" class="on" data-m="entrar">Entrar</button><button type="button" data-m="criar">Criar conta</button></div>
    <label id="l-nome" hidden>Seu nome<input name="nome" autocomplete="name"></label>
    <label>E-mail<input name="email" type="email" required autocomplete="email" inputmode="email"></label>
    <label>Senha<input name="senha" type="password" required minlength="6" autocomplete="current-password"></label>
    <button class="btn" type="submit" id="l-btn">Entrar</button>
    <p class="small" style="margin:0;color:var(--red)" id="l-msg" role="status">${esc(msg)}</p>
    <a class="small muted" href="manual.html" target="_blank">Ver o manual</a></form></div></main>`;
  let modo = "entrar";
  $$("[data-m]").forEach((b) => (b.onclick = () => { modo = b.dataset.m; $$("[data-m]").forEach((x) => x.classList.toggle("on", x === b)); $("#l-nome").hidden = modo !== "criar"; $("#l-btn").textContent = modo === "criar" ? "Criar conta" : "Entrar"; }));
  $("#lf").onsubmit = async (e) => {
    e.preventDefault();
    const x = Object.fromEntries(new FormData(e.target)), out = $("#l-msg"), b = $("#l-btn"); b.disabled = true; out.textContent = "";
    const r = modo === "criar" ? await sb.auth.signUp({ email: x.email.trim(), password: x.senha, options: { data: { nome: (x.nome || "").trim() } } }) : await sb.auth.signInWithPassword({ email: x.email.trim(), password: x.senha });
    b.disabled = false;
    if (r.error) { const m = r.error.message || ""; out.textContent = /invalid login/i.test(m) ? "E-mail ou senha errados." : /not confirmed/i.test(m) ? "Confirme o e-mail pelo link que chegou na sua caixa de entrada." : /already registered/i.test(m) ? "Esse e-mail já tem conta. Use Entrar." : /password/i.test(m) ? "A senha precisa ter pelo menos 6 caracteres." : "Não deu certo: " + m; return; }
    if (modo === "criar" && !r.data.session) { out.style.color = "var(--ac)"; out.textContent = "Conta criada. Abra o link que chegou no seu e-mail e depois entre aqui."; return; }
    iniciar();
  };
}
function telaAguardando(aviso = "") {
  $("#app").innerHTML = `<main><div class="login"><div class="card">${brand()}<h2>Quase lá</h2><p class="muted" style="margin:0">Sua conta foi criada. Agora a administradora precisa liberar o acesso em Ajustes › Equipe.</p>${aviso ? `<p class="small" style="color:var(--red);margin:0">${esc(aviso)}</p>` : ""}<div class="actions"><button class="btn" id="w-ok">Já liberou? Entrar</button><button class="btn ghost" id="w-sair">Sair</button></div></div></div></main>`;
  $("#w-ok").onclick = () => iniciar();
  $("#w-sair").onclick = async () => { await sb.auth.signOut(); location.reload(); };
}

// ================= início =================
let iniciado = false;
async function iniciar() {
  if (NUVEM) {
    const { data: { session } } = await sb.auth.getSession();
    if (!session) return telaLogin();
    me = session.user;
    const { data: p, error } = await sb.from("membros").select("*").eq("user_id", me.id).maybeSingle();
    perfil = p;
    if (error) return telaAguardando(`O banco recusou a leitura (${error.message || ""}). Rode o setup.sql no Supabase.`);
    if (!perfil?.aprovado) return telaAguardando();
  }
  try { await DB.load(); }
  catch (e) { console.error(e); $("#app").innerHTML = `<main><div class="login"><div class="card">${brand()}<p>Sem conexão com os dados. Confira a internet e abra de novo.</p><button class="btn" onclick="location.reload()">Tentar de novo</button></div></div></main>`; return; }
  if (!iniciado) {
    iniciado = true;
    window.addEventListener("hashchange", () => $("#main") && route());
    if (NUVEM) Nuvem.live();
    lembretes(); setInterval(lembretes, 60000);
    document.addEventListener("visibilitychange", () => { if (!document.hidden) lembretes(); });
  }
  shell(); route();
}
async function boot() {
  if ("serviceWorker" in navigator && location.protocol === "https:") navigator.serviceWorker.register("sw.js").catch(() => {});
  if (NUVEM) {
    if (!window.supabase) { $("#app").innerHTML = `<main><div class="login"><div class="card"><p>Sem internet para abrir agora. Tente de novo.</p><button class="btn" onclick="location.reload()">Tentar de novo</button></div></div></main>`; return; }
    sb = window.supabase.createClient(CONF.supabaseUrl, CONF.supabaseKey, { auth: { persistSession: true, autoRefreshToken: true } });
  }
  iniciar();
}
boot();
}
