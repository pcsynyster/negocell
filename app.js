const KEY = "negocell_db";

const STATUS = {
  analise: "Em análise",
  orcamento: "Orçamento",
  aprovado: "Aprovado",
  peca: "Aguard. peça",
  andamento: "Em reparo",
  teste: "Em teste",
  pronto: "Pronto",
  entregue: "Entregue",
  cancelado: "Cancelado"
};
const ETAPAS = ["analise", "orcamento", "aprovado", "andamento", "teste", "pronto", "entregue"];
const COR_ST = { analise: "#53c5e8", teste: "#453a8c", orcamento: "var(--ambar)", aprovado: "var(--cor)", peca: "#ff9f5a", andamento: "#a855f7", pronto: "var(--verde)", entregue: "var(--sub)", cancelado: "var(--coral)" };
const NA_LOJA = ["analise", "orcamento", "aprovado", "peca", "andamento", "teste", "pronto"];
const PRECISA_APROVAR = ["aprovado", "peca", "andamento", "teste", "pronto", "entregue"];
const BAIXA_ESTOQUE = ["andamento", "teste", "pronto", "entregue"];
const PAGAMENTOS = ["Pix", "Dinheiro", "Cartão de débito", "Cartão de crédito", "Transferência"];
const CAT_ENTRADA = ["Acessórios", "Outros"];
const CAT_SAIDA = ["Compra de peças", "Aluguel", "Energia/Água", "Internet", "Funcionários", "Ferramentas", "Outros"];
const MARCAS = ["Apple", "Samsung", "Motorola", "Xiaomi", "Realme", "LG", "Asus", "Infinix", "Positivo"];
const CHECKLIST = ["Tela", "Touch", "Face ID / Digital", "Câmera traseira", "Câmera frontal", "Microfone", "Alto-falante", "Auricular", "Wi-Fi / Bluetooth", "Sinal / Chip", "Carregamento", "Botões", "Vibração", "Bateria"];
const CK = { "": "Marcar", ok: "OK", defeito: "Defeito", nt: "Não testado" };

const ic = {
  mais: '<svg viewBox="0 0 24 24"><path d="M12 5v14M5 12h14"/></svg>',
  x: '<svg viewBox="0 0 24 24"><path d="M6 6l12 12M18 6L6 18"/></svg>',
  lupa: '<svg viewBox="0 0 24 24"><circle cx="11" cy="11" r="7"/><path d="m20 20-3.5-3.5"/></svg>',
  os: '<svg viewBox="0 0 24 24"><path d="M7 3h10a2 2 0 0 1 2 2v16l-3-2-2 2-2-2-2 2-2-2-3 2V5a2 2 0 0 1 2-2zM9 8h6M9 12h6M9 16h3"/></svg>',
  up: '<svg viewBox="0 0 24 24"><path d="M12 19V5M5 12l7-7 7 7"/></svg>',
  down: '<svg viewBox="0 0 24 24"><path d="M12 5v14M19 12l-7 7-7-7"/></svg>',
  user: '<svg viewBox="0 0 24 24"><path d="M20 21v-1a5 5 0 0 0-5-5H9a5 5 0 0 0-5 5v1"/><circle cx="12" cy="8" r="4"/></svg>',
  cel: '<svg viewBox="0 0 24 24"><rect x="6" y="2" width="12" height="20" rx="3"/><path d="M10.5 5h3M12 18.5h.01"/></svg>',
  caixa: '<svg viewBox="0 0 24 24"><path d="M21 8 12 3 3 8v8l9 5 9-5z"/><path d="m3 8 9 5 9-5M12 13v8"/></svg>',
  pdf: '<svg viewBox="0 0 24 24"><path d="M14 3H6a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V9zM14 3v6h6M12 18v-6M9 15l3 3 3-3"/></svg>',
  zap: '<svg viewBox="0 0 24 24"><path d="M3 21l1.7-4.9A8.5 8.5 0 1 1 8 19.6z"/><path d="M9 9.5c0 3 2.5 5.5 5.5 5.5l1-1.5-2-1-1 .8a4 4 0 0 1-1.8-1.8l.8-1-1-2-1.5 1"/></svg>',
  lixo: '<svg viewBox="0 0 24 24"><path d="M4 7h16M10 11v6M14 11v6M6 7l1 13h10l1-13M9 7V4h6v3"/></svg>',
  esq: '<svg viewBox="0 0 24 24"><path d="m15 18-6-6 6-6"/></svg>',
  dir: '<svg viewBox="0 0 24 24"><path d="m9 18 6-6-6-6"/></svg>',
  edit: '<svg viewBox="0 0 24 24"><path d="M12 20h9M16.5 3.5a2.1 2.1 0 1 1 3 3L7 19l-4 1 1-4z"/></svg>'
};

const PADRAO = {
  seq: 1,
  config: {
    nome: "NEGOCELL",
    slogan: "Assistência Técnica",
    telefone: "",
    instagram: "",
    endereco: "",
    cnpj: "",
    garantia: 90,
    termo: "A garantia cobre o serviço executado e as peças fornecidas pela assistência. Não cobre quedas, contato com líquidos, mau uso ou aparelho aberto por terceiros. Recomendamos fazer backup dos dados antes do reparo."
  },
  clientes: [],
  aparelhos: [],
  pecas: [],
  ordens: [],
  iphones: [],
  caixa: []
};

const $ = (s, r = document) => r.querySelector(s);
const $$ = (s, r = document) => [...r.querySelectorAll(s)];
const uid = () => Date.now().toString(36) + Math.random().toString(36).slice(2, 7);
const esc = (s) => String(s ?? "").replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
const num = (v) => { let s = String(v ?? "").trim(); if (s.includes(",")) s = s.replace(/\./g, "").replace(",", "."); const n = parseFloat(s); return isNaN(n) ? 0 : n; };
const brl = (v) => (Number(v) || 0).toLocaleString("pt-BR", { style: "currency", currency: "BRL" });
const fmtNum = (v) => (v ? Number(v).toFixed(2).replace(".", ",") : "");
const pad = (n) => String(n).padStart(4, "0");
const z = (n) => String(n).padStart(2, "0");
const iso = (d) => `${d.getFullYear()}-${z(d.getMonth() + 1)}-${z(d.getDate())}`;
const hoje = () => iso(new Date());
const deISO = (s) => { const [y, m, d] = s.split("-").map(Number); return new Date(y, m - 1, d); };
const cap = (s) => s.charAt(0).toUpperCase() + s.slice(1);
const dataLonga = (d) => cap(d.toLocaleDateString("pt-BR", { weekday: "long", day: "numeric", month: "long" }));
const dataBR = (s) => (s ? s.slice(0, 10).split("-").reverse().join("/") : "-");
const nomeMes = (m) => deISO(m + "-01").toLocaleDateString("pt-BR", { month: "long", year: "numeric" });
const soDigitos = (s) => String(s || "").replace(/\D/g, "");
const iniciais = (n) => String(n || "?").trim().split(/\s+/).slice(0, 2).map((p) => p[0]).join("").toUpperCase();
const opts = (lista, sel, vazio = "") => lista.map((o) => `<option value="${esc(o)}" ${o === sel ? "selected" : ""}>${esc(o || vazio)}</option>`).join("");

function fone(s) {
  const d = soDigitos(s);
  if (d.length === 11) return `(${d.slice(0, 2)}) ${d.slice(2, 7)}-${d.slice(7)}`;
  if (d.length === 10) return `(${d.slice(0, 2)}) ${d.slice(2, 6)}-${d.slice(6)}`;
  return s || "";
}
function waNumero(s) {
  let d = soDigitos(s);
  if (d.length === 10 || d.length === 11) d = "55" + d;
  return d;
}

function carregar() {
  try {
    const d = JSON.parse(localStorage.getItem(KEY));
    if (d) return { ...structuredClone(PADRAO), ...d, config: { ...PADRAO.config, ...d.config } };
  } catch (e) {}
  return structuredClone(PADRAO);
}
function save() {
  try { localStorage.setItem(KEY, JSON.stringify(db)); return true; }
  catch (e) { alert("Não foi possível salvar neste aparelho. Baixe um backup em Ajustes antes de continuar."); return false; }
}

let db = carregar();
const ui = { view: sessionStorage.getItem("nc-view") || "inicio", busca: "", filtro: "loja", estoque: "iphones", mes: hoje().slice(0, 7), sujo: false };

const cliente = (id) => db.clientes.find((c) => c.id === id);
const aparelho = (id) => db.aparelhos.find((a) => a.id === id);
const peca = (id) => db.pecas.find((p) => p.id === id);
const apNome = (a) => (a ? [a.marca === "Apple" && /iphone|ipad/i.test(a.modelo) ? "" : a.marca, a.modelo, a.gb].filter(Boolean).join(" ") : "-");
const ipNome = (p) => [p.modelo, p.gb, p.cor].filter(Boolean).join(" ");
const badge = (st, rotulo = STATUS[st]) => `<span class="badge st-${st}">${rotulo}</span>`;
const imeiFmt = (s) => soDigitos(s).slice(0, 15);
const cent = (v) => Math.round(v * 100) / 100;
const somaPag = (l) => cent((l || []).reduce((s, p) => s + num(p.valor), 0));
const somaDias = (data, dias) => { const d = deISO(data); d.setDate(d.getDate() + num(dias)); return iso(d); };

function totaisOS(o) {
  const serv = o.servicos.reduce((s, x) => s + num(x.valor), 0);
  const pec = o.pecas.reduce((s, x) => s + num(x.qtd) * num(x.valor), 0);
  const desc = num(o.desconto);
  const total = cent(Math.max(0, serv + pec - desc));
  const pago = somaPag(o.pagamentos);
  const custo = cent(o.pecas.reduce((s, x) => s + num(x.qtd) * num(x.custo), 0) + num(o.custoExtra));
  return { serv, pec, desc, total, pago, saldo: cent(total - pago), custo, lucro: cent(total - custo) };
}
function totaisVenda(p) {
  const total = num(p.venda?.valor), pago = somaPag(p.venda?.pagamentos);
  return { total, pago, saldo: cent(total - pago), custo: num(p.custo), lucro: cent(total - num(p.custo)) };
}
const assinatura = (o) => JSON.stringify([o.servicos.map((s) => [s.desc, num(s.valor)]), o.pecas.map((p) => [p.desc, num(p.qtd), num(p.valor)]), num(o.desconto)]);
const aprovacaoValida = (o) => !!o.aprovacao && o.aprovacao.ass === assinatura(o);
const garantiaAte = (data, dias) => (data && num(dias) ? somaDias(data, dias) : "");

