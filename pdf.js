const PDF_AZUL = [38, 36, 98];
const PDF_CLARO = [83, 190, 228];
const PDF_ESCURO = [24, 26, 42];
const PDF_CINZA = [104, 110, 128];

function pdfCabecalho(doc, titulo, subtitulo) {
  const cfg = db.config;
  const W = doc.internal.pageSize.getWidth();
  doc.addImage(LOGO_DATA, "JPEG", 12, 5, 34, 34);
  doc.setTextColor(...PDF_AZUL);
  doc.setFont("helvetica", "bold");
  doc.setFontSize(17);
  doc.text(cfg.nome.toUpperCase(), W - 12, 14, { align: "right" });
  doc.setFont("helvetica", "normal");
  doc.setFontSize(9);
  doc.setTextColor(...PDF_CINZA);
  const info = [cfg.slogan, [cfg.telefone, cfg.instagram].filter(Boolean).join("  |  "), cfg.endereco, cfg.cnpj ? "CNPJ/CPF: " + cfg.cnpj : ""].filter(Boolean);
  info.forEach((t, i) => doc.text(t, W - 12, 20 + i * 4.8, { align: "right" }));
  doc.setFillColor(...PDF_AZUL);
  doc.rect(0, 43, W, 11, "F");
  doc.setFillColor(...PDF_CLARO);
  doc.rect(0, 54, W, 1, "F");
  doc.setTextColor(255, 255, 255);
  doc.setFont("helvetica", "bold");
  doc.setFontSize(12);
  doc.text(titulo, 12, 50.3);
  doc.setFont("helvetica", "normal");
  doc.setFontSize(9);
  doc.text(subtitulo, W - 12, 50.3, { align: "right" });
  doc.setTextColor(...PDF_ESCURO);
  return 65;
}

function pdfQuebra(doc, y, precisa) {
  if (y + precisa > doc.internal.pageSize.getHeight() - 16) { doc.addPage(); return 16; }
  return y;
}

function pdfSecao(doc, y, titulo) {
  const W = doc.internal.pageSize.getWidth();
  y = pdfQuebra(doc, y, 14);
  doc.setFont("helvetica", "bold");
  doc.setFontSize(10);
  doc.setTextColor(...PDF_AZUL);
  doc.text(titulo.toUpperCase(), 12, y);
  doc.setDrawColor(...PDF_AZUL);
  doc.setLineWidth(0.4);
  doc.line(12, y + 1.6, W - 12, y + 1.6);
  doc.setTextColor(...PDF_ESCURO);
  return y + 7;
}

function pdfTabela(doc, y, colunas, linhas) {
  const W = doc.internal.pageSize.getWidth();
  const larg = W - 24;
  doc.setFillColor(238, 241, 247);
  doc.rect(12, y - 4.5, larg, 7, "F");
  doc.setFont("helvetica", "bold");
  doc.setFontSize(8.5);
  doc.setTextColor(...PDF_CINZA);
  let x = 12;
  colunas.forEach((c) => {
    const tx = c.align === "right" ? x + c.w * larg - 2 : x + 2;
    doc.text(c.t, tx, y, { align: c.align || "left" });
    x += c.w * larg;
  });
  y += 7;
  doc.setFont("helvetica", "normal");
  doc.setFontSize(9.5);
  doc.setTextColor(...PDF_ESCURO);
  linhas.forEach((ln) => {
    const quebrado = doc.splitTextToSize(String(ln[0]), colunas[0].w * larg - 4);
    const h = quebrado.length * 4.4 + 2.6;
    y = pdfQuebra(doc, y, h);
    let x2 = 12;
    ln.forEach((cel, i) => {
      const c = colunas[i];
      if (i === 0) doc.text(quebrado, x2 + 2, y);
      else doc.text(String(cel), c.align === "right" ? x2 + c.w * larg - 2 : x2 + 2, y, { align: c.align || "left" });
      x2 += c.w * larg;
    });
    doc.setDrawColor(225, 229, 236);
    doc.setLineWidth(0.2);
    doc.line(12, y + h - 3.6, W - 12, y + h - 3.6);
    y += h;
  });
  return y + 2;
}

