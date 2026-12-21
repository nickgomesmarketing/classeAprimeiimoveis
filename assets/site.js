/* Classe A Prime Imóveis · scripts compartilhados por todas as páginas */
{
const WA = "5519992244516";
const waLink = t => "https://wa.me/" + WA + "?text=" + encodeURIComponent(t);
const $ = s => document.querySelector(s);
const $$ = s => [...document.querySelectorAll(s)];
const brl = n => isFinite(n) ? n.toLocaleString("pt-BR",{style:"currency",currency:"BRL",maximumFractionDigits:0}) : "R$ 0";
const brl2 = n => isFinite(n) ? n.toLocaleString("pt-BR",{style:"currency",currency:"BRL",minimumFractionDigits:2,maximumFractionDigits:2}) : "R$ 0,00";
const CIDADES = ["Nova Odessa","Americana","Santa Bárbara d'Oeste","Sumaré","Monte Mor","Paulínia","Hortolândia","Outra cidade"];
const reduce = matchMedia("(prefers-reduced-motion: reduce)").matches;
const hasIO = "IntersectionObserver" in window;

/* Links de WhatsApp e ano */
$$("[data-wa]").forEach(a => a.href = waLink(a.dataset.wa));
$$(".ano").forEach(e => e.textContent = new Date().getFullYear());

/* Cabeçalho, menu e submenu */
const hdr = $("#hdr");
const onScroll = () => { const y = window.scrollY; if (y > 24) hdr.classList.add("scrolled"); else if (y < 4) hdr.classList.remove("scrolled"); };
addEventListener("scroll", onScroll, {passive:true}); onScroll();
const burger = $("#burger");
const setMenu = open => { document.body.classList.toggle("menu-open", open); burger.setAttribute("aria-expanded", open); burger.setAttribute("aria-label", open ? "Fechar menu" : "Abrir menu"); };
burger.addEventListener("click", () => setMenu(!document.body.classList.contains("menu-open")));
const more = $("#more-b");
if (more){
  const box = more.parentElement;
  const setMore = open => { box.classList.toggle("open", open); more.setAttribute("aria-expanded", open); };
  more.addEventListener("click", e => { e.stopPropagation(); setMore(!box.classList.contains("open")); });
  document.addEventListener("click", e => { if (!box.contains(e.target)) setMore(false); });
  addEventListener("keydown", e => { if (e.key === "Escape") setMore(false); });
}

/* Headline com efeito de máquina de escrever */
const tw = $(".tw-h");
if (tw && !reduce){
  const t = tw.querySelector(".tw-type"), full = t.dataset.text;
  const hl = t.dataset.hl || "", hs = hl ? full.indexOf(hl) : -1, he = hs + hl.length;
  const esc = x => x.replace(/&/g, "&amp;").replace(/</g, "&lt;");
  const build = n => hs < 0 || n <= hs ? esc(full.slice(0, n)) : esc(full.slice(0, hs)) + '<span class="hl">' + esc(full.slice(hs, Math.min(n, he))) + "</span>" + (n > he ? esc(full.slice(he, n)) : "");
  tw.classList.add("tw-on");
  let i = 0;
  const step = () => {
    t.innerHTML = build(++i);
    if (i < full.length){ const ch = full[i - 1]; setTimeout(step, (ch === " " ? 70 : 40) + Math.random() * 45); }
    else setTimeout(() => tw.classList.add("tw-done"), 2600);
  };
  setTimeout(step, 400);
}

/* Revelar ao rolar */
if (hasIO && !reduce){
  const revObs = new IntersectionObserver(es => es.forEach(e => { if (e.isIntersecting){ const t = e.target; t.classList.remove("pre"); revObs.unobserve(t); setTimeout(() => { t.style.transitionDelay = ""; t.classList.add("shown"); }, t.classList.contains("rv-seq") ? 3200 : 1600); } }), {rootMargin:"0px 0px -8% 0px"});
  const vh = innerHeight;
  $$(".rv, .rv-photo, .rv-seq").forEach(el => {
    const sib = [...el.parentElement.children].filter(c => c.classList.contains("rv"));
    const i = sib.indexOf(el);
    if (el.getBoundingClientRect().top > vh * .92){ if (i > 0) el.style.transitionDelay = Math.min(i * 90, 360) + "ms"; el.classList.add("pre"); revObs.observe(el); }
    else if (el.classList.contains("rv-seq")){ el.classList.add("pre"); setTimeout(() => el.classList.remove("pre"), 500); setTimeout(() => el.classList.add("shown"), 3200); }
  });
}

/* Contador e barras */
const countUp = el => { const to = +el.dataset.count, pre = el.dataset.prefix || ""; if (reduce){ el.textContent = pre + to; return; } let t0; const step = t => { t0 ??= t; const p = Math.min((t - t0) / 1400, 1); el.textContent = pre + Math.round(to * (1 - Math.pow(1 - p, 3))); if (p < 1) requestAnimationFrame(step); }; requestAnimationFrame(step); };
const fillBars = box => box.querySelectorAll("i[data-w]").forEach(i => i.style.width = (i.dataset.w / 60 * 100) + "%");
const comps = $$(".comp");
if (hasIO && !reduce){
  const oneObs = new IntersectionObserver(es => es.forEach(e => { if (!e.isIntersecting) return; if (e.target.dataset.count) countUp(e.target); else fillBars(e.target); oneObs.unobserve(e.target); }), {threshold:.35});
  $$("[data-count]").forEach(el => oneObs.observe(el)); comps.forEach(c => oneObs.observe(c));
} else comps.forEach(fillBars);

/* Copiar */
$$("[data-copy]").forEach(b => b.addEventListener("click", async () => {
  const old = b.textContent;
  try { await navigator.clipboard.writeText(b.dataset.copy); b.textContent = "Copiado"; } catch(e){ b.textContent = b.dataset.copy; }
  setTimeout(() => b.textContent = old, 1800);
}));

/* Termos */
const dlg = $("#terms");
document.addEventListener("click", e => {
  const t = e.target.closest("[data-terms]"); if (!t) return;
  e.preventDefault();
  if (dlg.showModal) dlg.showModal(); else dlg.setAttribute("open", "");
  const target = t.dataset.terms === "termos" ? $("#h-termos") : $("#h-priv");
  setTimeout(() => target.scrollIntoView({block:"start"}), 30);
});
dlg.querySelector("[data-close]").addEventListener("click", () => dlg.close ? dlg.close() : dlg.removeAttribute("open"));
dlg.addEventListener("click", e => { if (e.target === dlg) dlg.close(); });

/* Campos em reais */
const num = el => +String(el.value).replace(/\D/g, "") || 0;
$$("[data-money]").forEach(el => el.addEventListener("input", () => { const n = num(el); el.value = n ? n.toLocaleString("pt-BR") : ""; }));
const guard = (btn, err, checks) => btn.addEventListener("click", e => {
  const bad = checks().find(c => !c.ok);
  if (bad){ e.preventDefault(); $(err).textContent = bad.msg; bad.el && bad.el.focus(); } else $(err).textContent = "";
});
const parcela = (P, n, i, sis) => {
  if (!P) return {first:0, last:0, total:0};
  if (sis === "SAC"){ const A = P / n; return {first:A + P * i, last:A + A * i, total:P + i * A * n * (n + 1) / 2}; }
  const f = P * i / (1 - Math.pow(1 + i, -n)); return {first:f, last:f, total:f * n};
};

/* Simulador completo */
if ($("#sim-full")){
  let mode = "imovel";
  const tabs = {imovel:$("#t-imovel"), renda:$("#t-renda")};
  const panes = {imovel:$("#p-imovel"), renda:$("#p-renda")};
  Object.entries(tabs).forEach(([k, b]) => b.addEventListener("click", () => {
    mode = k;
    Object.entries(tabs).forEach(([k2, b2]) => b2.setAttribute("aria-selected", k2 === k));
    Object.entries(panes).forEach(([k2, p]) => { p.hidden = k2 !== k; p.style.display = k2 === k ? "grid" : "none"; });
    calc();
  }));
  const val = n => $("input[name=" + n + "]:checked").value;
  let last = {};
  const pre = new URLSearchParams(location.search);
  if (pre.get("valor")) $("#s-valor").value = (+pre.get("valor")).toLocaleString("pt-BR");
  if (pre.get("entrada")) $("#s-entrada").value = (+pre.get("entrada")).toLocaleString("pt-BR");
  function calc(){
    const n = +val("prazo") * 12, sis = val("sis"), ia = +$("#s-juros").value / 100, i = Math.pow(1 + ia, 1/12) - 1;
    $("#s-juros-v").textContent = (+$("#s-juros").value).toLocaleString("pt-BR") + "%";
    $("#sis-h").textContent = sis === "SAC" ? "Parcela começa maior e diminui." : "Parcela fixa do início ao fim.";
    const warn = $("#o-warn"); warn.hidden = true;
    let V, E, P, renda;
    if (mode === "imovel"){
      V = num($("#s-valor")); E = Math.min(num($("#s-entrada")), V); P = Math.max(V - E, 0);
      const pct = V ? E / V * 100 : 0;
      $("#s-pct").textContent = Math.round(pct) + "% do valor do imóvel";
      if (V && pct < 20){ warn.hidden = false; warn.textContent = "Em geral, os bancos financiam até 80% do imóvel, então a entrada costuma ser de pelo menos 20%. No Minha Casa Minha Vida as regras podem ser outras: fale com a gente."; }
    } else {
      renda = num($("#s-renda")); E = num($("#s-entrada2"));
      const pmt = renda * .3;
      P = sis === "SAC" ? pmt / (1/n + i) : pmt * (1 - Math.pow(1 + i, -n)) / i;
      V = E > 0 ? Math.min(P + E, E / .2) : 0;
      if (E > 0 && P + E > E / .2){ P = V - E; warn.hidden = false; warn.textContent = "O valor foi limitado pela entrada: com " + brl(E) + " de entrada, o imóvel costuma ficar em até " + brl(E / .2) + ". Uma entrada maior ou o Minha Casa Minha Vida podem ampliar esse valor."; }
      if (!E){ P = 0; warn.hidden = false; warn.textContent = "Informe quanto você tem para a entrada, incluindo FGTS, para estimar o valor do imóvel."; }
    }
    const r = parcela(P, n, i, sis);
    const kv = $("#o-kv");
    if (mode === "imovel"){
      $("#o-k").textContent = "Primeira parcela estimada";
      $("#o-big").textContent = brl2(r.first);
      $("#o-sub").textContent = sis === "SAC" ? "Diminui ao longo do contrato até " + brl2(r.last) : "Parcela fixa durante " + n + " meses";
      kv.innerHTML = `<div>Valor financiado<b>${brl(P)}</b></div><div>Renda familiar sugerida<b>${brl(r.first / .3)}</b></div><div>Número de parcelas<b>${n}</b></div><div>Total pago ao banco<b>${brl(r.total)}</b></div>`;
    } else {
      $("#o-k").textContent = "Imóvel de até";
      $("#o-big").textContent = brl(V);
      $("#o-sub").textContent = "Com parcela inicial de até " + brl2(r.first) + " (30% da renda)";
      kv.innerHTML = `<div>Valor financiado<b>${brl(P)}</b></div><div>Entrada<b>${brl(E)}</b></div><div>Número de parcelas<b>${n}</b></div><div>Total pago ao banco<b>${brl(r.total)}</b></div>`;
    }
    last = {V, E, P, first:r.first, n, sis, ia, renda, mode};
    updSimLink();
  }
  ["#s-valor","#s-entrada","#s-renda","#s-entrada2","#s-juros"].forEach(s => $(s).addEventListener("input", calc));
  $$("input[name=prazo],input[name=sis]").forEach(r => r.addEventListener("change", calc));
  const simMsg = () => {
    const L = last, nome = $("#l-nome").value.trim();
    const base = L.mode === "imovel"
      ? `Valor do imóvel: ${brl(L.V)}\nEntrada (com FGTS): ${brl(L.E)}`
      : `Renda familiar: ${brl(L.renda)}\nEntrada (com FGTS): ${brl(L.E)}\nImóvel estimado: até ${brl(L.V)}`;
    return `Olá! Sou ${nome} e fiz uma simulação no site da Classe A Prime.\n\n${base}\nPrazo: ${L.n / 12} anos · ${L.sis === "SAC" ? "SAC" : "Price"}\nJuros de exemplo: ${(L.ia * 100).toLocaleString("pt-BR")}% ao ano\nPrimeira parcela estimada: ${brl2(L.first)}\nQuando pretendo comprar: ${$("#l-quando").value}\n\nQuero receber uma simulação real.`;
  };
  function updSimLink(){ $("#l-send").href = waLink(simMsg()); }
  ["#l-nome","#l-quando"].forEach(s => $(s).addEventListener("input", updSimLink));
  guard($("#l-send"), "#l-err", () => [
    {ok: $("#l-nome").value.trim().length > 1, msg:"Informe o seu nome.", el:$("#l-nome")},
    {ok: $("#l-aceite").checked, msg:"Para continuar, aceite a Política de Privacidade e os Termos de Uso.", el:$("#l-aceite")}
  ]);
  $("#f-sim").addEventListener("submit", e => e.preventDefault());
  calc();
}

/* Simulador Prime (página do simulador) */
if ($("#sim2")){
  const S = id => $("#" + id);
  const mode = () => $("input[name=s2m]:checked").value;
  const pz = () => +$("input[name=s2p]:checked").value;
  const sis = () => $("input[name=s2s]:checked").value;
  const pre = new URLSearchParams(location.search);
  if (pre.get("valor")) S("s2-valor").value = (+pre.get("valor")).toLocaleString("pt-BR");
  if (pre.get("entrada")) S("s2-ent").value = (+pre.get("entrada")).toLocaleString("pt-BR");
  const setMoney = (el, n) => el.value = n ? Math.round(n).toLocaleString("pt-BR") : "";
  const rate = () => { const ia = +S("s2-juros").value / 100; return {ia, i: Math.pow(1 + ia, 1/12) - 1}; };
  let last = {};
  // ligação entre campo de valor e régua
  S("s2-valor-r").addEventListener("input", e => { const V = +e.target.value, p = +S("s2-ent-r").value; setMoney(S("s2-valor"), V); setMoney(S("s2-ent"), V * p / 100); calc(); });
  S("s2-valor").addEventListener("input", () => { S("s2-valor-r").value = num(S("s2-valor")); calc(); });
  S("s2-ent-r").addEventListener("input", e => { setMoney(S("s2-ent"), num(S("s2-valor")) * e.target.value / 100); calc(); });
  S("s2-ent").addEventListener("input", () => { const V = num(S("s2-valor")); S("s2-ent-r").value = V ? Math.round(num(S("s2-ent")) / V * 100) : 0; calc(); });
  S("s2-renda-r").addEventListener("input", e => { setMoney(S("s2-renda"), +e.target.value); calc(); });
  S("s2-renda").addEventListener("input", () => { S("s2-renda-r").value = num(S("s2-renda")); calc(); });
  S("s2-ent2-r").addEventListener("input", e => { setMoney(S("s2-ent2"), +e.target.value); calc(); });
  S("s2-ent2").addEventListener("input", () => { S("s2-ent2-r").value = num(S("s2-ent2")); calc(); });
  ["s2-renda1","s2-juros"].forEach(id => S(id).addEventListener("input", calc));
  $$("input[name=s2m],input[name=s2p],input[name=s2s]").forEach(r => r.addEventListener("change", calc));
  const paintRange = r => { const p = (r.value - r.min) / (r.max - r.min) * 100; r.style.setProperty("--p", p + "%"); };

  function scenario(m, n, sisv){
    const {i} = rate();
    if (m === "imovel"){
      const V = num(S("s2-valor")), E = Math.min(num(S("s2-ent")), V), P = Math.max(V - E, 0);
      return {V, E, P, r: parcela(P, n, i, sisv), renda: num(S("s2-renda1"))};
    }
    const renda = num(S("s2-renda")), E = num(S("s2-ent2")), pmt = renda * .3;
    let P = sisv === "SAC" ? pmt / (1/n + i) : pmt * (1 - Math.pow(1 + i, -n)) / i;
    let V = E > 0 ? Math.min(P + E, E / .2) : 0; let lim = false;
    if (E > 0 && P + E > E / .2){ P = V - E; lim = true; }
    if (!E) P = 0;
    return {V, E, P, r: parcela(P, n, i, sisv), renda, lim};
  }
  function curve(P, n, i, sisv){
    const pts = []; for (let k = 0; k <= 24; k++){ const m = Math.round(k / 24 * (n - 1)); let v;
      if (sisv === "SAC"){ const A = P / n; v = A + (P - A * m) * i; } else v = P * i / (1 - Math.pow(1 + i, -n));
      pts.push(v); } return pts;
  }
  function calc(){
    const m = mode(), n = pz() * 12, sv = sis(), {ia, i} = rate();
    S("s2-p-imovel").hidden = m !== "imovel"; S("s2-p-renda").hidden = m !== "renda";
    S("s2-juros-v").textContent = (+S("s2-juros").value).toLocaleString("pt-BR") + "%";
    S("s2-sis-h").textContent = sv === "SAC" ? "Parcela começa maior e diminui." : "Parcela fixa do início ao fim.";
    $$("#sim2 input[type=range]").forEach(paintRange);
    const c = scenario(m, n, sv);
    // prazos com a parcela de cada opção
    $$("[data-pz]").forEach(el => { const cc = scenario(m, +el.dataset.pz * 12, sv); el.textContent = m === "imovel" ? brl(cc.r.first) + "/mês" : "até " + brl(cc.V); });
    const warn = S("s2-warn"); warn.hidden = true;
    const ep = c.V ? Math.round(c.E / c.V * 100) : 0;
    if (m === "imovel"){
      S("s2-ent-pct").textContent = ep + "%";
      S("s2-k").textContent = "Primeira parcela estimada";
      S("s2-big").textContent = brl2(c.r.first);
      S("s2-sub").textContent = sv === "SAC" ? "Diminui até " + brl2(c.r.last) + " no fim do contrato" : "Fixa durante as " + n + " parcelas";
      if (c.V && ep < 20){ warn.hidden = false; warn.textContent = "Em geral, os bancos financiam até 80% do imóvel, então a entrada costuma ser de pelo menos 20%. No Minha Casa Minha Vida as regras podem ser outras: fale com a gente."; }
    } else {
      S("s2-k").textContent = "Você pode buscar imóveis de até";
      S("s2-big").textContent = brl(c.V);
      S("s2-sub").textContent = "Com parcela inicial de até " + brl2(c.r.first) + " (30% da renda)";
      if (c.lim){ warn.hidden = false; warn.textContent = "O valor foi limitado pela entrada: com " + brl(c.E) + ", o imóvel costuma ficar em até " + brl(c.E / .2) + ". Uma entrada maior ou o Minha Casa Minha Vida podem ampliar esse valor."; }
      if (!c.E){ warn.hidden = false; warn.textContent = "Informe quanto você tem para a entrada, incluindo FGTS, para estimar o valor do imóvel."; }
    }
    // casinha que enche com a entrada
    const fillH = 325 * Math.min(ep, 100) / 100; S("s2-fill").setAttribute("y", 325 - fillH); S("s2-fill").setAttribute("height", fillH);
    S("s2-ep").textContent = ep + "%"; S("s2-fp").textContent = (100 - ep) + "%";
    // termômetro da renda
    const meter = S("s2-meter"), share = c.renda ? c.r.first / c.renda * 100 : 0;
    meter.classList.toggle("off", !c.renda);
    S("s2-meter-v").textContent = c.renda ? Math.round(share) + "%" : "";
    S("s2-mk").style.left = Math.min(share / 50 * 100, 100) + "%";
    S("s2-meter-t").textContent = !c.renda ? "Informe a renda para ver quanto a parcela pesa no mês."
      : share <= 30 ? "Dentro do limite que os bancos costumam aceitar (até cerca de 30% da renda)."
      : share <= 35 ? "No limite: alguns bancos podem pedir mais entrada ou um prazo maior."
      : "Acima do que os bancos costumam aceitar. Tente mais entrada ou um prazo maior.";
    meter.dataset.z = !c.renda ? "" : share <= 30 ? "ok" : share <= 35 ? "mid" : "hi";
    // gráfico SAC x Price
    const a = curve(c.P, n, i, "SAC"), b = curve(c.P, n, i, "PRICE"), mx = Math.max(...a, ...b, 1);
    const path = arr => arr.map((v, k) => (k ? "L" : "M") + (k / 24 * 300).toFixed(1) + " " + (86 - v / mx * 78).toFixed(1)).join(" ");
    S("s2-l-sac").setAttribute("d", path(a)); S("s2-l-pr").setAttribute("d", path(b));
    S("s2-svg").dataset.sel = sv; S("s2-chart-end").textContent = "Fim · " + pz() + " anos";
    S("s2-kv").innerHTML = m === "imovel"
      ? `<div>Valor financiado<b>${brl(c.P)}</b></div><div>Total pago ao banco<b>${brl(c.r.total)}</b></div><div>Renda sugerida<b>${brl(c.r.first / .3)}</b></div>`
      : `<div>Valor financiado<b>${brl(c.P)}</b></div><div>Entrada<b>${brl(c.E)}</b></div><div>Total pago ao banco<b>${brl(c.r.total)}</b></div>`;
    last = {m, V:c.V, E:c.E, renda:c.renda, first:c.r.first, n, sv, ia};
    upd();
  }
  const msg = () => { const L = last;
    const base = L.m === "imovel" ? `Valor do imóvel: ${brl(L.V)}\nEntrada (com FGTS): ${brl(L.E)}` + (L.renda ? `\nRenda familiar: ${brl(L.renda)}` : "")
      : `Renda familiar: ${brl(L.renda)}\nEntrada (com FGTS): ${brl(L.E)}\nImóvel estimado: até ${brl(L.V)}`;
    return `Olá! Sou ${S("s2-nome").value.trim()} e fiz uma simulação no site da Classe A Prime.\n\n${base}\nPrazo: ${L.n / 12} anos · ${L.sv === "SAC" ? "SAC" : "Price"}\nJuros de exemplo: ${(L.ia * 100).toLocaleString("pt-BR")}% ao ano\nPrimeira parcela estimada: ${brl2(L.first)}\nQuando pretendo comprar: ${S("s2-quando").value}\n\nQuero receber uma simulação real.`; };
  const upd = () => S("s2-send").href = waLink(msg());
  ["s2-nome","s2-quando"].forEach(id => S(id).addEventListener("input", upd));
  S("s2-go").addEventListener("click", () => { const f = S("f-sim2"); f.hidden = !f.hidden; S("s2-go").setAttribute("aria-expanded", !f.hidden); if (!f.hidden) S("s2-nome").focus(); });
  guard(S("s2-send"), "#s2-err", () => [
    {ok: S("s2-nome").value.trim().length > 1, msg:"Informe o seu nome.", el:S("s2-nome")},
    {ok: S("s2-aceite").checked, msg:"Para continuar, aceite a Política de Privacidade e os Termos de Uso.", el:S("s2-aceite")}
  ]);
  S("f-sim2").addEventListener("submit", e => e.preventDefault());
  if (pre.get("valor")){ const V = num(S("s2-valor")); S("s2-valor-r").value = V; S("s2-ent-r").value = V ? Math.round(num(S("s2-ent")) / V * 100) : 20; }
  calc();
}

/* Simulador rápido do início */
if ($("#mini")){
  const mini = () => {
    const V = num($("#m-valor")), E = Math.min(num($("#m-entrada")), V), i = Math.pow(1.115, 1/12) - 1;
    const r = parcela(Math.max(V - E, 0), 360, i, "SAC");
    $("#m-out").textContent = brl2(r.first);
    $("#m-go").href = "simulador.html?valor=" + V + "&entrada=" + E;
  };
  ["#m-valor","#m-entrada"].forEach(s => $(s).addEventListener("input", mini));
  mini();
}

/* Pedido de simulação (aba Simulação e contato): nada é calculado nem salvo, só monta a mensagem do WhatsApp */
if ($("#f-simc")){
  const q = new URLSearchParams(location.search);
  $("#sc-cidade").innerHTML = CIDADES.map(c => `<option>${c}</option>`).join("");
  const fmt = v => { const d = String(v).replace(/\D/g, "").replace(/^0+/, "").slice(0, 10); return d ? "R$ " + Number(d).toLocaleString("pt-BR") : ""; };
  $$("#f-simc [data-money]").forEach(el => el.addEventListener("input", () => { el.value = fmt(el.value); upd(); }));
  $("#sc-idade").addEventListener("input", e => { e.target.value = e.target.value.replace(/\D/g, "").slice(0, 2); upd(); });
  const imovel = (q.get("imovel") || "").slice(0, 120);
  if (q.get("valor")) $("#sc-valor").value = fmt(q.get("valor"));
  const val = id => $(id).value.trim() || "não informado";
  const msg = () => `Olá, Charlene! Sou ${$("#sc-nome").value.trim()} e quero uma simulação de financiamento.\n\n` +
    (imovel ? `Imóvel de interesse: ${imovel}\n` : "") +
    `Tipo de imóvel: ${$("#sc-tipo").value}\nCidade: ${$("#sc-cidade").value}\nValor do imóvel: ${val("#sc-valor")}\nEntrada disponível: ${val("#sc-entrada")}\nRenda familiar mensal: ${val("#sc-renda")}\nIdade: ${$("#sc-idade").value ? $("#sc-idade").value + " anos" : "não informada"}\nTipo de renda: ${$("#sc-trab").value}\nUsar FGTS: ${$("#sc-fgts").value}\n\nPode simular para mim?`;
  const upd = () => $("#sc-send").href = waLink(msg());
  $$("#f-simc input, #f-simc select").forEach(el => el.addEventListener("input", upd));
  $$("#f-simc select").forEach(el => el.addEventListener("change", upd));
  upd();
  guard($("#sc-send"), "#sc-err", () => [
    {ok: $("#sc-nome").value.trim().length > 1, msg:"Informe o seu nome.", el:$("#sc-nome")},
    {ok: $("#sc-aceite").checked, msg:"Para continuar, aceite a Política de Privacidade e os Termos de Uso.", el:$("#sc-aceite")}
  ]);
  $("#f-simc").addEventListener("submit", e => e.preventDefault());
}

/* Formulário de avaliação */
if ($("#f-sell")){
  $("#v-cidade").innerHTML = CIDADES.map(c => `<option>${c}</option>`).join("");
  const v = n => $("input[name=" + n + "]:checked").value;
  const sellMsg = () => `Olá! Sou ${$("#v-nome").value.trim()} e vim pelo site da Classe A Prime.\n\n${v("vobj")}.\nTipo de imóvel: ${$("#v-tipo").value}\nCidade: ${$("#v-cidade").value}\n\nPodem me ajudar com a avaliação?`;
  const updSell = () => $("#v-send").href = waLink(sellMsg());
  ["#v-nome","#v-tipo","#v-cidade"].forEach(s => $(s).addEventListener("input", updSell));
  $$("input[name=vobj]").forEach(r => r.addEventListener("change", updSell));
  updSell();
  guard($("#v-send"), "#v-err", () => [
    {ok: $("#v-nome").value.trim().length > 1, msg:"Informe o seu nome.", el:$("#v-nome")},
    {ok: $("#v-aceite").checked, msg:"Para continuar, aceite a Política de Privacidade e os Termos de Uso.", el:$("#v-aceite")}
  ]);
  $("#f-sell").addEventListener("submit", e => e.preventDefault());
}

/* Formulário de contato (início e contato) */
if ($("#f-lead")){
  $("#c-cidade").innerHTML = CIDADES.map(c => `<option>${c}</option>`).join("");
  const leadMsg = () => `Olá! Sou ${$("#c-nome").value.trim()} e vim pelo site da Classe A Prime.\n\n${$("input[name=cobj]:checked").value}.\nCidade: ${$("#c-cidade").value}\n\nPodem me ajudar?`;
  const updLead = () => $("#c-send").href = waLink(leadMsg());
  ["#c-nome","#c-cidade"].forEach(s => $(s).addEventListener("input", updLead));
  $$("input[name=cobj]").forEach(r => r.addEventListener("change", updLead));
  updLead();
  guard($("#c-send"), "#c-err", () => [
    {ok: $("#c-nome").value.trim().length > 1, msg:"Informe o seu nome.", el:$("#c-nome")},
    {ok: $("#c-aceite").checked, msg:"Para continuar, aceite a Política de Privacidade e os Termos de Uso.", el:$("#c-aceite")}
  ]);
  $("#f-lead").addEventListener("submit", e => e.preventDefault());
}

/* Formulário do corretor parceiro */
if ($("#f-corr")){
  $("#k-cidade").innerHTML = CIDADES.map(c => `<option>${c}</option>`).join("");
  const kMsg = () => `Olá, Charlene! Sou ${$("#k-nome").value.trim()} e vim pelo site da Classe A Prime.\n\nQuero ser corretor(a) parceiro(a).\n${$("input[name=kexp]:checked").value}.\nCidade: ${$("#k-cidade").value}\n\nPodemos conversar?`;
  const updK = () => $("#k-send").href = waLink(kMsg());
  ["#k-nome","#k-cidade"].forEach(s => $(s).addEventListener("input", updK));
  $$("input[name=kexp]").forEach(r => r.addEventListener("change", updK));
  updK();
  guard($("#k-send"), "#k-err", () => [
    {ok: $("#k-nome").value.trim().length > 1, msg:"Informe o seu nome.", el:$("#k-nome")},
    {ok: $("#k-aceite").checked, msg:"Para continuar, aceite a Política de Privacidade e os Termos de Uso.", el:$("#k-aceite")}
  ]);
  $("#f-corr").addEventListener("submit", e => e.preventDefault());
}

/* Imóveis de exemplo */
const IMOVEIS = [{"id":"casa-macknight","t":"casa","tipo":"Casa em condomínio","cid":"Santa Bárbara d'Oeste","bairro":"Condomínio Macknight","nome":"Casa com 3 suítes e piscina no Macknight","specs":["3 suítes","181 m²","Terreno 324 m²"],"preco":1590000,"dest":1,"ig":"p/DhIEZb4mjoL","desc":["181 m² de área construída em terreno de 324 m²","3 suítes amplas","Sala de estar, jantar e cozinha integradas, com ótima iluminação natural","Armários planejados em todos os ambientes","Área gourmet e piscina privativa","Garagem espaçosa","Condomínio com lazer completo e segurança"],"n":7},{"id":"casa-hipica","t":"casa","tipo":"Casa em condomínio","cid":"Nova Odessa","bairro":"Condomínio Estância Hípica","nome":"Casa nova com 4 suítes no Estância Hípica","specs":["4 suítes","445 m²","Terreno 1.000 m²"],"preco":0,"dest":1,"ig":"p/DhEe6gbgS3A","desc":["445 m² de área construída em terreno de 1.000 m²","Recém-construída, pronta para morar, com acabamento de alto padrão","4 suítes, sendo 1 no térreo","Área de lazer com piscina aquecida e ampla área gourmet","Aquecimento solar e automação","Condomínio com segurança 24 horas"],"n":8},{"id":"casa-solar-esmeraldas","t":"casa","tipo":"Casa térrea em condomínio","cid":"Nova Odessa","bairro":"Condomínio Solar das Esmeraldas","nome":"Casa térrea com 3 suítes no Solar das Esmeraldas","specs":["3 suítes","170 m²","Terreno 300 m²"],"preco":0,"dest":1,"ig":"p/DhIC-H3kU-U","desc":["170 m² de área construída em terreno de 300 m²","3 suítes, sendo 1 com closet, e lavabo","Piscina e área gourmet","Sistema de automação","Armários planejados em todos os ambientes","Condomínio com portaria 24h, academia, salão de festas, campo de futebol e quadra de tênis"],"n":7},{"id":"casa-portal-da-colina","t":"casa","tipo":"Casa térrea em condomínio","cid":"Americana","bairro":"Condomínio Portal da Colina","nome":"Casa térrea com 3 dormitórios no Portal da Colina","specs":["3 dorm. (1 suíte)","184 m²","Terreno 375 m²"],"preco":1680000,"desc":["184 m² de área construída em terreno de 375 m²","3 dormitórios, sendo 1 suíte master com closet","Ambientes climatizados e com armários planejados","Living amplo integrado à cozinha e ao lavabo, com pé-direito alto","Espaço gourmet ligado à área externa, com piscina estruturada pronta para receber o acabamento","Condomínio com segurança, quadra poliesportiva e área gourmet","Aceita financiamento e analisa permuta"],"n":8},{"id":"casa-caconde","t":"casa","tipo":"Casa de veraneio","cid":"Caconde","bairro":"Bairro Bela Estância","nome":"Casa de veraneio com 4 suítes em Caconde","specs":["4 suítes","292 m²","Terreno 902 m²"],"preco":0,"desc":["A pouco mais de 2 horas de Americana","292 m² de área construída em terreno de 902 m²","4 suítes, com suíte master com banheira de hidromassagem, e 8 banheiros","2 cozinhas completas com armários planejados","Lazer privativo com piscina aquecida, sauna e área gourmet com churrasqueira e chopeira","Garagem para 3 carros","Aceita financiamento e estuda permuta"],"n":8},{"id":"sobrado-reserva-da-mata","t":"casa","tipo":"Sobrado em condomínio","cid":"Nova Odessa","bairro":"Condomínio Reserva da Mata","nome":"Sobrado novo no Reserva da Mata","specs":["3 dorm. (1 suíte)","2 vagas","96 m²"],"preco":650000,"desc":["Sobrado novo, pronto para morar, com 96 m²","3 quartos, sendo 1 suíte, todos com armários planejados","Lavabo e banheiro social","Cozinha planejada com eletrodomésticos","Garagem para 2 carros","Condomínio com portaria 24h, piscinas, academia, salão de festas, quadra, playground e pet place","Ao lado do Supermercado Pague Menos"],"n":7},{"id":"casa-jardim-paulistano","t":"casa","tipo":"Casa","cid":"Americana","bairro":"Jardim Paulistano","nome":"Casa com 3 dormitórios no Jardim Paulistano","specs":["3 dorm. (1 suíte)","3 vagas","183 m²"],"preco":460000,"desc":["183 m²","3 dormitórios, sendo 1 suíte, todos com armários planejados","Sala de TV ampla com ar-condicionado","Cozinha planejada","Área de churrasqueira ampla no andar de cima","Garagem para 3 carros e portão automático","Perto da Av. São Jerônimo e da Nove de Julho","Aceita financiamento"],"n":8},{"id":"casa-jardim-novo-parana","t":"casa","tipo":"Casa","cid":"Sumaré","bairro":"Jardim Novo Paraná","nome":"Casa com 3 dormitórios no Jardim Novo Paraná","specs":["3 dorm. (1 suíte)","2 banheiros","216 m²"],"preco":0,"desc":["216 m² de área construída","3 dormitórios, sendo 1 suíte","Sala de estar e cozinha ampla","2 banheiros","Espaço externo amplo para projetar uma área gourmet","Perto de supermercados, Atacadão, Havan, farmácias e hospital","Documentação pronta para financiamento"],"n":6},{"id":"casa-cerejeiras","t":"casa","tipo":"Casa em condomínio","cid":"Nova Odessa","bairro":"Condomínio Cerejeiras","nome":"Casa com 2 quartos no Condomínio Cerejeiras","specs":["2 dorm.","2 vagas","75 m²"],"preco":378000,"desc":["75 m²","2 quartos no andar de cima","Móveis planejados em todos os ambientes","Banheiro social e lavabo","Área externa coberta","Garagem para 2 carros","Condomínio com 2 piscinas, academia, salão de festas, churrasqueiras, brinquedoteca e mercadinho"],"n":6},{"id":"apto-sao-domingos","t":"apto","tipo":"Apartamento","cid":"Americana","bairro":"São Domingos","nome":"Apartamento de 132 m² no São Domingos","specs":["3 dorm. (1 suíte)","132 m²"],"preco":0,"desc":["132 m² de área privativa","3 dormitórios, sendo 1 suíte, todos com armários planejados","Salas de estar e jantar integradas","Cozinha planejada","Condomínio com churrasqueira e salão de festas","Perto de comércio, serviços e vias de acesso"],"n":8},{"id":"apto-terra-brasil","t":"apto","tipo":"Apartamento","cid":"Nova Odessa","bairro":"Condomínio Terra Brasil","nome":"Apartamento com 2 quartos no Terra Brasil","specs":["2 dorm.","1 vaga","58 m²"],"preco":0,"desc":["58 m² de área privativa","2 quartos, 1 com armários planejados e ar-condicionado","Cozinha e lavanderia com armários","1 vaga coberta","Aceita financiamento"],"n":7},{"id":"apto-parque-aspen","t":"apto","tipo":"Apartamento","cid":"Americana","bairro":"Parque Aspen","nome":"Apartamento no Parque Aspen","specs":["39 m²"],"preco":0,"desc":["39 m²","No Condomínio Parque Aspen, bairro Morada do Sol"],"n":4},{"id":"terreno-solar-esmeraldas","t":"terreno","tipo":"Terreno em condomínio","cid":"Nova Odessa","bairro":"Condomínio Solar das Esmeraldas","nome":"Terreno plano de 300 m² no Solar das Esmeraldas","specs":["300 m²","Plano"],"preco":0,"ig":"reel/DhGBsvlxsFF","desc":["300 m², plano e pronto para construir","Na Av. Rodolfo Kivitz, perto dos mercados São Vicente e Crema","Condomínio com portaria 24h, playground, salão de festas, campo de futebol e quadra de areia"],"n":5},{"id":"terreno-florenca","t":"terreno","tipo":"Terreno em condomínio","cid":"Nova Odessa","bairro":"Condomínio Jardim Florença","nome":"Terreno de 432 m² no Jardim Florença","specs":["432 m²","Parte alta"],"preco":372000,"desc":["432 m², na parte alta do condomínio","Condomínio com lazer completo e segurança 24 horas","Perto do comércio de Nova Odessa e com acesso fácil às rodovias","Valor à vista"],"n":7},{"id":"terreno-vila-america-488","t":"terreno","tipo":"Terreno em condomínio","cid":"Nova Odessa","bairro":"Condomínio Vila América","nome":"Terreno de 488 m² no Vila América","specs":["488 m²","Parte alta"],"preco":402000,"desc":["488 m², na parte alta do condomínio","Lazer premium: piscina, academia, quadras, beach tennis, playground, pet place e salão de jogos","Mais de 139 mil m² de área verde","Portaria 24 horas","Documentação pronta para financiamento"],"n":6},{"id":"terreno-vila-america-315","t":"terreno","tipo":"Terreno em condomínio","cid":"Nova Odessa","bairro":"Condomínio Vila América","nome":"Terreno de 315 m² no Vila América","specs":["315 m²","Parte alta"],"preco":260000,"desc":["315 m², na parte alta do condomínio","Lazer premium: piscina, academia, quadras, beach tennis, playground, pet place e salão de jogos","Mais de 139 mil m² de área verde","Portaria 24 horas"],"n":7},{"id":"terreno-vila-america-316","t":"terreno","tipo":"Terreno em condomínio","cid":"Nova Odessa","bairro":"Condomínio Vila América","nome":"Terreno plano de 316 m² no Vila América","specs":["316 m²","Plano"],"preco":255000,"desc":["316 m², plano e pronto para construir, na parte alta do condomínio","Lazer premium com piscina, quadras, playground, churrasqueira e salões de festas e de jogos","Mais de 139 mil m² de área verde","Segurança 24 horas","A 20 km de Campinas","Aceita financiamento"],"n":6},{"id":"terreno-recanto-das-aguas","t":"terreno","tipo":"Terreno em condomínio","cid":"Nova Odessa","bairro":"Condomínio Recanto das Águas","nome":"Terreno de esquina no Recanto das Águas","specs":["311 m²","Esquina"],"preco":0,"desc":["311 m², de esquina","Ideal para financiamento de terreno e construção","Na Av. Rodolfo Kivitz, perto do Supermercado Crema","Condomínio com quadras, churrasqueiras, playgrounds, bosque e lagoa natural"],"n":3},{"id":"terreno-quinta-dos-romeiros","t":"terreno","tipo":"Terreno em condomínio","cid":"Americana","bairro":"Residencial Quinta dos Romeiros","nome":"Terreno de 220 m² no Quinta dos Romeiros","specs":["220 m²","Pronto para construir"],"preco":220000,"desc":["220 m², pronto para construir","Cercado por uma extensa área verde","Lazer com piscinas, academia, quadras, campo de futebol, pista de skate, pet place e pista de caminhada","Aceita financiamento"],"n":7},{"id":"terreno-12-de-novembro","t":"terreno","tipo":"Terreno","cid":"Americana","bairro":"Centro","nome":"Terreno residencial e comercial na Rua 12 de Novembro","specs":["300 m²","Zoneamento misto"],"preco":0,"desc":["300 m², plano e pronto para construir","Zoneamento misto: residencial e comercial","Perto de restaurantes, comércio, avenidas e saídas para rodovias","Documentação em ordem"],"n":2}];
const cards = $("#cards");
const IMG = (p, n) => `assets/img/imoveis/${p.id}-${n}.jpg`;
const precoTxt = p => p.preco ? brl(p.preco) : "Sob consulta";
const simLink = p => p.preco ? `contato.html?valor=${p.preco}&imovel=${encodeURIComponent(p.nome)}#simular` : `contato.html?imovel=${encodeURIComponent(p.nome)}#simular`;
const waImovel = p => waLink(`Olá! Tenho interesse no imóvel "${p.nome}" (${p.tipo} em ${p.cid}) que vi no site da Classe A Prime.` + (p.preco ? ` Valor anunciado: ${brl(p.preco)}.` : " Pode me passar o valor e mais detalhes?"));
const IC = {
  dorm:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"><path d="M3 18V8M3 14h18v4M21 14v-2a3 3 0 0 0-3-3h-7v5"/><circle cx="7" cy="11" r="1.6"/></svg>',
  vaga:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"><path d="M5 16l1.5-5A2 2 0 0 1 8.4 9.6h7.2a2 2 0 0 1 1.9 1.4L19 16"/><rect x="3" y="16" width="18" height="3" rx="1"/><circle cx="7.5" cy="19.5" r="1"/><circle cx="16.5" cy="19.5" r="1"/></svg>',
  area:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"><path d="M4 4h6M4 4v6M20 20h-6M20 20v-6M4 4l6 6M20 20l-6-6"/></svg>',
  ok:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M5 12.5l4.5 4.5L19 7.5"/></svg>'
};
const ico = t => /dorm|suíte/.test(t) ? IC.dorm : /vaga/.test(t) ? IC.vaga : /m²/.test(t) ? IC.area : IC.ok;
const esc = x => String(x).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/"/g, "&quot;");

/* Ficha do imóvel (galeria + descrição) */
let imv = null, imvP = null, imvI = 0, imvBack = null;
const imvShow = i => {
  if (!imvP) return;
  imvI = (i + imvP.n) % imvP.n;
  const main = imv.querySelector(".imv-main img");
  main.src = IMG(imvP, imvI); main.alt = `${imvP.nome}, foto ${imvI + 1} de ${imvP.n}`;
  imv.querySelector(".imv-count").textContent = `${imvI + 1} / ${imvP.n}`;
  imv.querySelectorAll(".imv-th button").forEach((b, k) => b.setAttribute("aria-current", k === imvI));
  const th = imv.querySelector(".imv-th"), cur = th.querySelector(`button[aria-current="true"]`); if (cur) th.scrollTo({left: cur.offsetLeft - th.clientWidth / 2 + cur.clientWidth / 2, behavior:"smooth"});
};
const imvClose = () => { if (!imv || imv.hidden) return; imv.hidden = true; document.documentElement.classList.remove("imv-on"); if (location.hash === "#" + (imvP && imvP.id)) history.replaceState(null, "", location.pathname + location.search); if (imvBack) imvBack.focus(); };
const imvOpen = (id, from, start) => {
  const p = IMOVEIS.find(x => x.id === id); if (!p) return;
  if (!imv){
    imv = document.createElement("div"); imv.className = "imv"; imv.hidden = true;
    imv.innerHTML = `<div class="imv-bg" data-x></div><div class="imv-box" role="dialog" aria-modal="true" aria-labelledby="imv-h"><button type="button" class="imv-x" data-x aria-label="Fechar">×</button><div class="imv-gal"><div class="imv-main"><img src="" alt=""><button type="button" class="imv-nav imv-prev" aria-label="Foto anterior"><svg class="ico"><use href="#arrow"/></svg></button><button type="button" class="imv-nav imv-next" aria-label="Próxima foto"><svg class="ico"><use href="#arrow"/></svg></button><span class="imv-count"></span></div><div class="imv-th"></div></div><div class="imv-info"></div></div>`;
    document.body.appendChild(imv);
    imv.addEventListener("click", e => { if (e.target.closest("[data-x]")) imvClose(); const t = e.target.closest(".imv-th button"); if (t) imvShow(+t.dataset.i); });
    imv.querySelector(".imv-prev").addEventListener("click", () => imvShow(imvI - 1));
    imv.querySelector(".imv-next").addEventListener("click", () => imvShow(imvI + 1));
    addEventListener("keydown", e => { if (!imv || imv.hidden) return; if (e.key === "Escape") imvClose(); if (e.key === "ArrowRight") imvShow(imvI + 1); if (e.key === "ArrowLeft") imvShow(imvI - 1); });
    let sx = null; const m = imv.querySelector(".imv-main");
    m.addEventListener("touchstart", e => sx = e.touches[0].clientX, {passive:true});
    m.addEventListener("touchend", e => { if (sx === null) return; const dx = e.changedTouches[0].clientX - sx; if (Math.abs(dx) > 40) imvShow(imvI + (dx < 0 ? 1 : -1)); sx = null; });
  }
  imvP = p; imvBack = from || null;
  imv.querySelector(".imv-th").innerHTML = Array.from({length:p.n}, (_, k) => `<button type="button" data-i="${k}" aria-label="Ver foto ${k + 1}"><img src="${IMG(p, k)}" alt="" loading="lazy"></button>`).join("");
  imv.querySelector(".imv-info").innerHTML = `<span class="imv-k">${esc(p.tipo)} · ${esc(p.cid)}</span><h2 id="imv-h">${esc(p.nome)}</h2><span class="imv-b">${esc(p.bairro)}</span>
    <div class="specs">${p.specs.map(s => `<span>${ico(s)}${esc(s)}</span>`).join("")}</div>
    <ul class="imv-d">${p.desc.map(d => `<li>${IC.ok}<span>${esc(d)}</span></li>`).join("")}</ul>
    <div class="imv-pr"><small>Valor de venda</small><b>${precoTxt(p)}</b></div>
    <div class="imv-a"><a class="btn btn-p" href="${waImovel(p)}" target="_blank" rel="noopener"><svg class="ico"><use href="#wa"/></svg>Quero visitar</a><a class="btn btn-o" href="${simLink(p)}">Simular financiamento</a></div>
    ${p.ig ? `<a class="imv-ig" href="https://www.instagram.com/classeaprime.imoveis/${p.ig}/" target="_blank" rel="noopener">Ver o post no Instagram<svg class="ico"><use href="#arrow"/></svg></a>` : ""}`;
  imv.hidden = false; document.documentElement.classList.add("imv-on");
  imvShow(start || 0);
  if (location.hash !== "#" + p.id) history.replaceState(null, "", "#" + p.id);
  imv.querySelector(".imv-x").focus();
};
document.addEventListener("click", e => { const b = e.target.closest("[data-imv]"); if (b){ e.preventDefault(); const ph = b.closest(".ph"); imvOpen(b.dataset.imv, b, ph ? +ph.dataset.i || 0 : 0); } });

if (cards){
  const limit = +cards.dataset.limit || IMOVEIS.length;
  const feat = cards.dataset.featured === "1";
  const card = (p, big) => `<article class="card${big ? " card-feat" : ""}"><div class="ph has-img" data-id="${p.id}" data-i="0"><img src="${IMG(p, "c")}" alt="${esc(p.nome)}, foto 1 de ${p.n}" loading="lazy" width="880" height="660"><a class="ph-link" href="#${p.id}" data-imv="${p.id}" aria-label="Ver fotos e detalhes: ${esc(p.nome)}"></a>${p.dest ? `<span class="tag">Destaque</span>` : ""}<span class="ph-n"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round"><rect x="3" y="5" width="18" height="14" rx="2"/><circle cx="9" cy="10" r="1.6"/><path d="M21 16l-5-5-8 8"/></svg><span><b>1</b>/${p.n}</span></span>${p.n > 1 ? `<button type="button" class="ph-arw ph-prev" data-ph="-1" aria-label="Foto anterior"><svg class="ico"><use href="#arrow"/></svg></button><button type="button" class="ph-arw ph-next" data-ph="1" aria-label="Próxima foto"><svg class="ico"><use href="#arrow"/></svg></button>` : ""}<span class="card-city">${esc(p.cid)}</span></div><div class="b"><span class="loc">${esc(p.tipo)} · ${esc(p.bairro)}</span><h3><a href="#${p.id}" data-imv="${p.id}">${esc(p.nome)}</a></h3><div class="specs">${p.specs.map(s => `<span>${ico(s)}${esc(s)}</span>`).join("")}</div><div class="act"><div class="pr"><small>Valor de venda</small><span class="price${p.preco ? "" : " price-c"}">${precoTxt(p)}</span></div><div class="card-cta"><a class="btn btn-p" href="${waImovel(p)}" target="_blank" rel="noopener">Tenho interesse<svg class="ico"><use href="#arrow"/></svg></a><button type="button" class="card-sim" data-imv="${p.id}">Ver fotos e detalhes</button></div></div></div></article>`;
  const sel = $("#f-cid");
  let fT = "todos", fC = "";
  const match = p => (fT === "todos" || p.t === fT) && (!fC || p.cid === fC);
  if (sel){ [...new Set(IMOVEIS.map(p => p.cid))].sort((a, b) => a.localeCompare(b, "pt")).forEach(c => sel.insertAdjacentHTML("beforeend", `<option>${esc(c)}</option>`)); }
  const counts = () => $$("[data-n]").forEach(el => { const f = el.dataset.n; el.textContent = IMOVEIS.filter(p => (f === "todos" || p.t === f) && (!fC || p.cid === fC)).length; });
  const render = () => { const list = IMOVEIS.filter(match).slice(0, limit); const big = feat && fT === "todos" && !fC;
    let html = list.map((p, k) => card(p, big && k === 0)).join("");
    if (!list.length) html = `<p class="cards-empty">Nenhum imóvel com esse filtro agora. <a href="${waLink("Olá! Vim pelo site e não encontrei o imóvel que procuro. Posso contar o que preciso?")}" target="_blank" rel="noopener">Conte o que você procura</a> e a equipe busca para você.</p>`;
    const rest = list.length - (big ? 1 : 0);
    if (feat && list.length && rest % 3 !== 0) html += `<a class="card card-sell" href="vender.html"><span class="cs-i"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"><path d="M3 12V4h8l10 10-8 8z"/><circle cx="7.5" cy="8.5" r="1.4"/></svg></span><b>Quer vender o seu imóvel?</b><span>Avaliamos com base no mercado da região e anunciamos nos principais portais.</span><span class="cs-l">Solicitar avaliação<svg class="ico"><use href="#arrow"/></svg></span></a>`;
    cards.innerHTML = html; counts(); };
  $$(".filters button").forEach(b => b.addEventListener("click", () => { $$(".filters button").forEach(x => x.setAttribute("aria-pressed", x === b)); fT = b.dataset.f; render(); }));
  if (sel) sel.addEventListener("change", () => { fC = sel.value; render(); });
  render();
}
/* setas e arraste nas fotos dos cartões */
const phGo = (ph, d) => {
  const p = IMOVEIS.find(x => x.id === ph.dataset.id); if (!p || p.n < 2) return;
  const i = ((+ph.dataset.i || 0) + d + p.n) % p.n; ph.dataset.i = i;
  const img = ph.querySelector("img"); img.src = i === 0 ? IMG(p, "c") : IMG(p, i); img.alt = `${p.nome}, foto ${i + 1} de ${p.n}`;
  ph.querySelector(".ph-n b").textContent = i + 1;
  const nx = new Image(); nx.src = IMG(p, (i + 1) % p.n || "c");
};
document.addEventListener("click", e => { const b = e.target.closest("[data-ph]"); if (b){ e.preventDefault(); e.stopPropagation(); phGo(b.closest(".ph"), +b.dataset.ph); } }, true);
let phX = null, phY = null;
document.addEventListener("touchstart", e => { const ph = e.target.closest(".card .ph[data-id]"); if (ph){ phX = e.touches[0].clientX; phY = e.touches[0].clientY; } else phX = null; }, {passive:true});
document.addEventListener("touchend", e => { if (phX === null) return; const ph = e.target.closest(".card .ph[data-id]"); if (!ph) return; const dx = e.changedTouches[0].clientX - phX, dy = e.changedTouches[0].clientY - phY; if (Math.abs(dx) > 40 && Math.abs(dx) > Math.abs(dy)){ phGo(ph, dx < 0 ? 1 : -1); ph.dataset.sw = Date.now(); } phX = null; });
document.addEventListener("click", e => { const ph = e.target.closest(".card .ph[data-id]"); if (ph && ph.dataset.sw && Date.now() - ph.dataset.sw < 400){ e.preventDefault(); e.stopPropagation(); } }, true);
const imvHash = () => { const id = location.hash.slice(1); if (id && IMOVEIS.some(p => p.id === id)) imvOpen(id); };
imvHash(); addEventListener("hashchange", imvHash);

/* Filtro dos conteúdos */
if ($("[data-pf]")){
  const bs = $$("[data-pf] button");
  bs.forEach(b => b.addEventListener("click", () => {
    bs.forEach(x => x.setAttribute("aria-pressed", x === b));
    const c = b.dataset.c;
    $$("#pcs .pc").forEach(p => { p.hidden = !(c === "todos" || p.dataset.cat === c); p.classList.toggle("pc-feat-off", c !== "todos"); });
  }));
}

/* Carrossel de lançamentos */
$$("[data-car]").forEach(track => {
  const box = track.closest(".lanc"), prev = box.querySelector(".lc-prev"), next = box.querySelector(".lc-next");
  const step = () => { const c = track.querySelector(".lc"); return c ? c.getBoundingClientRect().width + 18 : 300; };
  const go = d => { const max = track.scrollWidth - track.clientWidth - 2;
    if (d > 0 && track.scrollLeft >= max) track.scrollTo({left:0, behavior:"smooth"});
    else if (d < 0 && track.scrollLeft <= 2) track.scrollTo({left:max, behavior:"smooth"});
    else track.scrollBy({left:d * step(), behavior:"smooth"}); };
  prev.addEventListener("click", () => go(-1)); next.addEventListener("click", () => go(1));
  let timer = null; const play = () => { if (reduce) return; stop(); timer = setInterval(() => go(1), 4500); }, stop = () => clearInterval(timer);
  ["mouseenter","touchstart","focusin"].forEach(ev => box.addEventListener(ev, stop, {passive:true}));
  ["mouseleave"].forEach(ev => box.addEventListener(ev, play));
  play();
});

/* Perguntas frequentes */
const FAQ = [
  ["O que é assessoria imobiliária?","É um atendimento completo, antes, durante e depois do negócio. A gente não só mostra o imóvel: orienta, compara, explica documentos, financiamento e riscos, para você decidir com informação certa e segurança."],
  ["O atendimento é direto com a Charlene?","O atendimento é feito pela equipe da Classe A Prime, formada e acompanhada pela Charlene, com os mesmos princípios, valores e visão da empresa. Você é atendido por um profissional preparado, com a supervisão de quem tem 15 anos de mercado."],
  ["Vocês atendem só Nova Odessa?","Não. A sede é em Nova Odessa e atendemos toda a região: Americana, Santa Bárbara d'Oeste, Sumaré, Monte Mor, Paulínia e Hortolândia."],
  ["Quais imóveis vocês trabalham?","Imóveis novos e usados, residenciais, comerciais e industriais, além de lançamentos em parceria com construtoras, incorporadoras e loteadoras da região."],
  ["Vocês ajudam com financiamento?","Sim. Fazemos consultoria em financiamento, consórcio, leilão e investimentos. Ajudamos a entender o que cabe no seu bolso e a melhor forma de comprar, sem prometer aprovação, que depende do banco."],
  ["Quero vender meu imóvel. Como funciona?","Avaliamos o imóvel, apresentamos uma estratégia de venda, cuidamos da apresentação, da divulgação e do atendimento aos interessados, e acompanhamos você até a assinatura. Comissão e condições são apresentadas com transparência no início."],
  ["Vocês garantem a venda em um prazo?","Não. Ninguém pode garantir prazo de venda, valorização ou aprovação de financiamento, e a gente não promete o que não pode cumprir. O que garantimos é processo, apresentação, divulgação e atendimento."],
  ["Preciso pagar alguma coisa para ser atendido?","Não. A primeira conversa e a assessoria inicial são sem custo e sem compromisso. Você só decide depois de entender tudo."],
  ["Como começo?","Chame no WhatsApp (19) 99224-4516 ou fale com a Prime, nossa assistente virtual, aqui no site. Conte o que você procura e a nossa equipe agenda o primeiro atendimento."],
  ["Por que escolher a Classe A Prime?","Porque aqui você não é pressionado, é orientado. A equipe é formada pela Charlene, fundadora nascida e conhecida em Nova Odessa, com 15 anos de mercado e passagem por construtoras da região."],
  ["Como meus dados são usados?","O site não tem cadastro e não guarda o que você digita no formulário ou na conversa com a Prime. Essas informações só montam a mensagem que você envia pelo WhatsApp. A partir daí, seus dados são usados apenas para responder ao seu contato e dar andamento ao atendimento, conforme a Política de Privacidade."]
];
$$("[data-faq]").forEach(box => {
  const ids = box.dataset.faq === "all" ? FAQ.map((_, k) => k) : box.dataset.faq.split(",").map(Number);
  const op = box.dataset.faqOpen;
  box.innerHTML = ids.map(k => `<details class="qa"${String(k) === op ? " open" : ""}><summary>${FAQ[k][0]}<i aria-hidden="true"></i></summary><div class="ans"><p>${FAQ[k][1]}</p></div></details>`).join("");
});
$$(".qa").forEach(d => {
  const s = d.querySelector("summary"), a = d.querySelector(".ans");
  s.addEventListener("click", e => {
    if (reduce) return;
    e.preventDefault();
    if (d.open){ a.style.height = a.scrollHeight + "px"; requestAnimationFrame(() => a.style.height = "0px"); setTimeout(() => { d.open = false; a.style.height = ""; }, 340); }
    else { d.open = true; const h = a.scrollHeight; a.style.height = "0px"; requestAnimationFrame(() => a.style.height = h + "px"); setTimeout(() => a.style.height = "", 360); }
  });
});

/* Assistente virtual */
const bot = $("#bot"), body = $("#bot-b"), inp = $("#bot-in"), send = $("#bot-send");
let started = false, answers = {}, flow = [], stepIdx = 0, pending = null;
const FLOWS = {
  comprar:{label:"Quero comprar um imóvel", steps:[
    {k:"Tipo de imóvel", q:"Que tipo de imóvel você procura?", o:["Casa","Casa em condomínio","Apartamento","Terreno"]},
    {k:"Cidade", q:"Em qual cidade?", o:CIDADES},
    {k:"Faixa de valor", q:"Qual faixa de valor você imagina?", o:["Até R$ 300 mil","R$ 300 a 600 mil","R$ 600 mil a 1 milhão","Acima de R$ 1 milhão","Ainda não sei"]},
    {k:"Pagamento", q:"Pretende usar FGTS ou financiamento?", o:["FGTS e financiamento","Só financiamento","À vista","Ainda não sei"]}]},
  vender:{label:"Quero vender ou avaliar meu imóvel", steps:[
    {k:"Tipo de imóvel", q:"Que tipo de imóvel você quer vender ou avaliar?", o:["Casa","Casa em condomínio","Apartamento","Terreno","Comercial"]},
    {k:"Cidade", q:"Em qual cidade fica o imóvel?", o:CIDADES},
    {k:"Objetivo", q:"O que você precisa agora?", o:["Quero vender","Só uma avaliação","Ainda estou decidindo"]}]},
  investir:{label:"Quero investir", steps:[
    {k:"Interesse", q:"Que tipo de investimento te interessa?", o:["Lançamentos e na planta","Terrenos e loteamentos","Imóveis para renda","Leilão","Quero orientação"]},
    {k:"Faixa de valor", q:"Quanto pretende investir, mais ou menos?", o:["Até R$ 300 mil","R$ 300 a 600 mil","Acima de R$ 600 mil","Prefiro conversar"]}]},
  financiar:{label:"Tenho dúvidas sobre financiamento", steps:[
    {k:"Assunto", q:"Sobre o que é a sua dúvida?", o:["Uso do FGTS","Minha Casa Minha Vida","Quanto consigo financiar","Consórcio"], hint:true}]},
  corretor:{label:"Quero ser corretor parceiro", steps:[
    {k:"Situação", q:"Que bom! Qual é a sua situação hoje?", o:["Já sou corretor(a) com CRECI","Estou estudando para o CRECI","Quero começar na profissão"]},
    {k:"Cidade", q:"Em qual cidade você mora?", o:CIDADES}]}
};
const scrollB = () => body.scrollTop = body.scrollHeight;
const add = (txt, who) => { const m = document.createElement("div"); m.className = "msg " + who; m.textContent = txt; body.appendChild(m); scrollB(); return m; };
const say = (txt, then) => {
  const t = document.createElement("div"); t.className = "msg b typing"; t.innerHTML = "<i></i><i></i><i></i>"; body.appendChild(t); scrollB();
  setTimeout(() => { t.remove(); add(txt, "b"); then && then(); }, reduce ? 0 : 650);
};
const options = (list, cb) => {
  const w = document.createElement("div"); w.className = "opts";
  list.forEach(o => { const b = document.createElement("button"); b.type = "button"; b.textContent = o.label || o; b.addEventListener("click", () => { w.remove(); add(o.label || o, "u"); cb(o.value || o); }); w.appendChild(b); });
  body.appendChild(w); scrollB();
};
const askText = (ph, cb) => { inp.disabled = send.disabled = false; inp.placeholder = ph; inp.value = ""; inp.focus(); pending = cb; };
$("#bot-f").addEventListener("submit", e => {
  e.preventDefault(); const v = inp.value.trim(); if (!v || !pending) return;
  add(v, "u"); inp.value = ""; inp.disabled = send.disabled = true; inp.placeholder = "Escolha uma opção acima";
  const cb = pending; pending = null; cb(v);
});
function startBot(){
  body.innerHTML = ""; answers = {};
  say("Olá! Eu sou a Prime, assistente virtual da Classe A Prime Imóveis.", () =>
    say("Em poucas perguntas eu entendo o que você procura e já deixo a conversa pronta para a nossa equipe. Como posso ajudar?", () =>
      options(Object.entries(FLOWS).map(([k, f]) => ({label:f.label, value:k})), k => { answers.Assunto0 = FLOWS[k].label; flow = FLOWS[k].steps; stepIdx = 0; nextStep(); })));
}
function nextStep(){
  if (stepIdx < flow.length){
    const s = flow[stepIdx];
    say(s.q, () => options(s.o, v => {
      answers[s.k] = v; stepIdx++;
      if (s.hint && v === "Quanto consigo financiar") say("A Charlene faz a simulação com os números reais do seu perfil, nos principais bancos. Vou passar sua dúvida para ela.", nextStep);
      else nextStep();
    }));
  } else say("Perfeito. Como você se chama?", () => askText("Digite seu nome", nome => { answers.nome = nome; consent(); }));
}
function consent(){
  say(`Obrigada, ${answers.nome.split(" ")[0]}! Para enviar sua conversa à equipe, preciso que você aceite a nossa política.`, () => {
    const w = document.createElement("label"); w.className = "terms";
    w.innerHTML = `<input type="checkbox" id="bot-aceite"><span>Li e aceito a <button type="button" data-terms>Política de Privacidade e os Termos de Uso</button>.</span>`;
    body.appendChild(w); scrollB();
    w.querySelector("input").addEventListener("change", ev => { if (ev.target.checked){ ev.target.disabled = true; finish(); } });
  });
}
function finish(){
  const lines = Object.entries(answers).filter(([k]) => k !== "nome" && k !== "Assunto0").map(([k, v]) => `${k}: ${v}`);
  const msg = `Olá! Sou ${answers.nome} e falei com a Prime, assistente do site da Classe A Prime.\n\n${answers.Assunto0}.\n${lines.join("\n")}\n\nPodem me atender?`;
  say("Pronto! Toque no botão abaixo para abrir o WhatsApp com a sua mensagem já escrita. O contato só é concluído quando você enviar por lá.", () => {
    const w = document.createElement("div"); w.className = "opts";
    w.innerHTML = `<a class="go" href="${waLink(msg)}" target="_blank" rel="noopener"><svg class="ico"><use href="#wa"/></svg>Abrir WhatsApp</a><button type="button" class="restart">Começar de novo</button>`;
    body.appendChild(w); scrollB();
    w.querySelector(".restart").addEventListener("click", startBot);
  });
}
const openBot = () => { hideHi(true); document.body.classList.add("bot-open"); bot.setAttribute("aria-hidden", "false"); $("#bot-fab").setAttribute("aria-expanded", "true"); if (!started){ started = true; startBot(); } setTimeout(() => $("#bot-x").focus(), 50); };
const closeBot = () => { document.body.classList.remove("bot-open"); bot.setAttribute("aria-hidden", "true"); $("#bot-fab").setAttribute("aria-expanded", "false"); $("#bot-fab").focus(); };
$("#bot-fab").addEventListener("click", openBot);
/* Balão de boas-vindas do Prime: aparece alguns segundos depois de entrar, uma vez por visita */
const hi = $("#bot-hi");
function hideHi(remember){ if (!hi) return; hi.classList.remove("show"); setTimeout(() => hi.hidden = true, 300); if (remember){ try { sessionStorage.setItem("prime-hi", "1"); } catch(e){} } }
if (hi){
  let seen = false; try { seen = sessionStorage.getItem("prime-hi") === "1"; } catch(e){}
  const showHi = () => { if (document.body.classList.contains("bot-open") || document.body.classList.contains("ck-open")) return; hi.hidden = false; requestAnimationFrame(() => hi.classList.add("show")); };
  if (!seen){ setTimeout(showHi, reduce ? 1200 : 3500); addEventListener("ck-done", () => setTimeout(showHi, 1500), {once:true}); }
  $("#bot-hi-t").addEventListener("click", openBot);
  $("#bot-hi-x").addEventListener("click", () => hideHi(true));
}
/* Aviso de cookies e privacidade (LGPD) */
const ck = $("#ck");
if (ck){
  let choice = null; try { choice = localStorage.getItem("cap-consent"); } catch(e){}
  if (!choice){ setTimeout(() => { ck.hidden = false; document.body.classList.add("ck-open"); requestAnimationFrame(() => ck.classList.add("show")); }, 900); }
  const done = v => { try { localStorage.setItem("cap-consent", v + "|" + new Date().toISOString().slice(0, 10)); } catch(e){}
    ck.classList.remove("show"); document.body.classList.remove("ck-open"); setTimeout(() => ck.hidden = true, 350); dispatchEvent(new Event("ck-done")); };
  $("#ck-all").addEventListener("click", () => done("todos"));
  $("#ck-ess").addEventListener("click", () => done("essenciais"));
}
$("#bot-x").addEventListener("click", closeBot);
$$("[data-open-bot]").forEach(b => b.addEventListener("click", openBot));
addEventListener("keydown", e => { if (e.key === "Escape" && document.body.classList.contains("bot-open")) closeBot(); });
}