function totaisMes(m) {
  const l = db.caixa.filter((x) => x.data.startsWith(m));
  const soma = (t) => cent(l.filter((x) => x.tipo === t).reduce((s, x) => s + x.valor, 0));
  const ordens = db.ordens.filter((o) => o.status === "entregue" && (o.entregueEm || "").startsWith(m));
  const vendas = db.iphones.filter((p) => p.venda && p.venda.data.startsWith(m));
  const feitos = [...ordens.map(totaisOS), ...vendas.map(totaisVenda)];
  const fat = cent(feitos.reduce((s, t) => s + t.total, 0));
  const custo = cent(feitos.reduce((s, t) => s + t.custo, 0));
  const e = soma("entrada"), s = soma("saida");
  return { l, e, s, saldo: cent(e - s), ordens, vendas, fat, custo, lucro: cent(fat - custo) };
}
function pendencias() {
  return [
    ...db.ordens.filter((o) => ["pronto", "entregue"].includes(o.status) && totaisOS(o).saldo > 0).map((o) => ({ acao: "ver-os", id: o.id, t: `OS #${pad(o.num)} · ${cliente(o.clienteId)?.nome || "-"}`, s: `${apNome(aparelho(o.aparelhoId))} · ${STATUS[o.status]}`, v: totaisOS(o).saldo })),
    ...db.iphones.filter((p) => p.venda && totaisVenda(p).saldo > 0).map((p) => ({ acao: "ver-iphone", id: p.id, t: `Venda · ${cliente(p.venda.clienteId)?.nome || "-"}`, s: ipNome(p), v: totaisVenda(p).saldo }))
  ];
}

function toast(msg) {
  const t = $("#toast");
  t.textContent = msg;
  t.classList.add("on");
  clearTimeout(t._t);
  t._t = setTimeout(() => t.classList.remove("on"), 2800);
}

const vazio = (txt, acao, rotulo, id = "") =>
  `<div class="vazio">${txt}${acao ? `<button type="button" class="btn prim peq" data-acao="${acao}" data-id="${id}">${ic.mais} ${rotulo}</button>` : ""}</div>`;

function cardOS(o) {
  const c = cliente(o.clienteId), a = aparelho(o.aparelhoId), t = totaisOS(o);
  const pg = ["analise", "orcamento", "cancelado"].includes(o.status) || !t.total ? "" : t.saldo <= 0 ? '<span class="pg ok">Pago</span>' : `<span class="pg no">Falta ${brl(t.saldo)}</span>`;
  return `<div class="os-card"><button type="button" class="os" style="--c:${COR_ST[o.status]}" data-acao="ver-os" data-id="${o.id}">
    <div class="os-l1"><span class="os-num">OS #${pad(o.num)}</span>${badge(o.status)}</div>
    <div class="os-l2"><div><strong>${esc(c?.nome || "Cliente removido")}</strong><span>${esc(apNome(a))}</span></div><b>${brl(t.total)}</b></div>
    <div class="os-l3"><span>Entrada ${dataBR(o.entrada).slice(0, 5)}</span>${o.previsao && NA_LOJA.includes(o.status) ? `<span>Previsão ${dataBR(o.previsao).slice(0, 5)}</span>` : ""}${pg}</div>
  </button>${NA_LOJA.includes(o.status) ? `<button type="button" class="os-and" data-acao="andamento" data-id="${o.id}">${ic.zap}Atualizar andamento</button>` : ""}</div>`;
}

function vInicio() {
  const agora = new Date(), h = agora.getHours(), mes = hoje().slice(0, 7);
  const saud = h < 12 ? "Bom dia" : h < 18 ? "Boa tarde" : "Boa noite";
  const t = totaisMes(mes);
  const loja = db.ordens.filter((o) => NA_LOJA.includes(o.status)).sort((a, b) => b.num - a.num);
  const prontas = loja.filter((o) => o.status === "pronto").length;
  const orc = loja.filter((o) => o.status === "orcamento").length;
  const receber = pendencias();
  const baixo = db.pecas.filter((p) => num(p.estoque) <= num(p.minimo));
  return `
    <section class="hero"><p class="sub">${dataLonga(agora)}</p><h1>${saud}!</h1></section>
    ${db.config.telefone ? "" : `<button class="alerta" data-acao="ajustes"><span>Preencha o WhatsApp e o endereço da loja para sair nos PDFs.</span>${ic.dir}</button>`}
    <div class="stats">
      <div class="stat az"><span>Na assistência</span><strong>${loja.length}</strong><small>${orc ? `${orc} aguardando aprovação` : "Nada para aprovar"}</small></div>
      <div class="stat ent"><span>Prontos</span><strong>${prontas}</strong><small>Para entregar</small></div>
    </div>
    <div class="saldo-card">
      <span>Recebido em ${nomeMes(mes)}</span>
      <strong>${brl(t.e)}</strong>
      <div class="legenda"><span>Faturado ${brl(t.fat)}</span><span>Lucro ${brl(t.lucro)}</span></div>
    </div>
    <div class="atalhos">
      <button data-acao="nova-os">${ic.os}Nova OS</button>
      <button data-acao="novo-iphone">${ic.cel}Novo iPhone</button>
      <button data-acao="nova-sai">${ic.down}Lançar gasto</button>
    </div>
    <h2 class="titulo">Na assistência <button data-acao="ir" data-view="ordens">Ver todas</button></h2>
    ${loja.length ? `<div class="lista">${loja.slice(0, 8).map(cardOS).join("")}</div>` : vazio("Nenhum aparelho na assistência agora.", "nova-os", "Abrir OS")}
    ${receber.length ? `<h2 class="titulo">A receber <span style="color:var(--coral);text-transform:none;letter-spacing:0">${brl(receber.reduce((s, r) => s + r.v, 0))}</span></h2>
      <div class="mini">${receber.map((r) => `<button data-acao="${r.acao}" data-id="${r.id}"><div>${esc(r.t)}<span>${esc(r.s)}</span></div><b>${brl(r.v)}</b></button>`).join("")}</div>` : ""}
    ${baixo.length ? `<h2 class="titulo">Estoque baixo <button data-acao="ver-pecas">Ver peças</button></h2>
      <div class="mini">${baixo.map((p) => `<button data-acao="ver-peca" data-id="${p.id}"><div>${esc(p.nome)}<span>Avisar com ${num(p.minimo)}</span></div><b class="baixo">${num(p.estoque)} un.</b></button>`).join("")}</div>` : ""}
  `;
}

const busca = (ph) => `<div class="busca">${ic.lupa}<input id="busca" placeholder="${ph}" aria-label="${ph}" value="${esc(ui.busca)}" autocomplete="off"></div>`;
const contem = (partes) => partes.join(" ").toLowerCase().includes(ui.busca.toLowerCase().trim());

function filtrarOrdens() {
  const q = ui.busca.trim();
  let lista = db.ordens.slice().sort((a, b) => b.num - a.num);
  if (q) lista = lista.filter((o) => {
    const c = cliente(o.clienteId), a = aparelho(o.aparelhoId);
    return contem([pad(o.num), c?.nome, c?.telefone, soDigitos(c?.telefone), a?.imei, apNome(a), o.defeito]);
  });
  else if (ui.filtro === "loja") lista = lista.filter((o) => NA_LOJA.includes(o.status));
  else if (ui.filtro === "receber") lista = lista.filter((o) => ["pronto", "entregue"].includes(o.status) && totaisOS(o).saldo > 0);
  else if (ui.filtro !== "todas") lista = lista.filter((o) => o.status === ui.filtro);
  return lista.length ? lista.map(cardOS).join("") : vazio(q ? "Nenhuma ordem encontrada." : "Nenhuma ordem aqui.", q ? "" : "nova-os", "Nova OS");
}
function vOrdens() {
  const f = { loja: "Na assistência", analise: "Em análise", orcamento: "Orçamentos", andamento: "Em reparo", pronto: "Prontos", receber: "A receber", entregue: "Entregues", cancelado: "Cancelados", todas: "Todas" };
  return `
    ${busca("Buscar nº, cliente, telefone ou IMEI")}
    <div class="filtros">${Object.entries(f).map(([k, v]) => `<button class="chip ${ui.filtro === k ? "ativo" : ""}" data-acao="filtro" data-f="${k}">${v}</button>`).join("")}</div>
    <div class="lista" id="lista">${filtrarOrdens()}</div>`;
}

const porNome = (a, b) => a.nome.localeCompare(b.nome, "pt-BR");
function filtrarClientes() {
  const q = ui.busca.trim();
  const dele = (c) => db.aparelhos.filter((a) => a.clienteId === c.id);
  const lista = db.clientes.slice().sort(porNome).filter((c) => !q || contem([c.nome, c.telefone, soDigitos(c.telefone), ...dele(c).map((a) => `${apNome(a)} ${a.imei}`)]));
  if (!lista.length) return vazio(q ? "Nenhum cliente encontrado." : "Nenhum cliente cadastrado ainda.", q ? "" : "novo-cliente", "Cadastrar cliente");
  return lista.map((c) => `<button class="item" data-acao="ver-cliente" data-id="${c.id}">
      <div class="item-av">${esc(iniciais(c.nome))}</div>
      <div class="item-info"><strong>${esc(c.nome)}</strong><span>${esc(fone(c.telefone) || "Sem telefone")}${dele(c).length ? " · " + dele(c).map((a) => esc(apNome(a))).join(", ") : ""}</span></div>
    </button>`).join("");
}
function vClientes() {
  return `${busca("Buscar nome, telefone ou IMEI")}
    <p class="dica" style="margin:-4px 4px 12px">${db.clientes.length} clientes · ${db.aparelhos.length} aparelhos</p>
    <div class="lista" id="lista">${filtrarClientes()}</div>`;
}