function pdfTexto(doc, y, texto) {
  const W = doc.internal.pageSize.getWidth();
  doc.setFont("helvetica", "normal");
  doc.setFontSize(9.5);
  const linhas = doc.splitTextToSize(texto, W - 24);
  linhas.forEach((l) => { y = pdfQuebra(doc, y, 5); doc.text(l, 12, y); y += 4.6; });
  return y + 2;
}

function pdfDuasCaixas(doc, y, esquerda, direita) {
  const W = doc.internal.pageSize.getWidth();
  const w = (W - 30) / 2;
  [[12, ...esquerda], [18 + w, ...direita]].forEach(([x, titulo, pares]) => {
    doc.setDrawColor(214, 219, 232);
    doc.setLineWidth(0.3);
    doc.roundedRect(x, y - 5, w, 31, 2, 2, "S");
    doc.setFont("helvetica", "bold");
    doc.setFontSize(8.5);
    doc.setTextColor(...PDF_AZUL);
    doc.text(titulo, x + 4, y);
    pares.forEach(([k, v], i) => {
      doc.setFont("helvetica", "bold");
      doc.setFontSize(9);
      doc.setTextColor(...PDF_CINZA);
      doc.text(k, x + 4, y + 6 + i * 5);
      doc.setFont("helvetica", "normal");
      doc.setTextColor(...PDF_ESCURO);
      doc.text(doc.splitTextToSize(String(v || "-"), w - 28)[0], x + 24, y + 6 + i * 5);
    });
  });
  return y + 36;
}

function pdfTotais(doc, y, linhas, total, notas) {
  const W = doc.internal.pageSize.getWidth();
  const tx = W - 12, lx = W - 82;
  y = pdfQuebra(doc, y, linhas.length * 5.5 + 34);
  doc.setFontSize(9.5);
  doc.setFont("helvetica", "normal");
  doc.setTextColor(...PDF_ESCURO);
  notas.filter(Boolean).forEach((n, i) => doc.text(n, 12, y + i * 5.5));
  doc.setFontSize(10);
  const linha = ([k, v]) => {
    doc.setFont("helvetica", "normal");
    doc.setTextColor(...PDF_CINZA);
    doc.text(k, lx, y);
    doc.setTextColor(...PDF_ESCURO);
    doc.text(v, tx - 2, y, { align: "right" });
    y += 5.5;
  };
  linhas.forEach(linha);
  doc.setFillColor(...PDF_AZUL);
  doc.roundedRect(lx - 4, y - 3, 74, 11, 2, 2, "F");
  doc.setTextColor(255, 255, 255);
  doc.setFont("helvetica", "bold");
  doc.setFontSize(12);
  doc.text("TOTAL", lx, y + 4.3);
  doc.text(brl(total.total), tx - 2, y + 4.3, { align: "right" });
  y += 14;
  doc.setFontSize(10);
  if (total.pago) [["Recebido", brl(total.pago)], ["Falta pagar", brl(Math.max(0, total.saldo))]].forEach(linha);
  return y + 4;
}

function pdfPagamentos(doc, y, lista) {
  if (!lista.length) return y;
  y = pdfSecao(doc, y, "Pagamentos recebidos");
  return pdfTabela(doc, y, [{ t: "Forma", w: 0.5 }, { t: "Data", w: 0.25 }, { t: "Valor", w: 0.25, align: "right" }], lista.map((p) => [p.forma, dataBR(p.data), brl(p.valor)])) + 2;
}

function pdfFinal(doc, y) {
  const W = doc.internal.pageSize.getWidth();
  if (db.config.termo) {
    doc.setFont("helvetica", "normal");
    doc.setFontSize(8);
    const termo = doc.splitTextToSize(db.config.termo, W - 24);
    y = pdfQuebra(doc, y, termo.length * 3.6 + 4);
    doc.setFontSize(8);
    doc.setTextColor(...PDF_CINZA);
    doc.text(termo, 12, y);
    y += termo.length * 3.6 + 2;
  }
  y = pdfQuebra(doc, y, 19) + 12;
  doc.setDrawColor(...PDF_CINZA);
  doc.setLineWidth(0.3);
  doc.line(12, y, 92, y);
  doc.line(W - 92, y, W - 12, y);
  doc.setFontSize(8.5);
  doc.setTextColor(...PDF_CINZA);
  doc.text("Assinatura do cliente", 52, y + 4.5, { align: "center" });
  doc.text(db.config.nome, W - 52, y + 4.5, { align: "center" });
  pdfRodape(doc);
  return doc;
}

