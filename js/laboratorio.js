/* ==========================================================================
   laboratorio.js — a rampa da página inicial e o laboratório completo.
   ========================================================================== */
(function (LR) {
  "use strict";
  const $ = LR.$, fmt = LR.fmt;

  /* ---------- Página inicial: a rampa que responde ao arrasto ---------- */
  LR.iniciaHeroi = function () {
    const atualiza = (m) => {
      $("h-ang").textContent = fmt(m.a, 2) + "°";
      $("h-pct").textContent = fmt(m.pct, 2) + "%";
      const inv = 1 / m.tg; $("h-raz").textContent = "1 : " + (Math.abs(inv - Math.round(inv)) < 0.05 ? fmt(Math.round(inv), 0) : fmt(inv, 1));
      const selo = $("h-selo");
      const ok = m.atende && !m.patamar;
      selo.className = "selo-norma " + (ok ? "ok" : "nao");
      selo.textContent = !m.atende ? "Não atende à norma" : m.patamar ? "Inclinação ok, mas passa de 80 cm: precisa de patamar" : "Atende à norma";
    };
    LR.heroi = new LR.Rampa($("svgHeroi"), { angulo: LR.ANGULO_NORMA, chao: 432, aoMudar: atualiza });
    atualiza(LR.heroi.medidas());
  };

  /* ---------- Laboratório ---------- */
  const DESAFIOS = [
    { id: "norma", txt: "Encontre o maior ângulo que a norma permite.", ok: (m) => Math.abs(m.tg - 1 / 12) < 0.0002 },
    { id: "metade", txt: "Faça a altura ser a metade da rampa (h ÷ r = 0,5).", ok: (m) => Math.abs(m.sen - 0.5) < 0.0015 },
    { id: "igual", txt: "Faça a altura igual ao comprimento no chão.", ok: (m) => Math.abs(m.tg - 1) < 0.003 },
    { id: "biblio", txt: "Uma rampa de 36 cm de altura, no limite da norma.", ok: (m) => Math.abs(m.h - 36) < 0.6 && Math.abs(m.tg - 1 / 12) < 0.0008 },
    { id: "dois", txt: "Registre duas rampas com o mesmo ângulo e tamanhos diferentes.", ok: () => linhas.some((x, i) => linhas.some((y, j) => i !== j && Math.abs(x.a - y.a) < 0.05 && Math.abs(x.c - y.c) > 20)) },
    { id: "piramide", txt: "Reproduza a face da Grande Pirâmide (h ÷ c = 7 ÷ 5,5).", ok: (m) => Math.abs(m.tg - 7 / 5.5) < 0.004 },
    { id: "subiu", txt: "Suba com a cadeira de rodas uma rampa que atende à norma.", ok: () => false },
    { id: "sentiu", txt: "Tente subir uma rampa íngreme demais e veja o que acontece.", ok: () => false },
  ];
  let linhas = [];
  const feitos = new Set(LR.guarda.ler("lab_feitos", []));

  function conclui(id) {
    if (feitos.has(id)) return;
    feitos.add(id); LR.guarda.gravar("lab_feitos", [...feitos]);
    desenhaDesafios();
    const d = DESAFIOS.find((x) => x.id === id);
    LR.aviso("Desafio concluído: " + d.txt); LR.som("conquista");
    if (feitos.size === DESAFIOS.length) LR.confete();
    LR.emite("progresso");
  }
  function desenhaDesafios() {
    $("desafiosLab").innerHTML = DESAFIOS.map((d, i) => {
      const f = feitos.has(d.id);
      return `<div class="conquista ${f ? "feita" : ""}"><span class="icone" aria-hidden="true">${f ? "✓" : i + 1}</span><span>${d.txt}<span class="sr">${f ? " — concluído" : " — em aberto"}</span></span></div>`;
    }).join("");
  }

  function linhaRazao(sigla, nome, nomeLados, txtLados, valor, mostrar, mostrarNomes) {
    return `<div class="razao"><div class="nome"><b>${mostrarNomes ? nome + " = " + sigla : sigla}</b><small>${mostrarNomes ? nomeLados : txtLados}</small></div>
      <div class="valor ${mostrar ? "" : "oculto"}">${mostrar ? fmt(valor, 4) : "calcule"}</div></div>`;
  }

  function atualiza() {
    const r = LR.lab, m = r.medidas();
    const mostrar = $("swValores").checked, nomes = $("swNomes").checked;
    $("cAng").value = m.a; $("cTam").value = m.c;
    $("oAng").textContent = fmt(m.a, 2) + "°"; $("oTam").textContent = fmt(m.c, 0) + " cm";
    $("mH").textContent = fmt(m.h, 1); $("mC").textContent = fmt(m.c, 0); $("mR").textContent = fmt(m.r, 1);
    $("razoes").innerHTML =
      linhaRazao("h ÷ c", "tangente", "cateto oposto ÷ cateto adjacente", "altura ÷ chão", m.tg, mostrar, nomes) +
      linhaRazao("h ÷ r", "seno", "cateto oposto ÷ hipotenusa", "altura ÷ rampa", m.sen, mostrar, nomes) +
      linhaRazao("c ÷ r", "cosseno", "cateto adjacente ÷ hipotenusa", "chão ÷ rampa", m.cos, mostrar, nomes);
    ["th1", "th2", "th3"].forEach((id, i) => ($(id).textContent = nomes ? ["tg", "sen", "cos"][i] : ["h ÷ c", "h ÷ r", "c ÷ r"][i]));
    const est = $("estadoNorma");
    est.className = "estado-norma " + (m.atende ? "ok" : "nao");
    est.textContent = (m.atende ? "Atende à norma: " : "Não atende à norma: ") + `inclinação de ${fmt(m.pct, 2)}% (limite adotado: 8,33%).` +
      (m.atende && m.patamar ? ` Atenção: a altura passa de 80 cm. Com 8,33%, a NBR 9050 permite no máximo 80 cm por segmento; acima disso, é preciso um patamar no meio ou uma inclinação menor.` : "");
    const kgf = 100 * m.sen;
    $("esfTxt").textContent = `≈ ${fmt(kgf, 1)} kgf (≈ ${fmt(kgf * 9.81, 0)} N)`;
    $("esfBarra").style.width = Math.min(100, (kgf / 50) * 100) + "%";
    document.querySelectorAll("[data-preset]").forEach((b) => {
      const [a] = b.dataset.preset.split(",").map(Number);
      b.setAttribute("aria-pressed", Math.abs(a - m.a) < 0.02 ? "true" : "false");
    });
    DESAFIOS.forEach((d) => { if (d.ok(m)) conclui(d.id); });
    desenhaTabela();
  }

  function desenhaTabela() {
    const mostrar = $("swValores").checked;
    $("tabLab").innerHTML = linhas.length
      ? linhas.map((m) => `<tr><td>${fmt(m.a, 2)}°</td><td>${fmt(m.c, 0)}</td><td>${fmt(m.h, 1)}</td><td>${fmt(m.r, 1)}</td><td>${mostrar ? fmt(m.tg, 4) : "?"}</td><td>${mostrar ? fmt(m.sen, 4) : "?"}</td><td>${mostrar ? fmt(m.cos, 4) : "?"}</td></tr>`).join("")
      : `<tr><td colspan="7" style="text-align:center;color:var(--grafite)">Registre rampas para comparar. Dica: guarde um contorno, mude só o tamanho e registre de novo.</td></tr>`;
  }

  LR.iniciaLaboratorio = function () {
    LR.lab = new LR.Rampa($("svgLab"), {
      angulo: 12, chao: 300,
      travarAngulo: () => $("travaAng").checked,
      aoMudar: () => { LR.lab.escondeCadeira(); atualiza(); },
    });
    $("cAng").addEventListener("input", () => LR.lab.definir(+$("cAng").value, LR.lab.c));
    $("cTam").addEventListener("input", () => LR.lab.definir(LR.lab.a, +$("cTam").value));
    document.querySelectorAll("[data-da]").forEach((b) => b.addEventListener("click", () => LR.lab.definir(+(LR.lab.a + +b.dataset.da).toFixed(2), LR.lab.c)));
    document.querySelectorAll("[data-preset]").forEach((b) => b.addEventListener("click", () => { const [a, c] = b.dataset.preset.split(",").map(Number); LR.lab.definir(a, c); }));
    ["swValores", "swNomes", "swNorma"].forEach((id) => $(id).addEventListener("change", () => {
      LR.lab.configurar({ nomes: $("swNomes").checked, mostrarNorma: $("swNorma").checked }); atualiza();
    }));
    $("btFantasma").addEventListener("click", () => { LR.lab.fantasma(LR.lab.medidas()); LR.aviso("Contorno guardado. Agora mude só o tamanho."); });
    $("btSubir").addEventListener("click", async () => {
      const b = $("btSubir"); b.disabled = true;
      const chegou = await LR.lab.subir();
      b.disabled = false;
      if (chegou) { LR.aviso("Subiu com autonomia!"); LR.som("acerto"); conclui("subiu"); }
      else { LR.aviso("Íngreme demais: sem ajuda, a cadeira não sobe."); LR.som("erro"); conclui("sentiu"); }
    });
    $("btReg").addEventListener("click", () => { linhas.push(LR.lab.medidas()); atualiza(); });
    $("btLimpar").addEventListener("click", () => { linhas = []; desenhaTabela(); });
    $("btCopiar").addEventListener("click", async () => {
      const t = ["ângulo\tc\th\tr\th÷c\th÷r\tc÷r"].concat(linhas.map((m) => [fmt(m.a, 2), fmt(m.c, 0), fmt(m.h, 1), fmt(m.r, 1), fmt(m.tg, 4), fmt(m.sen, 4), fmt(m.cos, 4)].join("\t"))).join("\n");
      try { await navigator.clipboard.writeText(t); LR.aviso("Tabela copiada. Cole numa planilha."); } catch (e) { LR.aviso("Não deu para copiar aqui. Selecione a tabela e copie."); }
    });
    // quando a pessoa termina a etapa "Descobrir", os nomes ficam disponíveis
    LR.ao("nomesLiberados", () => { $("swNomes").checked = true; LR.lab.configurar({ nomes: true }); atualiza(); });
    desenhaDesafios(); atualiza();
  };
  LR.desafiosLab = () => ({ feitos: feitos.size, total: DESAFIOS.length });
})(window.LR);