function filtrarPecas() {
  const q = ui.busca.trim();
  const lista = db.pecas.slice().sort(porNome).filter((p) => !q || contem([p.nome, p.codigo]));
  if (!lista.length) return vazio(q ? "Nenhuma peça encontrada." : "Cadastre as peças que você usa. Na OS o preço e o custo vêm sozinhos e o estoque baixa automático.", q ? "" : "nova-peca", "Cadastrar peça");
  return lista.map((p) => `<button class="item" data-acao="ver-peca" data-id="${p.id}">
      <div class="item-info"><strong>${esc(p.nome)}</strong><span>${p.codigo ? "Cód. " + esc(p.codigo) + " · " : ""}${brl(num(p.preco))}</span></div>
      <div class="item-dir"><strong class="${num(p.estoque) <= num(p.minimo) ? "baixo" : ""}">${num(p.estoque)}</strong><small>em estoque</small></div>
    </button>`).join("");
}
function filtrarIphones() {
  const q = ui.busca.trim();
  const lista = db.iphones.filter((p) => !q || contem([ipNome(p), p.imei, cliente(p.venda?.clienteId)?.nome]))
    .sort((a, b) => !!a.venda - !!b.venda || (b.venda?.data || b.entrada).localeCompare(a.venda?.data || a.entrada));
  if (!lista.length) return vazio(q ? "Nenhum iPhone encontrado." : "Nenhum iPhone no estoque.", q ? "" : "novo-iphone", "Cadastrar iPhone");
  return lista.map((p) => `<button class="item" data-acao="ver-iphone" data-id="${p.id}">
      <div class="item-info"><strong>${esc(ipNome(p))}</strong><span>${p.venda ? `${esc(cliente(p.venda.clienteId)?.nome || "-")} · ${dataBR(p.venda.data)}` : `${esc(p.condicao)}${p.bateria ? ` · Bateria ${esc(p.bateria)}%` : ""}`}</span></div>
      <div class="item-dir"><strong>${brl(p.venda ? p.venda.valor : p.preco)}</strong>${badge(p.venda ? "vendido" : "estoque", p.venda ? "Vendido" : "À venda")}</div>
    </button>`).join("");
}
function vEstoque() {
  const ip = ui.estoque === "iphones";
  const disp = db.iphones.filter((p) => !p.venda);
  const baixo = db.pecas.filter((p) => num(p.estoque) <= num(p.minimo)).length;
  const valor = db.pecas.reduce((s, p) => s + num(p.custo) * Math.max(0, num(p.estoque)), 0);
  return `
    <div class="seg" style="margin-top:0"><button class="${ip ? "ativo" : ""}" data-acao="aba-estoque" data-a="iphones">iPhones</button><button class="${ip ? "" : "ativo"}" data-acao="aba-estoque" data-a="pecas">Peças</button></div>
    <div class="stats" style="margin-bottom:14px">${ip ? `
      <div class="stat az"><span>À venda</span><strong>${disp.length}</strong><small>Custo ${brl(disp.reduce((s, p) => s + num(p.custo), 0))}</small></div>
      <div class="stat ent"><span>Valor de venda</span><strong>${brl(disp.reduce((s, p) => s + num(p.preco), 0))}</strong><small>${db.iphones.length - disp.length} já vendidos</small></div>` : `
      <div class="stat"><span>Peças</span><strong>${db.pecas.length}</strong><small>Custo ${brl(valor)}</small></div>
      <div class="stat ${baixo ? "sai" : "ent"}"><span>Estoque baixo</span><strong>${baixo}</strong><small>${baixo ? "Hora de repor" : "Tudo em dia"}</small></div>`}
    </div>
    ${busca(ip ? "Buscar modelo, IMEI ou cliente" : "Buscar peça ou código")}
    <div class="lista" id="lista">${filtrarEstoque()}</div>`;
}
const filtrarEstoque = () => (ui.estoque === "iphones" ? filtrarIphones() : filtrarPecas());

function vCaixa() {
  const t = totaisMes(ui.mes);
  const lanc = t.l.slice().sort((a, b) => b.data.localeCompare(a.data));
  return `
    <div class="nav-periodo">
      <button class="seta" data-acao="mes" data-d="-1" aria-label="Mês anterior">${ic.esq}</button>
      <strong>${cap(nomeMes(ui.mes))}</strong>
      <button class="seta" data-acao="mes" data-d="1" aria-label="Próximo mês">${ic.dir}</button>
    </div>
    <div class="saldo-card" style="margin-top:0">
      <span>Lucro do que foi entregue e vendido</span>
      <strong>${brl(t.lucro)}</strong>
      <div class="legenda"><span>Faturado ${brl(t.fat)}</span><span>Custo ${brl(t.custo)}</span></div>
    </div>
    <p class="dica">${t.ordens.length} OS entregue(s) e ${t.vendas.length} iPhone(s) vendido(s). Aluguel e outros gastos não entram nesse lucro.</p>
    <h2 class="titulo">Dinheiro no caixa</h2>
    <div class="stats">
      <div class="stat ent"><span>Recebido</span><strong>${brl(t.e)}</strong><small>Pela data do pagamento</small></div>
      <div class="stat sai"><span>Saídas</span><strong>${brl(t.s)}</strong><small>Saldo ${brl(t.saldo)}</small></div>
    </div>
    <div class="acoes-linha">
      <button class="btn" data-acao="nova-ent" style="color:var(--verde)">${ic.up}Entrada</button>
      <button class="btn" data-acao="nova-sai" style="color:var(--coral)">${ic.down}Saída</button>
    </div>
    <button class="btn cheio" style="margin-top:8px;color:var(--cor-clara)" data-acao="relatorio">${ic.pdf}Relatório de ${nomeMes(ui.mes).split(" ")[0]} em PDF</button>
    <h2 class="titulo">Lançamentos</h2>
    ${lanc.length ? `<div class="lista">${lanc.map((l) => `<button class="item" data-acao="ver-lanc" data-id="${l.id}">
        <div class="item-info"><strong>${esc(l.desc)}</strong><span>${dataBR(l.data).slice(0, 5)} · ${esc(l.cat || "")}${l.pagamento ? " · " + esc(l.pagamento) : ""}</span></div>
        <div class="item-dir"><strong style="color:var(${l.tipo === "entrada" ? "--verde" : "--coral"})">${l.tipo === "entrada" ? "+" : "-"} ${brl(l.valor)}</strong></div></button>`).join("")}</div>` : vazio(`Nenhum lançamento em ${nomeMes(ui.mes)}. Os pagamentos das OS e das vendas caem aqui sozinhos.`)}
  `;
}

function vAjustes() {
  const c = db.config;
  return `
    <section class="hero"><h1>Ajustes</h1><p class="sub">Dados que saem no PDF e nas mensagens</p></section>
    <form class="form" id="formConfig">
      <div class="linha2">
        <div class="campo"><label>Nome da loja</label><input name="nome" value="${esc(c.nome)}"></div>
        <div class="campo"><label>Slogan</label><input name="slogan" value="${esc(c.slogan)}"></div>
      </div>
      <div class="linha2">
        <div class="campo"><label>WhatsApp</label><input name="telefone" value="${esc(c.telefone)}" inputmode="tel"></div>
        <div class="campo"><label>Instagram</label><input name="instagram" value="${esc(c.instagram)}"></div>
      </div>
      <div class="campo"><label>Endereço</label><input name="endereco" value="${esc(c.endereco)}" placeholder="Rua, número, bairro - cidade"></div>
      <div class="linha2">
        <div class="campo"><label>CNPJ / CPF</label><input name="cnpj" value="${esc(c.cnpj)}"></div>
        <div class="campo"><label>Garantia padrão (dias)</label><input name="garantia" type="number" min="0" value="${esc(c.garantia)}"></div>
      </div>
      <div class="campo"><label>Termos no rodapé do PDF</label><textarea name="termo" rows="4">${esc(c.termo)}</textarea></div>
      <button class="btn prim cheio">Salvar dados</button>
    </form>
    <h2 class="titulo">Backup</h2>
    <div class="painel">
      <p>Os dados ficam salvos <b>só neste aparelho</b>. Faça backup toda semana e guarde o arquivo fora do celular.</p>
      <div class="painel-item"><div>Salvar backup<span>${db.ordens.length} ordens · ${db.clientes.length} clientes · fotos incluídas</span></div><button class="btn peq" data-acao="exportar">Salvar</button></div>
      <div class="painel-item"><div>Restaurar backup<span>Substitui os dados atuais</span></div><button class="btn peq" data-acao="importar">Escolher</button></div>
    </div>
  `;
}

const VIEWS = { inicio: vInicio, ordens: vOrdens, clientes: vClientes, estoque: vEstoque, caixa: vCaixa, ajustes: vAjustes };
const SUB = { inicio: "Assistência técnica", ordens: "Ordens de serviço", clientes: "Clientes e aparelhos", estoque: "iPhones e peças", caixa: "Financeiro", ajustes: "Ajustes" };
const FILTRO_LISTA = { ordens: filtrarOrdens, clientes: filtrarClientes, estoque: filtrarEstoque };

function render() {
  if (!VIEWS[ui.view]) ui.view = "inicio";
  $$(".nav button").forEach((b) => b.classList.toggle("ativo", b.dataset.view === ui.view));
  $("#topoSub").textContent = SUB[ui.view];
  const m = $("#main");
  m.innerHTML = VIEWS[ui.view]();
  m.style.animation = "none"; m.offsetHeight; m.style.animation = "";
  $("#fab").hidden = ui.view === "ajustes";
  sessionStorage.setItem("nc-view", ui.view);
}
function ir(view) {
  if (view !== ui.view) ui.busca = "";
  ui.view = view;
  render();
  window.scrollTo({ top: 0 });
}

function abrir(html) {
  ui.sujo = false;
  $("#sheet-corpo").innerHTML = html;
  $("#sheet").classList.add("aberto");
  $("#sheet").setAttribute("aria-hidden", "false");
  document.body.classList.add("travado");
  $(".sheet-painel").scrollTop = 0;
}
function fechar() {
  ui.sujo = false;
  $("#sheet").classList.remove("aberto");
  $("#sheet").setAttribute("aria-hidden", "true");
  document.body.classList.remove("travado");
}
const pedirFechar = () => { if (!ui.sujo || confirm("Sair sem salvar as alterações?")) fechar(); };
const cab = (t) => `<h2>${t}<button type="button" class="x" data-acao="fechar" aria-label="Fechar">${ic.x}</button></h2>`;

function menuAdicionar() {
  const it = (acao, icone, t, s) => `<button data-acao="${acao}">${icone}<div><strong>${t}</strong><span>${s}</span></div></button>`;
  abrir(`${cab("Adicionar")}<div class="menu-add">
    ${it("nova-os", ic.os, "Ordem de serviço", "Aparelho que chegou para conserto")}
    ${it("novo-iphone", ic.cel, "iPhone", "Aparelho para vender")}
    ${it("novo-cliente", ic.user, "Cliente", "Cadastrar cliente e aparelho")}
    ${it("nova-peca", ic.caixa, "Peça", "Cadastrar no estoque")}
    ${it("nova-ent", ic.up, "Entrada", "Acessório ou outro valor")}
    ${it("nova-sai", ic.down, "Saída", "Compra de peças, contas, gastos")}
  </div>`);
}

function clienteOpts(sel) {
  return `<option value="">Selecione o cliente</option><option value="__novo" ${sel === "__novo" ? "selected" : ""}>+ Cliente novo</option>` +
    db.clientes.slice().sort(porNome).map((c) => `<option value="${c.id}" ${c.id === sel ? "selected" : ""}>${esc(c.nome)}</option>`).join("");
}
function apOpts(cid, sel) {
  return `<option value="">Selecione o aparelho</option><option value="__novo" ${sel === "__novo" ? "selected" : ""}>+ Aparelho novo</option>` +
    db.aparelhos.filter((a) => a.clienteId === cid).map((a) => `<option value="${a.id}" ${a.id === sel ? "selected" : ""}>${esc(apNome(a))}${a.imei ? " · " + esc(a.imei.slice(-4)) : ""}</option>`).join("");
}
const camposNovoCliente = `<div id="novoCliente" class="linha2" hidden>
    <div class="campo"><label>Nome</label><input name="ncNome" placeholder="Nome do cliente"></div>
    <div class="campo"><label>WhatsApp</label><input name="ncTel" inputmode="tel" placeholder="(00) 9 0000-0000"></div>
  </div>`;