const novoDoc = () => new window.jspdf.jsPDF({ unit: "mm", format: "a4" });
const dadosCliente = (c = {}) => ["CLIENTE", [["Nome", c.nome], ["Telefone", fone(c.telefone)], ["CPF", c.cpf], ["Endereço", c.endereco]]];

function gerarPDF(o) {
  const doc = novoDoc();
  const a = aparelho(o.aparelhoId) || {}, t = totaisOS(o);
  const ehOrc = o.status === "orcamento";
  let y = pdfCabecalho(doc, `${ehOrc ? "ORÇAMENTO" : "ORDEM DE SERVIÇO"} Nº ${pad(o.num)}`, `Entrada: ${dataBR(o.entrada)}${o.previsao && !o.entregueEm ? "   Previsão: " + dataBR(o.previsao) : ""}${o.entregueEm ? "   Entrega: " + dataBR(o.entregueEm) : ""}   ${o.status === "peca" ? "Aguardando peça" : STATUS[o.status]}`);
  y = pdfDuasCaixas(doc, y, dadosCliente(cliente(o.clienteId)), ["APARELHO", [["Modelo", apNome(a)], ["Cor", a.cor], ["IMEI", a.imei]]]);

  if (o.defeito || o.obsEntrada) {
    y = pdfSecao(doc, y, "Defeito relatado");
    y = pdfTexto(doc, y, [o.defeito, o.obsEntrada ? "Estado e acessórios: " + o.obsEntrada : ""].filter(Boolean).join("\n"));
  }
  const ck = CHECKLIST.filter((c) => o.checklist[c]);
  if (ck.length) {
    y = pdfSecao(doc, y, "Checklist de entrada");
    y = pdfTexto(doc, y, ["ok", "defeito", "nt"].map((v) => [v, ck.filter((c) => o.checklist[c] === v)]).filter(([, l]) => l.length).map(([v, l]) => `${{ ok: "Funcionando", defeito: "Com defeito", nt: "Não testado" }[v]}: ${l.join(", ")}`).join("\n"));
  }
  if (o.servicos.length) {
    y = pdfSecao(doc, y, "Serviços");
    y = pdfTabela(doc, y, [{ t: "Descrição", w: 0.78 }, { t: "Valor", w: 0.22, align: "right" }], o.servicos.map((s) => [s.desc || "Serviço", brl(s.valor)]));
  }
  if (o.pecas.length) {
    y = pdfSecao(doc, y, "Peças");
    y = pdfTabela(doc, y, [{ t: "Peça", w: 0.52 }, { t: "Qtd", w: 0.1, align: "right" }, { t: "Valor un.", w: 0.18, align: "right" }, { t: "Subtotal", w: 0.2, align: "right" }],
      o.pecas.map((p) => [p.desc || "Peça", String(p.qtd).replace(".", ","), brl(p.valor), brl(p.qtd * p.valor)]));
  }
  if (o.realizado) {
    y = pdfSecao(doc, y, "Serviço realizado");
    y = pdfTexto(doc, y, o.realizado);
  }
  y = pdfPagamentos(doc, y, o.pagamentos);
  const g = num(o.garantia);
  y = pdfTotais(doc, y + 2, [["Serviços", brl(t.serv)], ["Peças", brl(t.pec)], ...(t.desc ? [["Desconto", "- " + brl(t.desc)]] : [])], t, [
    ehOrc ? "Orçamento válido por 7 dias." : o.aprovacao ? `Orçamento aprovado em ${dataBR(o.aprovacao.data)}.` : "",
    g ? `Garantia: ${g} dias ${o.entregueEm ? `(até ${dataBR(garantiaAte(o.entregueEm, g))})` : "a partir da entrega"}` : ""
  ]);
  return pdfFinal(doc, y);
}

