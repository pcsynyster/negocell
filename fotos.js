const Fotos = (() => {
  let conexao;
  const abrirDB = () => conexao ||= new Promise((ok, erro) => {
    const r = indexedDB.open("negocell_fotos", 1);
    r.onupgradeneeded = () => r.result.createObjectStore("fotos");
    r.onsuccess = () => ok(r.result);
    r.onerror = () => { conexao = null; erro(r.error); };
  });
  const executar = async (modo, fn) => {
    const banco = await abrirDB();
    return new Promise((ok, erro) => {
      const t = banco.transaction("fotos", modo);
      const r = fn(t.objectStore("fotos"));
      t.oncomplete = () => ok(r.result);
      t.onerror = t.onabort = () => erro(t.error);
    });
  };
  const ler = (id) => executar("readonly", (s) => s.get(id));
  const gravar = (id, dados) => executar("readwrite", (s) => s.put(dados, id));
  const chaves = () => executar("readonly", (s) => s.getAllKeys());

  const reduzir = (arquivo) => new Promise((ok, erro) => {
    const url = URL.createObjectURL(arquivo);
    const img = new Image();
    img.onload = () => {
      const k = Math.min(1, 1200 / Math.max(img.width, img.height));
      const c = document.createElement("canvas");
      c.width = Math.round(img.width * k);
      c.height = Math.round(img.height * k);
      c.getContext("2d").drawImage(img, 0, 0, c.width, c.height);
      URL.revokeObjectURL(url);
      ok(c.toDataURL("image/jpeg", 0.75));
    };
    img.onerror = () => { URL.revokeObjectURL(url); erro(new Error("imagem")); };
    img.src = url;
  });

  const adicionar = async (arquivo) => {
    const id = Date.now().toString(36) + Math.random().toString(36).slice(2, 8);
    await gravar(id, await reduzir(arquivo));
    return id;
  };
  const limpar = async (usadas) => {
    const manter = new Set(usadas);
    const sobras = (await chaves()).filter((k) => !manter.has(k));
    if (sobras.length) await executar("readwrite", (s) => { let r; sobras.forEach((k) => { r = s.delete(k); }); return r; });
  };
  return { ler, gravar, adicionar, limpar };
})();