function lerNovoCliente(f) {
  const nome = f.ncNome.value.trim();
  if (!nome) { toast("Informe o nome do cliente"); f.ncNome.focus(); return null; }
  return { id: uid(), nome, telefone: f.ncTel.value.trim(), cpf: "", endereco: "", obs: "", criado: hoje() };
}
function camposAparelho(a = {}, p = "") {
  return `
    <div class="linha2">
      <div class="campo"><label>Marca</label><input name="${p}marca" value="${esc(a.marca)}" list="listaMarcas" placeholder="Apple"></div>
      <div class="campo"><label>Modelo</label><input name="${p}modelo" value="${esc(a.modelo)}" placeholder="iPhone 13"></div>
    </div>
    <div class="linha2">
      <div class="campo"><label>Armazenamento</label><input name="${p}gb" value="${esc(a.gb)}" placeholder="128 GB"></div>
      <div class="campo"><label>Cor</label><input name="${p}cor" value="${esc(a.cor)}" placeholder="Preto"></div>
    </div>
    <div class="campo"><label>IMEI (opcional)</label><input name="${p}imei" value="${esc(a.imei)}" inputmode="numeric" maxlength="20" placeholder="15 números, disque *#06#"></div>
    <datalist id="listaMarcas">${MARCAS.map((x) => `<option>${x}</option>`).join("")}</datalist>`;
}
const lerAparelho = (f, p = "") => ({
  marca: f[p + "marca"].value.trim(), modelo: f[p + "modelo"].value.trim(), gb: f[p + "gb"].value.trim(),
  cor: f[p + "cor"].value.trim(), imei: soDigitos(f[p + "imei"].value)
});
function erroAparelho(d, ignorar) {
  if (!d.modelo) return "Informe o modelo do aparelho";
  if (d.imei && d.imei.length !== 15) return "O IMEI precisa ter 15 números";
  const dup = d.imei && db.aparelhos.find((a) => a.imei === d.imei && a.id !== ignorar);
  return dup ? `Esse IMEI já é de ${cliente(dup.clienteId)?.nome || "outro cliente"}` : "";
}

const rm = `<button type="button" class="rm" data-rm aria-label="Remover">${ic.x}</button>`;
const linhaServ = (s = {}) => `<div class="linha-it serv"><input class="sDesc" value="${esc(s.desc)}" placeholder="Ex: Troca de tela" aria-label="Serviço"><input class="sValor" value="${fmtNum(s.valor)}" inputmode="decimal" placeholder="R$ 0,00" aria-label="Valor">${rm}</div>`;
const linhaPeca = (p = {}) => `<div class="linha-it peca" data-peca-id="${p.pecaId || ""}"><input class="pDesc" value="${esc(p.desc)}" list="listaPecas" placeholder="Peça" aria-label="Peça"><div><small>Qtd</small><input class="pQtd" value="${p.qtd ? String(p.qtd).replace(".", ",") : 1}" inputmode="decimal" aria-label="Quantidade"></div><div><small>Preço cobrado</small><input class="pValor" value="${fmtNum(p.valor)}" inputmode="decimal" placeholder="0,00" aria-label="Preço cobrado"></div><div><small>Seu custo</small><input class="pCusto" value="${fmtNum(p.custo)}" inputmode="decimal" placeholder="0,00" aria-label="Seu custo"></div>${rm}</div>`;
const linhaPag = (p = {}) => `<div class="linha-it pag" data-id="${p.id || uid()}"><select class="gForma" aria-label="Forma de pagamento">${opts(PAGAMENTOS, p.forma)}</select><input type="date" class="gData" value="${p.data || hoje()}" aria-label="Data do pagamento"><span></span><input class="gValor" value="${fmtNum(p.valor)}" inputmode="decimal" placeholder="R$ 0,00" aria-label="Valor pago"><span></span>${rm}</div>`;
const lerPagamentos = () => $$("#linhasPag .linha-it").map((l) => ({ id: l.dataset.id, forma: $(".gForma", l).value, data: $(".gData", l).value || hoje(), valor: num($(".gValor", l).value) })).filter((p) => p.valor > 0);
const grupoPagamentos = (lista) => `<div class="grupo">
    <div class="grupo-tit"><h4>Pagamentos</h4><button type="button" data-add="pag">${ic.mais}Pagamento</button></div>
    <div class="linhas" id="linhasPag">${(lista || []).map(linhaPag).join("")}</div>
    <p class="linhas-vazio" id="pagVazio">Nada recebido ainda. Pode lançar sinal ou várias parcelas.</p>
  </div>`;

function ligarLinhas(f, atualizar) {
  const modelos = { serv: ["#linhasServ", linhaServ], peca: ["#linhasPeca", linhaPeca], pag: ["#linhasPag", linhaPag] };
  f.addEventListener("click", (e) => {
    const add = e.target.closest("[data-add]"), tira = e.target.closest(".linha-it [data-rm]");
    if (add) {
      const [alvo, linha] = modelos[add.dataset.add];
      $(alvo).insertAdjacentHTML("beforeend", linha());
      $(add.dataset.add === "pag" ? ".gValor" : "input", $(alvo).lastElementChild).focus();
    }
    if (tira) tira.closest(".linha-it").remove();
    if (add || tira) { ui.sujo = true; atualizar(); }
  });
}