function gerarRecibo(p) {
  const doc = novoDoc();
  const v = p.venda, t = totaisVenda(p);
  let y = pdfCabecalho(doc, "RECIBO DE VENDA", `Data: ${dataBR(v.data)}`);
  y = pdfDuasCaixas(doc, y, dadosCliente(cliente(v.clienteId)), ["APARELHO", [["Modelo", [p.modelo, p.gb].filter(Boolean).join(" ")], ["Cor", p.cor], ["IMEI", p.imei], ["Condição", p.condicao + (p.bateria ? ` | Bateria ${p.bateria}%` : "")]]]);
  y = pdfPagamentos(doc, y, v.pagamentos);
  y = pdfTotais(doc, y + 2, [], t, [v.garantia ? `Garantia: ${v.garantia} dias (até ${dataBR(garantiaAte(v.data, v.garantia))})` : ""]);
  return pdfFinal(doc, y);
}

function pdfRodape(doc) {
  const W = doc.internal.pageSize.getWidth(), H = doc.internal.pageSize.getHeight();
  const n = doc.getNumberOfPages();
  for (let i = 1; i <= n; i++) {
    doc.setPage(i);
    doc.setFontSize(7.5);
    doc.setTextColor(...PDF_CINZA);
    doc.text([db.config.nome, db.config.telefone].filter(Boolean).join(" | "), 12, H - 8);
    doc.text(`Página ${i} de ${n}`, W - 12, H - 8, { align: "right" });
  }
}

const nomeArquivo = (o) => `${o.status === "orcamento" ? "Orcamento" : "OS"}-${pad(o.num)}.pdf`;

async function enviarArquivo(arquivo, ok) {
  const celular = /Android|iPhone|iPad|iPod/i.test(navigator.userAgent) || (navigator.platform === "MacIntel" && navigator.maxTouchPoints > 1);
  if (celular && navigator.canShare?.({ files: [arquivo] })) {
    try { await navigator.share({ files: [arquivo] }); return; }
    catch (e) { if (e.name === "AbortError") return; }
  }
  const a = document.createElement("a");
  a.href = URL.createObjectURL(arquivo);
  a.download = arquivo.name;
  document.body.appendChild(a);
  a.click();
  a.remove();
  setTimeout(() => URL.revokeObjectURL(a.href), 60000);
  toast(ok);
}
const enviarPDF = (doc, nome) => enviarArquivo(new File([doc.output("blob")], nome, { type: "application/pdf" }), "PDF baixado");

function abrirWhatsApp(clienteId, texto) {
  const c = cliente(clienteId);
  if (soDigitos(c?.telefone).length < 10) return toast("Cadastre o WhatsApp do cliente com DDD");
  window.open(`https://wa.me/${waNumero(c.telefone)}?text=${encodeURIComponent(texto)}`, "_blank");
}
const saudacao = (id) => {
  const primeiro = (cliente(id)?.nome || "").split(" ")[0];
  return `Olá${primeiro ? ", " + primeiro : ""}! Aqui é da *${db.config.nome}*.`;
};

function textoOS(o, nota = "") {
  const t = totaisOS(o), g = num(o.garantia);
  const etapa = ETAPAS.indexOf(o.status === "peca" ? "aprovado" : o.status) + 1;
  const frase = {
    analise: "Recebemos seu aparelho e ele está em análise. Em breve enviamos o orçamento.",
    orcamento: "Podemos fazer o serviço? Responda *APROVO* para autorizar.",
    aprovado: "Orçamento aprovado. Seu aparelho já entrou na fila do reparo.",
    peca: "Estamos aguardando a peça chegar para continuar o reparo.",
    andamento: "Seu aparelho está em reparo.",
    teste: "O reparo foi feito e estamos testando seu aparelho.",
    pronto: "Seu aparelho está pronto para retirada.",
    entregue: `Aparelho entregue em ${dataBR(o.entregueEm)}.${g ? ` Garantia até ${dataBR(garantiaAte(o.entregueEm, g))}.` : ""} Obrigado pela preferência!`,
    cancelado: "A ordem de serviço foi cancelada."
  }[o.status];
  const l = [saudacao(o.clienteId), "", `*OS Nº ${pad(o.num)}* - ${apNome(aparelho(o.aparelhoId))}`, `Situação: *${o.status === "peca" ? "Aguardando peça" : STATUS[o.status]}*${etapa ? ` (etapa ${etapa} de ${ETAPAS.length})` : ""}`];
  if (["orcamento", "pronto", "entregue"].includes(o.status)) {
    l.push("", ...o.servicos.map((s) => `- ${s.desc || "Serviço"}: ${brl(s.valor)}`), ...o.pecas.map((x) => `- ${x.qtd !== 1 ? String(x.qtd).replace(".", ",") + "x " : ""}${x.desc || "Peça"}: ${brl(x.qtd * x.valor)}`));
    if (t.desc) l.push(`Desconto: ${brl(t.desc)}`);
    l.push(`*Total: ${brl(t.total)}*`);
    if (t.pago) l.push(`Recebido: ${brl(t.pago)}`, t.saldo > 0 ? `Falta pagar: ${brl(t.saldo)}` : "Pagamento quitado");
  }
  l.push("", frase);
  if (o.previsao && ["aprovado", "peca", "andamento", "teste"].includes(o.status)) l.push(`Previsão: ${dataBR(o.previsao)}`);
  if (nota) l.push("", nota);
  return l.join("\n");
}