function formOS(id, preset = {}) {
  const novo = !id;
  const o = novo
    ? { id: uid(), num: db.seq, clienteId: preset.clienteId || "", aparelhoId: preset.aparelhoId || "", entrada: hoje(), previsao: "", defeito: "", obsEntrada: "", senha: "", checklist: {}, fotos: [], servicos: [{}], pecas: [], realizado: "", desconto: 0, status: "analise", historico: [], aprovacao: null, pagamentos: [], garantia: db.config.garantia, entregueEm: "", custoExtra: 0, obsInterna: "", baixaEstoque: false }
    : structuredClone(db.ordens.find((x) => x.id === id));
  let aprovouAgora = false, mudouValor = false;
  const gAte = garantiaAte(o.entregueEm, o.garantia);

  abrir(`${cab(novo ? `Nova OS #${pad(o.num)}` : `OS #${pad(o.num)}`)}
  <form class="form" id="fOS" autocomplete="off">
    ${o.status === "entregue" && gAte ? `<div class="garantia ${gAte < hoje() ? "fim" : ""}">${gAte < hoje() ? "Garantia encerrada em" : "Na garantia até"} ${dataBR(gAte)}</div>` : ""}
    <div class="campo"><label>Situação</label>
      <div class="status-pick">${Object.entries(STATUS).map(([k, v]) => `<label><input type="radio" name="status" value="${k}" ${o.status === k ? "checked" : ""}><span>${v}</span></label>`).join("")}</div>
    </div>
    <div class="campo" id="campoEntrega" hidden><label>Data da entrega</label><input name="entregueEm" type="date" value="${o.entregueEm || hoje()}"></div>

    <div class="grupo">
      <div class="grupo-tit"><h4>Cliente e aparelho</h4></div>
      ${novo ? `<div class="campo"><label>Já é cliente? Busque</label><input name="buscaRapida" inputmode="numeric" placeholder="Telefone com DDD ou IMEI"></div>` : ""}
      <div class="campo"><label>Cliente</label><select name="cliente">${clienteOpts(o.clienteId)}</select></div>
      ${camposNovoCliente}
      <div class="campo"><label>Aparelho</label><select name="aparelho">${apOpts(o.clienteId, o.aparelhoId)}</select></div>
      <div id="novoAparelho" class="form" hidden>${camposAparelho({}, "na")}</div>
      <div class="linha2">
        <div class="campo"><label>Entrada</label><input name="entrada" type="date" value="${o.entrada}"></div>
        <div class="campo"><label>Previsão</label><input name="previsao" type="date" value="${o.previsao || ""}"></div>
      </div>
      <div class="campo"><label>Defeito relatado</label><textarea name="defeito" rows="2" placeholder="Ex: caiu e a tela não acende">${esc(o.defeito)}</textarea></div>
      <div class="campo"><label>Estado e acessórios</label><input name="obsEntrada" value="${esc(o.obsEntrada)}" placeholder="Ex: riscos na traseira, veio com capinha"></div>
    </div>

    <div class="grupo">
      <div class="grupo-tit"><h4>Checklist de entrada</h4><button type="button" data-ck-todos>Tudo OK</button></div>
      <div class="check-grade">${CHECKLIST.map((c) => `<button type="button" class="ck" data-ck="${c}" data-v="${o.checklist[c] || ""}">${c}<b>${CK[o.checklist[c] || ""]}</b></button>`).join("")}</div>
    </div>

    <div class="grupo">
      <div class="grupo-tit"><h4>Fotos do aparelho</h4><small>Só você vê</small></div>
      <div class="fotos" id="fotos"></div>
      <input type="file" id="novaFoto" accept="image/*" multiple hidden>
    </div>

    <div class="grupo">
      <div class="grupo-tit"><h4>Serviços</h4><button type="button" data-add="serv">${ic.mais}Serviço</button></div>
      <div class="linhas" id="linhasServ">${o.servicos.map(linhaServ).join("")}</div>
    </div>
    <div class="grupo">
      <div class="grupo-tit"><h4>Peças</h4><button type="button" data-add="peca">${ic.mais}Peça</button></div>
      <div class="linhas" id="linhasPeca">${o.pecas.map(linhaPeca).join("")}</div>
      <p class="linhas-vazio" id="pecasVazio">Nenhuma peça. As do estoque puxam preço e custo sozinhas.</p>
      <datalist id="listaPecas">${db.pecas.map((p) => `<option value="${esc(p.nome)}">${brl(num(p.preco))} · ${num(p.estoque)} em estoque</option>`).join("")}</datalist>
    </div>
    <div class="linha2">
      <div class="campo"><label>Desconto</label><div class="valor-in"><span>R$</span><input name="desconto" value="${fmtNum(o.desconto)}" inputmode="decimal" placeholder="0,00"></div></div>
      <div class="campo"><label>Garantia (dias)</label><input name="garantia" type="number" min="0" value="${o.garantia ?? ""}"></div>
    </div>

    <div class="apr" id="apr">
      <label class="check"><input type="checkbox" name="aprovado">Cliente aprovou este orçamento</label>
      <p class="aviso" id="aprInfo"></p>
    </div>

    ${grupoPagamentos(o.pagamentos)}
    <div class="totais" id="totais"></div>
    <div class="campo"><label>O que foi feito</label><textarea name="realizado" rows="3" placeholder="Serviço executado e recomendações">${esc(o.realizado)}</textarea></div>

    <div class="grupo interno">
      <div class="grupo-tit"><h4>Interno</h4><small>Não sai no PDF</small></div>
      <div class="linha2">
        <div class="campo"><label>Senha do aparelho</label><input name="senha" value="${esc(o.senha)}"></div>
        <div class="campo"><label>Outros custos</label><div class="valor-in"><span>R$</span><input name="custoExtra" value="${fmtNum(o.custoExtra)}" inputmode="decimal" placeholder="0,00"></div></div>
      </div>
      <div class="campo"><label>Observação interna</label><textarea name="obsInterna" rows="2" placeholder="Fornecedor, detalhes do reparo">${esc(o.obsInterna)}</textarea></div>
      <div class="lucro" id="lucro"></div>
    </div>

    ${o.historico.length ? `<div class="grupo"><div class="grupo-tit"><h4>Histórico</h4></div><ul class="hist">${o.historico.map((h) => `<li><b>${STATUS[h.status]}${h.nota ? `<small>${esc(h.nota)}</small>` : ""}</b><span>${new Date(h.em).toLocaleString("pt-BR", { dateStyle: "short", timeStyle: "short" })}</span></li>`).join("")}</ul></div>` : ""}

    <div class="acoes-os">
      <button class="btn prim cheio2">Salvar</button>
      <button type="button" class="btn" data-os="pdf">${ic.pdf}Enviar PDF</button>
      <button type="button" class="btn zap" data-os="zap">${ic.zap}Avisar cliente</button>
      ${novo ? "" : `<button type="button" class="btn perigo cheio2" data-os="excluir">${ic.lixo}Excluir OS</button>`}
    </div>
  </form>`);

  const f = $("#fOS");
  f.aprovado.checked = aprovacaoValida(o);

  const coletar = () => {
    o.status = f.status.value;
    o.entrada = f.entrada.value || hoje();
    o.previsao = f.previsao.value;
    ["defeito", "obsEntrada", "realizado", "senha", "obsInterna"].forEach((k) => { o[k] = f[k].value.trim(); });
    o.servicos = $$("#linhasServ .linha-it").map((l) => ({ desc: $(".sDesc", l).value.trim(), valor: num($(".sValor", l).value) })).filter((s) => s.desc || s.valor);
    o.pecas = $$("#linhasPeca .linha-it").map((l) => ({ pecaId: l.dataset.pecaId || "", desc: $(".pDesc", l).value.trim(), qtd: num($(".pQtd", l).value) || 1, valor: num($(".pValor", l).value), custo: num($(".pCusto", l).value) })).filter((p) => p.desc || p.valor);
    o.checklist = Object.fromEntries($$(".ck", f).filter((b) => b.dataset.v).map((b) => [b.dataset.ck, b.dataset.v]));
    o.desconto = num(f.desconto.value);
    o.custoExtra = num(f.custoExtra.value);
    o.garantia = f.garantia.value;
    o.pagamentos = lerPagamentos();
    o.entregueEm = o.status === "entregue" ? f.entregueEm.value || hoje() : "";
  };
  const atualizar = () => {
    coletar();
    const t = totaisOS(o);
    if (f.aprovado.checked && aprovouAgora) o.aprovacao = { ass: assinatura(o), total: t.total, data: hoje() };
    else if (o.aprovacao && !aprovacaoValida(o)) { o.aprovacao = null; f.aprovado.checked = false; mudouValor = true; }
    const falta = !f.aprovado.checked && PRECISA_APROVAR.includes(o.status);
    $("#apr").className = `apr ${f.aprovado.checked ? "ok" : falta ? "falta" : ""}`;
    $("#aprInfo").textContent = f.aprovado.checked ? `Aprovado em ${dataBR(o.aprovacao.data)}: ${brl(o.aprovacao.total)}`
      : mudouValor ? "O orçamento mudou depois de aprovado. Confirme de novo com o cliente."
      : "Marque quando o cliente confirmar. Sem isso o reparo não avança.";
    $("#totais").innerHTML = `<div><span>Serviços</span><b>${brl(t.serv)}</b></div><div><span>Peças</span><b>${brl(t.pec)}</b></div>${t.desc ? `<div><span>Desconto</span><b>- ${brl(t.desc)}</b></div>` : ""}<div class="total"><span>Total</span><b>${brl(t.total)}</b></div>${t.pago ? `<div><span>Recebido</span><b>${brl(t.pago)}</b></div><div class="${t.saldo > 0 ? "saldo" : "quit"}"><span>${t.saldo > 0 ? "Falta receber" : "Situação"}</span><b>${t.saldo > 0 ? brl(t.saldo) : "Quitado"}</b></div>` : ""}`;
    $("#lucro").innerHTML = `<span>Custo ${brl(t.custo)}</span><span>Lucro <b class="${t.lucro < 0 ? "neg" : ""}">${brl(t.lucro)}</b></span>`;
    $("#pecasVazio").hidden = !!$("#linhasPeca .linha-it");
    $("#pagVazio").hidden = !!$("#linhasPag .linha-it");
    $("#campoEntrega").hidden = o.status !== "entregue";
    $("#novoCliente").hidden = f.cliente.value !== "__novo";
    $("#novoAparelho").hidden = f.aparelho.value !== "__novo";
  };
  const aprovar = (sim) => {
    f.aprovado.checked = sim;
    aprovouAgora = sim;
    mudouValor = false;
    if (!sim) o.aprovacao = null;
  };

  const mostrarFotos = async () => {
    const imgs = await Promise.all(o.fotos.map((i) => Fotos.ler(i).catch(() => null)));
    if (!f.isConnected) return;
    $("#fotos").innerHTML = o.fotos.map((i, n) => (imgs[n] ? `<div class="foto"><img src="${esc(imgs[n])}" alt="Foto ${n + 1} do aparelho" data-ver-foto><button type="button" class="rm" data-rm-foto="${esc(i)}" aria-label="Remover foto">${ic.x}</button></div>` : "")).join("") +
      `<label for="novaFoto" class="foto foto-add" aria-label="Adicionar foto">${ic.mais}</label>`;
  };
  mostrarFotos();
  $("#novaFoto").addEventListener("change", async (e) => {
    const arquivos = [...e.target.files];
    e.target.value = "";
    ui.sujo = true;
    for (const a of arquivos) {
      try { o.fotos.push(await Fotos.adicionar(a)); }
      catch (erro) { toast("Não foi possível guardar a foto"); }
    }
    mostrarFotos();
  });

  ligarLinhas(f, atualizar);
  f.addEventListener("input", (e) => {
    ui.sujo = true;
    if (["checkbox", "radio", "file"].includes(e.target.type)) return;
    if (e.target.classList.contains("pDesc")) {
      const linha = e.target.closest(".linha-it");
      const p = db.pecas.find((x) => x.nome.toLowerCase() === e.target.value.trim().toLowerCase());
      linha.dataset.pecaId = p ? p.id : "";
      if (p && !$(".pValor", linha).value) $(".pValor", linha).value = fmtNum(num(p.preco));
      if (p && !$(".pCusto", linha).value) $(".pCusto", linha).value = fmtNum(num(p.custo));
    }
    if (e.target.name === "buscaRapida") {
      const d = soDigitos(e.target.value);
      const a = d.length === 15 && db.aparelhos.find((x) => x.imei === d);
      const c = a ? cliente(a.clienteId) : d.length >= 10 && db.clientes.find((x) => waNumero(x.telefone) === waNumero(d));
      if (c) {
        const dele = db.aparelhos.filter((x) => x.clienteId === c.id);
        f.cliente.innerHTML = clienteOpts(c.id);
        f.aparelho.innerHTML = apOpts(c.id, a ? a.id : dele.length === 1 ? dele[0].id : dele.length ? "" : "__novo");
        toast(`${c.nome} encontrado`);
      }
    }
    atualizar();
  });
  f.addEventListener("change", (e) => {
    ui.sujo = true;
    if (e.target.name === "cliente") {
      const v = e.target.value;
      const dele = db.aparelhos.filter((a) => a.clienteId === v);
      f.aparelho.innerHTML = apOpts(v, dele.length === 1 ? dele[0].id : v && !dele.length ? "__novo" : "");
    }
    if (e.target.name === "aprovado") aprovar(e.target.checked);
    if (e.target.name === "status" && e.target.value === "aprovado" && !f.aprovado.checked) aprovar(true);
    atualizar();
  });
  f.addEventListener("click", (e) => {
    const ck = e.target.closest("[data-ck]");
    if (ck) {
      const ordem = Object.keys(CK);
      ck.dataset.v = ordem[(ordem.indexOf(ck.dataset.v) + 1) % ordem.length];
      $("b", ck).textContent = CK[ck.dataset.v];
      ui.sujo = true;
    }
    if (e.target.closest("[data-ck-todos]")) {
      $$(".ck", f).forEach((b) => { b.dataset.v = "ok"; $("b", b).textContent = CK.ok; });
      ui.sujo = true;
    }
    const rf = e.target.closest("[data-rm-foto]");
    if (rf) { o.fotos = o.fotos.filter((i) => i !== rf.dataset.rmFoto); ui.sujo = true; mostrarFotos(); }
    if (e.target.matches("[data-ver-foto]")) verFoto(e.target.src);
  });
  atualizar();

  const salvarOS = () => {
    atualizar();
    const t = totaisOS(o);
    let cid = f.cliente.value, aid = f.aparelho.value, novoC = null, novoA = null;
    if (cid === "__novo") { novoC = lerNovoCliente(f); if (!novoC) return null; cid = novoC.id; }
    if (!cid) { toast("Selecione o cliente"); f.cliente.focus(); return null; }
    if (aid === "__novo") {
      const d = lerAparelho(f, "na"), erro = erroAparelho(d);
      if (erro) { toast(erro); f.namodelo.focus(); return null; }
      novoA = { id: uid(), clienteId: cid, ...d };
      aid = novoA.id;
    }
    if (!aid) { toast("Selecione o aparelho"); f.aparelho.focus(); return null; }
    if (PRECISA_APROVAR.includes(o.status) && !aprovacaoValida(o)) {
      toast("Falta a aprovação do cliente");
      $("#apr").scrollIntoView({ block: "center", behavior: "smooth" });
      return null;
    }
    if (t.pago > t.total && o.status !== "cancelado") { toast("O valor recebido passou do total da OS"); return null; }

    if (novoC) db.clientes.push(novoC);
    if (novoA) db.aparelhos.push(novoA);
    if (novoC || novoA) {
      f.cliente.innerHTML = clienteOpts(cid);
      f.aparelho.innerHTML = apOpts(cid, aid);
      $("#novoCliente").hidden = $("#novoAparelho").hidden = true;
    }
    o.clienteId = cid;
    o.aparelhoId = aid;

    const antigo = db.ordens.find((x) => x.id === o.id);
    if (antigo?.baixaEstoque) moverEstoque(antigo.pecas, +1);
    o.baixaEstoque = BAIXA_ESTOQUE.includes(o.status);
    if (o.baixaEstoque) moverEstoque(o.pecas, -1);
    if (o.historico.at(-1)?.status !== o.status) o.historico.push({ status: o.status, em: new Date().toISOString() });
    if (antigo) Object.assign(antigo, structuredClone(o));
    else { db.ordens.push(structuredClone(o)); db.seq = Math.max(db.seq, o.num) + 1; }
    sincronizarCaixa({ osId: o.id }, o.pagamentos, `OS #${pad(o.num)} · ${cliente(cid).nome}`, "Serviço (OS)");
    aprovouAgora = false;
    if (!save()) return null;
    ui.sujo = false;
    render();
    return o;
  };

  f.addEventListener("submit", (e) => {
    e.preventDefault();
    if (salvarOS()) { fechar(); toast("Ordem salva"); }
  });
  f.addEventListener("click", (e) => {
    const b = e.target.closest("[data-os]");
    if (!b) return;
    if (b.dataset.os === "pdf") { const s = salvarOS(); if (s) enviarPDF(gerarPDF(s), nomeArquivo(s)); }
    if (b.dataset.os === "zap") { const s = salvarOS(); if (s) abrirWhatsApp(s.clienteId, textoOS(s)); }
    if (b.dataset.os === "excluir") {
      if (!confirm(`Excluir a OS #${pad(o.num)} e os pagamentos dela? Não dá para desfazer.`)) return;
      const a = db.ordens.find((x) => x.id === o.id);
      if (a?.baixaEstoque) moverEstoque(a.pecas, +1);
      db.caixa = db.caixa.filter((l) => l.osId !== o.id);
      db.ordens = db.ordens.filter((x) => x.id !== o.id);
      save(); render(); fechar(); toast("OS excluída");
    }
  });
}

function formAndamento(id) {
  const o = db.ordens.find((x) => x.id === id);
  const c = cliente(o.clienteId), t = totaisOS(o);
  const temZap = soDigitos(c?.telefone).length >= 10;
  const i = ETAPAS.indexOf(o.status === "peca" ? "aprovado" : o.status);
  const sugerido = ETAPAS[Math.min(i + 1, ETAPAS.length - 1)];
  abrir(`${cab("Atualizar andamento")}
  <form class="form" id="fAnd" autocomplete="off">
    <div class="detalhe" style="margin:0"><div><span>OS #${pad(o.num)}</span><b>${esc(c?.nome || "-")}</b></div><div><span>Aparelho</span><b>${esc(apNome(aparelho(o.aparelhoId)))}</b></div><div><span>Agora está</span><b>${STATUS[o.status]}</b></div></div>
    <div class="campo"><label>Nova situação</label>
      <div class="status-pick">${Object.entries(STATUS).map(([k, v]) => `<label><input type="radio" name="status" value="${k}" ${k === sugerido ? "checked" : ""}><span>${v}</span></label>`).join("")}</div>
    </div>
    <div class="apr falta" id="andApr"><label class="check"><input type="checkbox" name="aprovado">Cliente aprovou o orçamento de ${brl(t.total)}</label></div>
    <div class="campo"><label>Recado para o cliente (opcional)</label><textarea name="nota" rows="2" placeholder="Ex: a peça chega na quinta"></textarea></div>
    <div class="campo"><label>Mensagem</label><div class="previa" id="previa"></div></div>
    ${temZap ? `<button class="btn zap cheio" data-enviar>${ic.zap}Salvar e abrir no WhatsApp</button>` : `<p class="aviso">Esse cliente está sem WhatsApp cadastrado, então só dá para salvar.</p>`}
    <button class="btn cheio">Só salvar</button>
  </form>`);
  const f = $("#fAnd");
  const montar = () => ({ ...o, status: f.status.value, entregueEm: f.status.value === "entregue" ? o.entregueEm || hoje() : "" });
  const atualizar = () => {
    $("#andApr").hidden = !PRECISA_APROVAR.includes(f.status.value) || aprovacaoValida(o);
    $("#previa").textContent = textoOS(montar(), f.nota.value.trim());
  };
  f.addEventListener("input", atualizar);
  f.addEventListener("change", atualizar);
  atualizar();
  f.addEventListener("submit", (e) => {
    e.preventDefault();
    const nota = f.nota.value.trim(), novo = montar();
    if (novo.status === "orcamento" && !t.total) return toast("Abra a OS e coloque os valores do orçamento");
    if (PRECISA_APROVAR.includes(novo.status) && !aprovacaoValida(o)) {
      if (!f.aprovado.checked) return toast("Confirme a aprovação do cliente");
      o.aprovacao = { ass: assinatura(o), total: t.total, data: hoje() };
    }
    if (o.baixaEstoque) moverEstoque(o.pecas, +1);
    o.baixaEstoque = BAIXA_ESTOQUE.includes(novo.status);
    if (o.baixaEstoque) moverEstoque(o.pecas, -1);
    if (nota || o.status !== novo.status) o.historico.push({ status: novo.status, em: new Date().toISOString(), nota });
    o.status = novo.status;
    o.entregueEm = novo.entregueEm;
    if (!save()) return;
    render(); fechar(); toast("Andamento salvo");
    if (e.submitter?.hasAttribute("data-enviar")) abrirWhatsApp(o.clienteId, textoOS(o, nota));
  });
}

function verFoto(src) {
  const v = document.createElement("div");
  v.className = "visor";
  v.innerHTML = '<img alt="Foto do aparelho ampliada">';
  $("img", v).src = src;
  v.addEventListener("click", () => v.remove());
  document.body.appendChild(v);
}

function moverEstoque(linhas, sinal) {
  linhas.forEach((l) => {
    const p = l.pecaId && peca(l.pecaId);
    if (p) p.estoque = num(p.estoque) + sinal * num(l.qtd);
  });
}

function sincronizarCaixa(vinculo, pagamentos, desc, cat) {
  const [k, v] = Object.entries(vinculo)[0];
  db.caixa = db.caixa.filter((l) => l[k] !== v || l.tipo !== "entrada");
  pagamentos.forEach((p) => db.caixa.push({ id: p.id, tipo: "entrada", desc, cat, valor: p.valor, data: p.data, pagamento: p.forma, ...vinculo }));
}

function formIphone(id) {
  const novo = !id;
  const p = novo ? { modelo: "", gb: "", cor: "", imei: "", bateria: "", condicao: "Seminovo", custo: 0, preco: 0, fornecedor: "", obs: "", entrada: hoje() } : db.iphones.find((x) => x.id === id);
  if (!p) return;
  const compra = novo || db.caixa.some((l) => l.iphoneId === p.id && l.tipo === "saida");
  const t = totaisVenda(p), gAte = p.venda && garantiaAte(p.venda.data, p.venda.garantia);
  abrir(`${cab(novo ? "Novo iPhone" : esc(p.modelo))}
  ${p.venda ? `<div class="detalhe">
      <div class="grande"><span>Vendido por</span><b>${brl(t.total)}</b></div>
      <div><span>Cliente</span><b>${esc(cliente(p.venda.clienteId)?.nome || "-")}</b></div>
      <div><span>Data</span><b>${dataBR(p.venda.data)}</b></div>
      ${gAte ? `<div><span>Garantia até</span><b>${dataBR(gAte)}</b></div>` : ""}
      <div><span>Falta receber</span><b>${brl(t.saldo)}</b></div>
      <div><span>Seu lucro</span><b>${brl(t.lucro)}</b></div>
    </div>
    <div class="acoes-sheet"><div class="duas">
      <button class="btn" data-ip="recibo">${ic.pdf}Enviar recibo</button>
      <button class="btn zap" data-ip="zap">${ic.zap}Mensagem</button>
    </div><button class="btn prim" data-ip="venda">${ic.edit}Editar venda e pagamentos</button></div><div class="titulo">Dados do aparelho</div>` : novo ? "" : `<button class="btn prim cheio" style="margin-bottom:14px" data-ip="venda">${ic.up}Vender este iPhone</button>`}
  <form class="form" id="fIp" autocomplete="off">
    <div class="linha2">
      <div class="campo"><label>Modelo</label><input name="modelo" value="${esc(p.modelo)}" placeholder="iPhone 13 Pro"></div>
      <div class="campo"><label>Armazenamento</label><input name="gb" value="${esc(p.gb)}" placeholder="128 GB"></div>
    </div>
    <div class="linha2">
      <div class="campo"><label>Cor</label><input name="cor" value="${esc(p.cor)}" placeholder="Grafite"></div>
      <div class="campo"><label>Condição</label><select name="condicao">${opts(["Novo", "Seminovo", "Vitrine"], p.condicao)}</select></div>
    </div>
    <div class="linha2">
      <div class="campo"><label>IMEI</label><input name="imei" value="${esc(p.imei)}" inputmode="numeric" maxlength="20" placeholder="15 números"></div>
      <div class="campo"><label>Bateria (%)</label><input name="bateria" value="${esc(p.bateria)}" inputmode="numeric" placeholder="89"></div>
    </div>
    <div class="linha2">
      <div class="campo"><label>Preço de venda</label><div class="valor-in"><span>R$</span><input name="preco" value="${fmtNum(p.preco)}" inputmode="decimal" placeholder="0,00"></div></div>
      <div class="campo"><label>Entrada no estoque</label><input name="entrada" type="date" value="${p.entrada}"></div>
    </div>
    <div class="grupo interno">
      <div class="grupo-tit"><h4>Interno</h4><small>Não sai no recibo</small></div>
      <div class="linha2">
        <div class="campo"><label>Quanto custou</label><div class="valor-in"><span>R$</span><input name="custo" value="${fmtNum(p.custo)}" inputmode="decimal" placeholder="0,00"></div></div>
        <div class="campo"><label>Fornecedor</label><input name="fornecedor" value="${esc(p.fornecedor)}"></div>
      </div>
      <div class="campo"><label>Observação</label><input name="obs" value="${esc(p.obs)}"></div>
      <label class="check"><input type="checkbox" name="compra" ${compra ? "checked" : ""}>Lançar a compra como saída no caixa</label>
    </div>
    <button class="btn prim cheio">Salvar iPhone</button>
    ${novo || p.venda ? "" : `<button type="button" class="btn perigo cheio" data-ip="excluir">${ic.lixo}Excluir</button>`}
  </form>`);
  const f = $("#fIp");
  f.addEventListener("submit", (e) => {
    e.preventDefault();
    const d = { imei: soDigitos(f.imei.value), custo: num(f.custo.value), preco: num(f.preco.value), bateria: soDigitos(f.bateria.value), entrada: f.entrada.value || hoje() };
    ["modelo", "gb", "cor", "condicao", "fornecedor", "obs"].forEach((k) => { d[k] = f[k].value.trim(); });
    if (!d.modelo) return toast("Informe o modelo");
    if (d.imei.length !== 15) return toast("O IMEI precisa ter 15 números");
    if (!p.venda && db.iphones.some((x) => x.imei === d.imei && x.id !== p.id && !x.venda)) return toast("Já existe um iPhone à venda com esse IMEI");
    Object.assign(p, d);
    if (novo) { p.id = uid(); db.iphones.push(p); }
    db.caixa = db.caixa.filter((l) => l.iphoneId !== p.id || l.tipo !== "saida");
    if (f.compra.checked && d.custo) db.caixa.push({ id: uid(), tipo: "saida", desc: `Compra · ${ipNome(p)}`, cat: "Compra de iPhone", valor: d.custo, data: d.entrada, pagamento: "", iphoneId: p.id });
    save(); render(); fechar(); toast("iPhone salvo");
  });
  $$("[data-ip]").forEach((b) => b.addEventListener("click", () => {
    if (b.dataset.ip === "venda") formVenda(p.id);
    if (b.dataset.ip === "recibo") enviarPDF(gerarRecibo(p), `Recibo-${p.modelo.replace(/[^\w]+/g, "-")}-${p.imei.slice(-4)}.pdf`);
    if (b.dataset.ip === "zap") abrirWhatsApp(p.venda.clienteId, textoVenda(p));
    if (b.dataset.ip === "excluir") {
      if (!confirm(`Excluir ${ipNome(p)} do estoque?`)) return;
      db.iphones = db.iphones.filter((x) => x.id !== p.id);
      db.caixa = db.caixa.filter((l) => l.iphoneId !== p.id);
      save(); render(); fechar(); toast("iPhone excluído");
    }
  }));
}