function textoVenda(p) {
  const v = p.venda, t = totaisVenda(p);
  const l = [saudacao(v.clienteId), "", `Compra: *${ipNome(p)}*`, `IMEI: ${p.imei}`, `Total: ${brl(t.total)}`];
  l.push(t.saldo > 0 ? `Falta pagar: ${brl(t.saldo)}` : "Pagamento quitado");
  if (v.garantia) l.push(`Garantia até ${dataBR(garantiaAte(v.data, v.garantia))}`);
  l.push("", "Obrigado pela preferência!");
  return l.join("\n");
}

function relatorioMes(mes) {
  const doc = novoDoc();
  const t = totaisMes(mes);
  const W = doc.internal.pageSize.getWidth();
  let y = pdfCabecalho(doc, "RELATÓRIO DO MÊS", `${cap(nomeMes(mes))}   |   Uso interno`);
  const cards = [["Faturado", t.fat], ["Custo", t.custo], ["Lucro", t.lucro], ["Recebido", t.e], ["Saídas", t.s], ["Saldo do caixa", t.saldo]];
  const cw = (W - 36) / 3;
  cards.forEach(([k, v], i) => {
    const x = 12 + (i % 3) * (cw + 6), cy = y + Math.floor(i / 3) * 22;
    doc.setFillColor(241, 244, 251);
    doc.roundedRect(x, cy - 5, cw, 18, 2, 2, "F");
    doc.setFont("helvetica", "bold");
    doc.setFontSize(8.5);
    doc.setTextColor(...PDF_CINZA);
    doc.text(k.toUpperCase(), x + 4, cy);
    doc.setFontSize(14);
    doc.setTextColor(...PDF_AZUL);
    doc.text(brl(v), x + 4, cy + 8);
  });
  y += 46;
  const col = [{ t: "Descrição", w: 0.46 }, { t: "Data", w: 0.14 }, { t: "Valor", w: 0.2, align: "right" }, { t: "Lucro", w: 0.2, align: "right" }];
  const feitos = [
    ...t.ordens.map((o) => [`OS #${pad(o.num)} - ${cliente(o.clienteId)?.nome || "-"} - ${apNome(aparelho(o.aparelhoId))}`, o.entregueEm, totaisOS(o)]),
    ...t.vendas.map((p) => [`Venda - ${ipNome(p)}`, p.venda.data, totaisVenda(p)])
  ].sort((a, b) => a[1].localeCompare(b[1]));
  y = pdfSecao(doc, y, "Entregas e vendas");
  y = feitos.length ? pdfTabela(doc, y, col, feitos.map(([d, dt, x]) => [d, dataBR(dt), brl(x.total), brl(x.lucro)])) + 4 : pdfTexto(doc, y, "Nenhuma entrega ou venda no período.") + 4;
  y = pdfSecao(doc, y, "Movimento do caixa");
  const lanc = t.l.slice().sort((a, b) => a.data.localeCompare(b.data));
  if (lanc.length) pdfTabela(doc, y, [{ t: "Descrição", w: 0.44 }, { t: "Data", w: 0.14 }, { t: "Categoria", w: 0.22 }, { t: "Valor", w: 0.2, align: "right" }], lanc.map((l) => [l.desc, dataBR(l.data), l.cat || "-", (l.tipo === "entrada" ? "+ " : "- ") + brl(l.valor)]));
  else pdfTexto(doc, y, "Nenhum lançamento no período.");
  pdfRodape(doc);
  enviarPDF(doc, `Relatorio-${mes}.pdf`);
}