function formVenda(id) {
  const p = db.iphones.find((x) => x.id === id);
  const v = p.venda || { clienteId: "", data: hoje(), valor: p.preco, garantia: db.config.garantia, pagamentos: [] };
  abrir(`${cab(p.venda ? "Editar venda" : "Vender iPhone")}
  <form class="form" id="fVenda" autocomplete="off">
    <div class="detalhe" style="margin:0"><div><span>Aparelho</span><b>${esc(ipNome(p))}</b></div><div><span>IMEI</span><b>${esc(p.imei)}</b></div></div>
    <div class="campo"><label>Cliente</label><select name="cliente">${clienteOpts(v.clienteId)}</select></div>
    ${camposNovoCliente}
    <div class="campo"><label>Valor da venda</label><div class="valor-in"><span>R$</span><input name="valor" value="${fmtNum(v.valor)}" inputmode="decimal" placeholder="0,00"></div></div>
    <div class="linha2">
      <div class="campo"><label>Data</label><input name="data" type="date" value="${v.data}"></div>
      <div class="campo"><label>Garantia (dias)</label><input name="garantia" type="number" min="0" value="${v.garantia}"></div>
    </div>
    ${grupoPagamentos(v.pagamentos)}
    <div class="totais" id="totais"></div>
    <button class="btn prim cheio">${p.venda ? "Salvar venda" : "Confirmar venda"}</button>
    ${p.venda ? `<button type="button" class="btn perigo cheio" data-cancelar>Cancelar venda e voltar ao estoque</button>` : ""}
  </form>`);
  const f = $("#fVenda");
  const atualizar = () => {
    const total = num(f.valor.value), pago = somaPag(lerPagamentos());
    $("#totais").innerHTML = `<div><span>Recebido</span><b>${brl(pago)}</b></div><div class="${pago < total ? "saldo" : "quit"}"><span>Falta receber</span><b>${brl(total - pago)}</b></div>`;
    $("#pagVazio").hidden = !!$("#linhasPag .linha-it");
    $("#novoCliente").hidden = f.cliente.value !== "__novo";
  };
  ligarLinhas(f, atualizar);
  ["input", "change"].forEach((ev) => f.addEventListener(ev, () => { ui.sujo = true; atualizar(); }));
  atualizar();
  f.addEventListener("submit", (e) => {
    e.preventDefault();
    const pagamentos = lerPagamentos(), valor = num(f.valor.value);
    let cid = f.cliente.value;
    if (!cid) return toast("Selecione o cliente");
    if (!valor) return toast("Informe o valor da venda");
    if (somaPag(pagamentos) > valor) return toast("O valor recebido passou do total");
    if (cid === "__novo") {
      const c = lerNovoCliente(f);
      if (!c) return;
      db.clientes.push(c);
      cid = c.id;
    }
    p.venda = { clienteId: cid, data: f.data.value || hoje(), valor, garantia: num(f.garantia.value), pagamentos };
    sincronizarCaixa({ iphoneId: p.id }, pagamentos, `Venda ${p.modelo} · ${cliente(cid).nome}`, "Venda de iPhone");
    save(); render(); formIphone(p.id); toast("Venda salva");
  });
  f.querySelector("[data-cancelar]")?.addEventListener("click", () => {
    if (db.iphones.some((x) => x.id !== p.id && x.imei === p.imei && !x.venda)) return toast("Esse IMEI já voltou ao estoque em outro cadastro");
    if (!confirm("Cancelar a venda? Os pagamentos dela saem do caixa.")) return;
    delete p.venda;
    sincronizarCaixa({ iphoneId: p.id }, [], "", "");
    save(); render(); fechar(); toast("iPhone voltou ao estoque");
  });
}

function verCliente(id) {
  const c = cliente(id);
  const aps = db.aparelhos.filter((a) => a.clienteId === id);
  const ordens = db.ordens.filter((o) => o.clienteId === id).sort((a, b) => b.num - a.num);
  const compras = db.iphones.filter((p) => p.venda?.clienteId === id);
  const pago = ordens.reduce((s, o) => s + totaisOS(o).pago, 0) + compras.reduce((s, p) => s + totaisVenda(p).pago, 0);
  abrir(`${cab(esc(c.nome))}
    <div class="detalhe">
      <div><span>WhatsApp</span><b>${esc(fone(c.telefone) || "-")}</b></div>
      ${c.cpf ? `<div><span>CPF</span><b>${esc(c.cpf)}</b></div>` : ""}
      ${c.endereco ? `<div><span>Endereço</span><b>${esc(c.endereco)}</b></div>` : ""}
      <div><span>Já pagou</span><b>${brl(pago)}</b></div>
      ${c.obs ? `<div><span>Obs.</span><b>${esc(c.obs)}</b></div>` : ""}
    </div>
    <div class="acoes-sheet"><div class="duas">
      ${c.telefone ? `<a class="btn zap" href="https://wa.me/${waNumero(c.telefone)}" target="_blank" rel="noopener">${ic.zap}Conversar</a>` : ""}
      <button class="btn" data-acao="editar-cliente" data-id="${c.id}">${ic.edit}Editar</button>
    </div></div>
    <div class="titulo">Aparelhos <button data-acao="novo-aparelho" data-id="${c.id}">+ Aparelho</button></div>
    <div class="lista">${aps.length ? aps.map((a) => `<button class="item" data-acao="ver-aparelho" data-id="${a.id}">
      <div class="item-info"><strong>${esc(apNome(a))}</strong><span>${esc([a.cor, a.imei ? "IMEI " + a.imei : ""].filter(Boolean).join(" · ") || "Sem IMEI")}</span></div>
      <div class="item-dir"><small>${db.ordens.filter((o) => o.aparelhoId === a.id).length} OS</small></div></button>`).join("") : vazio("Nenhum aparelho cadastrado.", "novo-aparelho", "Cadastrar aparelho", c.id)}</div>
    <button class="btn prim cheio" style="margin-top:12px" data-acao="nova-os-cliente" data-id="${c.id}">${ic.os}Abrir OS para ${esc(c.nome.split(" ")[0])}</button>
    ${ordens.length ? `<div class="titulo">Ordens de serviço</div><div class="lista">${ordens.map(cardOS).join("")}</div>` : ""}
    ${compras.length ? `<div class="titulo">iPhones comprados</div><div class="mini">${compras.map((p) => `<button data-acao="ver-iphone" data-id="${p.id}"><div>${esc(ipNome(p))}<span>${dataBR(p.venda.data)}</span></div><b>${brl(p.venda.valor)}</b></button>`).join("")}</div>` : ""}
  `);
}

function formCliente(id) {
  const novo = !id;
  const c = novo ? { nome: "", telefone: "", cpf: "", endereco: "", obs: "" } : cliente(id);
  abrir(`${cab(novo ? "Novo cliente" : "Editar cliente")}
  <form class="form" id="fCli" autocomplete="off">
    <div class="campo"><label>Nome</label><input name="nome" value="${esc(c.nome)}" placeholder="Nome do cliente" required></div>
    <div class="linha2">
      <div class="campo"><label>WhatsApp</label><input name="telefone" value="${esc(c.telefone)}" inputmode="tel" placeholder="(00) 9 0000-0000"></div>
      <div class="campo"><label>CPF (opcional)</label><input name="cpf" value="${esc(c.cpf)}" inputmode="numeric"></div>
    </div>
    <div class="campo"><label>Endereço (opcional)</label><input name="endereco" value="${esc(c.endereco)}"></div>
    <div class="campo"><label>Observação interna</label><textarea name="obs" rows="2">${esc(c.obs)}</textarea></div>
    ${novo ? `<div class="titulo" style="margin:10px 0 0">Aparelho (opcional)</div>${camposAparelho({}, "a")}` : ""}
    <button class="btn prim cheio">Salvar</button>
    ${novo ? "" : `<button type="button" class="btn perigo cheio" data-excluir>${ic.lixo}Excluir cliente</button>`}
  </form>`);
  const f = $("#fCli");
  f.addEventListener("submit", (e) => {
    e.preventDefault();
    const dados = Object.fromEntries(["nome", "telefone", "cpf", "endereco", "obs"].map((k) => [k, f[k].value.trim()]));
    if (!dados.nome) return toast("Informe o nome");
    if (novo) {
      const nc = { id: uid(), ...dados, criado: hoje() };
      const a = lerAparelho(f, "a");
      if (Object.values(a).some(Boolean)) {
        const erro = erroAparelho(a);
        if (erro) return toast(erro);
        db.aparelhos.push({ id: uid(), clienteId: nc.id, ...a });
      }
      db.clientes.push(nc);
      c.id = nc.id;
    } else Object.assign(c, dados);
    save(); render(); verCliente(c.id); toast("Cliente salvo");
  });
  f.querySelector("[data-excluir]")?.addEventListener("click", () => {
    if (db.ordens.some((o) => o.clienteId === c.id) || db.iphones.some((p) => p.venda?.clienteId === c.id)) return toast("Cliente com OS ou compra não pode ser excluído");
    if (!confirm(`Excluir ${c.nome} e os aparelhos dele?`)) return;
    db.aparelhos = db.aparelhos.filter((a) => a.clienteId !== c.id);
    db.clientes = db.clientes.filter((x) => x.id !== c.id);
    save(); render(); fechar(); toast("Cliente excluído");
  });
}

function formAparelho(id, clienteId) {
  const novo = !id;
  const a = novo ? { clienteId } : aparelho(id);
  const ordens = novo ? [] : db.ordens.filter((o) => o.aparelhoId === a.id).sort((x, y) => y.num - x.num);
  abrir(`${cab(novo ? "Novo aparelho" : esc(apNome(a)))}
  <form class="form" id="fAp" autocomplete="off">
    <div class="detalhe" style="margin:0"><div><span>Cliente</span><b>${esc(cliente(a.clienteId)?.nome || "-")}</b></div></div>
    ${camposAparelho(a)}
    <button class="btn prim cheio">Salvar aparelho</button>
    ${novo ? "" : `<div class="linha2">
      <button type="button" class="btn" data-acao="nova-os-aparelho" data-id="${a.id}">${ic.os}Nova OS</button>
      <button type="button" class="btn perigo" data-excluir>${ic.lixo}Excluir</button></div>`}
  </form>
  ${ordens.length ? `<div class="titulo">Histórico do aparelho</div><div class="lista">${ordens.map(cardOS).join("")}</div>` : ""}`);
  const f = $("#fAp");
  f.addEventListener("submit", (e) => {
    e.preventDefault();
    const d = lerAparelho(f), erro = erroAparelho(d, a.id);
    if (erro) return toast(erro);
    Object.assign(a, d);
    if (novo) { a.id = uid(); db.aparelhos.push(a); }
    save(); render(); verCliente(a.clienteId); toast("Aparelho salvo");
  });
  f.querySelector("[data-excluir]")?.addEventListener("click", () => {
    if (ordens.length) return toast("Aparelho com OS não pode ser excluído");
    if (!confirm("Excluir esse aparelho?")) return;
    db.aparelhos = db.aparelhos.filter((x) => x.id !== a.id);
    save(); render(); verCliente(a.clienteId); toast("Aparelho excluído");
  });
}

function formPeca(id) {
  const novo = !id;
  const p = novo ? { nome: "", codigo: "", fornecedor: "", custo: 0, preco: 0, estoque: 0, minimo: 1 } : peca(id);
  abrir(`${cab(novo ? "Nova peça" : "Editar peça")}
  <form class="form" id="fPeca" autocomplete="off">
    <div class="campo"><label>Nome da peça</label><input name="nome" value="${esc(p.nome)}" placeholder="Ex: Tela iPhone 11 Incell" required></div>
    <div class="linha2">
      <div class="campo"><label>Preço de venda</label><div class="valor-in"><span>R$</span><input name="preco" value="${fmtNum(p.preco)}" inputmode="decimal" placeholder="0,00"></div></div>
      <div class="campo"><label>Custo</label><div class="valor-in"><span>R$</span><input name="custo" value="${fmtNum(p.custo)}" inputmode="decimal" placeholder="0,00"></div></div>
    </div>
    <div class="linha2">
      <div class="campo"><label>Em estoque</label><input name="estoque" value="${num(p.estoque)}" inputmode="decimal"></div>
      <div class="campo"><label>Avisar quando chegar a</label><input name="minimo" value="${num(p.minimo)}" inputmode="decimal"></div>
    </div>
    <div class="linha2">
      <div class="campo"><label>Código (opcional)</label><input name="codigo" value="${esc(p.codigo)}"></div>
      <div class="campo"><label>Fornecedor (opcional)</label><input name="fornecedor" value="${esc(p.fornecedor)}"></div>
    </div>
    <button class="btn prim cheio">Salvar peça</button>
    ${novo ? "" : `<button type="button" class="btn perigo cheio" data-excluir>${ic.lixo}Excluir peça</button>`}
  </form>`);
  const f = $("#fPeca");
  f.addEventListener("submit", (e) => {
    e.preventDefault();
    const d = { nome: f.nome.value.trim(), codigo: f.codigo.value.trim(), fornecedor: f.fornecedor.value.trim(), preco: num(f.preco.value), custo: num(f.custo.value), estoque: num(f.estoque.value), minimo: num(f.minimo.value) };
    if (!d.nome) return toast("Informe o nome da peça");
    if (novo) db.pecas.push({ id: uid(), ...d }); else Object.assign(p, d);
    save(); render(); fechar(); toast("Peça salva");
  });
  f.querySelector("[data-excluir]")?.addEventListener("click", () => {
    if (!confirm(`Excluir ${p.nome}?`)) return;
    db.pecas = db.pecas.filter((x) => x.id !== p.id);
    save(); render(); fechar(); toast("Peça excluída");
  });
}

function formLanc(id, tipo) {
  const novo = !id;
  const l = novo ? { tipo, desc: "", valor: 0, data: hoje(), cat: "", pagamento: "Pix" } : db.caixa.find((x) => x.id === id);
  if (l.osId) { formOS(l.osId); toast("Esse valor vem da OS"); return; }
  if (l.iphoneId) { formIphone(l.iphoneId); toast("Esse valor vem do iPhone"); return; }
  const render2 = (t) => `${cab(novo ? "Novo lançamento" : "Editar lançamento")}
  <form class="form" id="fLanc" autocomplete="off">
    <div class="tipo-toggle">
      <label><input type="radio" name="tipo" value="entrada" ${t === "entrada" ? "checked" : ""}><span class="e">${ic.up}Entrada</span></label>
      <label><input type="radio" name="tipo" value="saida" ${t === "saida" ? "checked" : ""}><span class="s">${ic.down}Saída</span></label>
    </div>
    <div class="campo"><label>Descrição</label><input name="desc" value="${esc(l.desc)}" placeholder="${t === "entrada" ? "Ex: Venda de capinha e película" : "Ex: Compra de telas"}"></div>
    <div class="linha2">
      <div class="campo"><label>Valor</label><div class="valor-in"><span>R$</span><input name="valor" value="${fmtNum(l.valor)}" inputmode="decimal" placeholder="0,00"></div></div>
      <div class="campo"><label>Data</label><input name="data" type="date" value="${l.data}"></div>
    </div>
    <div class="linha2">
      <div class="campo"><label>Categoria</label><select name="cat">${opts(t === "entrada" ? CAT_ENTRADA : CAT_SAIDA, l.cat)}</select></div>
      <div class="campo"><label>Pagamento</label><select name="pagamento">${opts(PAGAMENTOS, l.pagamento, "-")}</select></div>
    </div>
    <button class="btn prim cheio">Salvar</button>
    ${novo ? "" : `<button type="button" class="btn perigo cheio" data-excluir>${ic.lixo}Excluir lançamento</button>`}
  </form>`;
  const montar = (t) => {
    abrir(render2(t));
    const f = $("#fLanc");
    $$("[name=tipo]", f).forEach((r) => r.addEventListener("change", () => { l.desc = f.desc.value; l.valor = num(f.valor.value); montar(r.value); }));
    f.addEventListener("submit", (e) => {
      e.preventDefault();
      const d = { tipo: f.tipo.value, desc: f.desc.value.trim(), valor: num(f.valor.value), data: f.data.value || hoje(), cat: f.cat.value, pagamento: f.pagamento.value };
      if (!d.desc || !d.valor) return toast("Preencha descrição e valor");
      if (novo) db.caixa.push({ id: uid(), ...d }); else Object.assign(l, d);
      ui.mes = d.data.slice(0, 7);
      save(); render(); fechar(); toast("Lançamento salvo");
    });
    f.querySelector("[data-excluir]")?.addEventListener("click", () => {
      if (!confirm("Excluir esse lançamento?")) return;
      db.caixa = db.caixa.filter((x) => x.id !== l.id);
      save(); render(); fechar();
    });
  };
  montar(l.tipo);
}

async function exportar() {
  const fotos = {};
  try {
    for (const i of db.ordens.flatMap((o) => o.fotos)) { const d = await Fotos.ler(i); if (d) fotos[i] = d; }
  } catch (e) { return toast("Não foi possível ler as fotos"); }
  enviarArquivo(new File([JSON.stringify({ ...db, fotos })], `backup-negocell-${hoje()}.json`, { type: "application/json" }), "Backup salvo");
}
function importar(arquivo) {
  const r = new FileReader();
  r.onload = async () => {
    try {
      const { fotos = {}, ...d } = JSON.parse(r.result);
      if (!Array.isArray(d.ordens) || !Array.isArray(d.aparelhos)) throw 0;
      if (!confirm("Restaurar esse backup? Os dados atuais serão substituídos.")) return;
      for (const [i, dados] of Object.entries(fotos)) await Fotos.gravar(i, dados);
      db = { ...structuredClone(PADRAO), ...d, config: { ...PADRAO.config, ...d.config } };
      if (save()) toast("Backup restaurado");
      render();
    } catch (e) { toast("Arquivo de backup inválido"); }
  };
  r.readAsText(arquivo);
}

const acoes = {
  fechar: pedirFechar,
  ir: (b) => ir(b.dataset.view),
  ajustes: () => ir("ajustes"),
  filtro: (b) => { ui.filtro = b.dataset.f; ui.busca = ""; render(); },
  "aba-estoque": (b) => { ui.estoque = b.dataset.a; ui.busca = ""; render(); },
  "ver-pecas": () => { ui.estoque = "pecas"; ir("estoque"); },
  mes: (b) => { const d = deISO(ui.mes + "-01"); d.setMonth(d.getMonth() + Number(b.dataset.d)); ui.mes = iso(d).slice(0, 7); render(); },
  "nova-os": () => formOS(),
  "nova-os-cliente": (b) => { const a = db.aparelhos.filter((x) => x.clienteId === b.dataset.id); formOS(null, { clienteId: b.dataset.id, aparelhoId: a.length === 1 ? a[0].id : a.length ? "" : "__novo" }); },
  "nova-os-aparelho": (b) => formOS(null, { clienteId: aparelho(b.dataset.id).clienteId, aparelhoId: b.dataset.id }),
  "ver-os": (b) => formOS(b.dataset.id),
  andamento: (b) => formAndamento(b.dataset.id),
  "novo-iphone": () => formIphone(),
  "ver-iphone": (b) => formIphone(b.dataset.id),
  "novo-cliente": () => formCliente(),
  "ver-cliente": (b) => verCliente(b.dataset.id),
  "editar-cliente": (b) => formCliente(b.dataset.id),
  "novo-aparelho": (b) => formAparelho(null, b.dataset.id),
  "ver-aparelho": (b) => formAparelho(b.dataset.id),
  "nova-peca": () => formPeca(),
  "ver-peca": (b) => formPeca(b.dataset.id),
  "nova-ent": () => formLanc(null, "entrada"),
  "nova-sai": () => formLanc(null, "saida"),
  "ver-lanc": (b) => formLanc(b.dataset.id),
  relatorio: () => relatorioMes(ui.mes),
  exportar,
  importar: () => $("#arquivo-backup").click()
};

document.addEventListener("click", (e) => {
  const nav = e.target.closest(".nav button");
  if (nav) return ir(nav.dataset.view);
  const b = e.target.closest("[data-acao]");
  if (b && acoes[b.dataset.acao]) { e.preventDefault(); acoes[b.dataset.acao](b); }
});
document.addEventListener("input", (e) => {
  if (e.target.id === "busca" && FILTRO_LISTA[ui.view]) {
    ui.busca = e.target.value;
    $("#lista").innerHTML = FILTRO_LISTA[ui.view]();
  }
});
document.addEventListener("submit", (e) => {
  if (e.target.id !== "formConfig") return;
  e.preventDefault();
  const f = e.target;
  ["nome", "slogan", "telefone", "instagram", "endereco", "cnpj", "termo"].forEach((k) => { db.config[k] = f[k].value.trim(); });
  db.config.nome ||= PADRAO.config.nome;
  db.config.garantia = num(f.garantia.value);
  save(); toast("Dados salvos");
});
$("#fab").addEventListener("click", () => {
  if (ui.view === "clientes") return formCliente();
  if (ui.view === "estoque") return ui.estoque === "iphones" ? formIphone() : formPeca();
  if (ui.view === "ordens") return formOS();
  menuAdicionar();
});
$("#arquivo-backup").addEventListener("change", (e) => { if (e.target.files[0]) importar(e.target.files[0]); e.target.value = ""; });
document.addEventListener("keydown", (e) => { if (e.key === "Escape" && $("#sheet").classList.contains("aberto")) pedirFechar(); });

render();
Fotos.limpar(db.ordens.flatMap((o) => o.fotos)).catch(() => {});
navigator.storage?.persist?.().catch(() => {});
setTimeout(() => $("#carregando").classList.add("saindo"), sessionStorage.getItem("nc-in") ? 0 : 1700);
sessionStorage.setItem("nc-in", "1");

if ("serviceWorker" in navigator && location.protocol.startsWith("http")) {
  window.addEventListener("load", () => navigator.serviceWorker.register("sw.js").catch(() => {}));
}
