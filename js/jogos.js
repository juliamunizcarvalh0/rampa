/* ==========================================================================
   jogos.js — três jogos, insígnias e certificado.
   Princípios: sem ranking que exponha, sem pressão de tempo obrigatória
   (o cronômetro só existe no "modo relâmpago"), erro vira dica, nada é
   enviado para a internet.
   ========================================================================== */
(function (LR) {
  "use strict";
  const $ = LR.$, fmt = LR.fmt;
  const melhores = LR.guarda.ler("melhores", { olho: null, legal: null, missoes: null, escriba: false });
  let cronometro = null;

  /* ---------- insígnias ---------- */
  const INSIGNIAS = [
    { id: "descobridor", nome: "Descobridor(a)", simbolo: "?", ok: () => LR.guarda.ler("descobriu", false), como: "Termine a sequência Descobrir." },
    { id: "laboratorio", nome: "Laboratorista", simbolo: "∠", ok: () => LR.desafiosLab().feitos >= 6, como: "Conclua 6 desafios do laboratório." },
    { id: "olho", nome: "Olho de Hiparco", simbolo: "◎", ok: () => (melhores.olho || 0) >= 350, como: "Faça 350 pontos no Olho de engenheiro." },
    { id: "legal", nome: "Fluente em inclinação", simbolo: "%", ok: () => (melhores.legal || 0) >= 80, como: "Acerte 8 cartas no Rampa legal?." },
    { id: "missoes", nome: "Engenheiro(a) da acessibilidade", simbolo: "★", ok: () => (melhores.missoes || 0) >= 14, como: "Faça 14 estrelas nas Missões." },
    { id: "escriba", nome: "Escriba do seked", simbolo: "△", ok: () => melhores.escriba, como: "Resolva a missão da Grande Pirâmide." },
  ];
  function medalha(i, ganhou) {
    return `<svg viewBox="0 0 72 72" aria-hidden="true"><path d="M24 4 L36 20 L48 4" fill="none" stroke="#1D5FC4" stroke-width="6"/><circle cx="36" cy="42" r="26" fill="${ganhou ? "#FFC53D" : "#EAF0F4"}" stroke="#15233B" stroke-width="3"/><circle cx="36" cy="42" r="19" fill="none" stroke="#15233B" stroke-width="1.5" stroke-dasharray="3 3"/><text x="36" y="50" text-anchor="middle" font-size="22" font-weight="700" fill="#15233B" font-family="Barlow Condensed, Arial">${i.simbolo}</text></svg>`;
  }
  function desenhaInsignias() {
    $("insignias").innerHTML = INSIGNIAS.map((i) => {
      const g = i.ok();
      return `<div class="insignia ${g ? "" : "apagada"}">${medalha(i, g)}<b>${i.nome}</b><br>${g ? "conquistada" : i.como}</div>`;
    }).join("");
  }
  LR.ao("progresso", desenhaInsignias);

  /* ---------- controle das telas ---------- */
  function abre(titulo) { clearInterval(cronometro); $("menuJogos").hidden = true; $("areaCert").hidden = true; $("areaJogo").hidden = false; $("tituloJogo").textContent = titulo; $("areaJogo").scrollIntoView({ block: "start" }); }
  function fecha() { clearInterval(cronometro); $("areaJogo").hidden = true; $("areaCert").hidden = true; $("menuJogos").hidden = false; desenhaInsignias(); }
  function placar(itens) { $("placarJogo").innerHTML = itens.map(([k, v]) => `<span>${k}: ${v}</span>`).join(""); }
  const apelido = () => ($("apelido").value.trim() || "Pessoa engenheira");

  function fim(jogo, pontos, maximo, mensagem) {
    clearInterval(cronometro);
    const antes = INSIGNIAS.filter((i) => i.ok()).map((i) => i.id);
    melhores[jogo] = Math.max(melhores[jogo] || 0, pontos); LR.guarda.gravar("melhores", melhores);
    const novas = INSIGNIAS.filter((i) => i.ok() && !antes.includes(i.id));
    $("corpoJogo").innerHTML = `<div class="carta"><p class="tipo">Resultado</p><p class="valor">${pontos} de ${maximo}</p><p>${mensagem}</p>
      ${novas.length ? `<div class="insignias">${novas.map((i) => `<div class="insignia">${medalha(i, true)}<b>${i.nome}</b><br>nova insígnia</div>`).join("")}</div>` : ""}
      <div class="decisao"><button class="btn tinta" id="btDeNovo">Jogar de novo</button><button class="btn" id="btOutros">Outros jogos</button></div></div>`;
    $("btDeNovo").addEventListener("click", () => JOGOS[jogo]());
    $("btOutros").addEventListener("click", fecha);
    if (novas.length) { LR.confete(); LR.som("conquista"); }
    LR.emite("progresso");
  }

  /* ---------- 1. Olho de engenheiro ---------- */
  function olho() {
    abre("Olho de engenheiro");
    const faixas = LR.embaralha([[3, 9], [10, 19], [20, 32], [33, 45], [46, 60]]);
    let rodada = 0, pontos = 0;
    function proxima() {
      if (rodada >= 5) return fim("olho", pontos, 500, pontos >= 350 ? "Olho de astrônomo grego! Você enxerga ângulos de longe." : "Ângulos pequenos enganam todo mundo: a rampa da norma parece quase plana. Treine no laboratório e volte.");
      const a = LR.sorteia(...faixas[rodada]); rodada++;
      placar([["rampa", `${rodada} de 5`], ["pontos", pontos]]);
      $("corpoJogo").innerHTML = `<p>Quantos graus tem esta rampa? Arraste o seu palpite e confirme.</p>
        <div class="palco"><svg id="svgOlho"></svg></div>
        <div class="controle"><label for="palpite">Meu palpite</label><input id="palpite" type="range" min="1" max="60" step="1" value="30"><output id="oPalpite">30°</output></div>
        <div class="fila"><button class="btn tinta" id="btPalpite">Confirmar palpite</button></div><div id="retOlho" aria-live="polite"></div>`;
      const r = new LR.Rampa($("svgOlho"), { angulo: a, chao: LR.sorteia(250, 600), arrastavel: false, mostrarNorma: false, ocultarAngulo: true, ocultarCotas: true });
      $("palpite").addEventListener("input", () => ($("oPalpite").textContent = $("palpite").value + "°"));
      $("btPalpite").addEventListener("click", function confirma() {
        const g = +$("palpite").value, erro = Math.abs(g - a), pts = Math.max(0, Math.round(100 - 10 * erro));
        pontos += pts; placar([["rampa", `${rodada} de 5`], ["pontos", pontos]]);
        r.configurar({ ocultarAngulo: false, ocultarCotas: false });
        const m = r.medidas();
        const ref = a < 10 ? "Rampas abaixo de 10° parecem quase planas: a altura é menos de 1/5 do chão. A rampa da norma (4,76°) sobe só 1 para cada 12."
          : a < 27 ? "Entre 10° e 27°, a altura fica entre 1/5 e metade do chão (tangente de 0,18 a 0,5)."
          : a < 40 ? "Perto de 30°, a altura é a metade da rampa inclinada (sen 30° = 0,5)."
          : a <= 50 ? "Perto de 45°, a altura é igual ao chão (tg 45° = 1): o triângulo é metade de um quadrado."
          : "Acima de 45°, a altura é maior que o chão (tangente maior que 1).";
        $("retOlho").innerHTML = `<div class="retorno ${erro <= 3 ? "bom" : "pensa"}"><b>${fmt(a, 1)}°</b> de verdade · seu palpite: ${g}° · <b>+${pts} pontos</b>
          <p style="margin:.5em 0 0"><b>Como saber sem adivinhar:</b> agora as medidas apareceram no desenho. Altura ÷ chão = ${fmt(m.h, 1)} ÷ ${fmt(m.c, 1)} = <b>${fmt(m.tg, 3)}</b>, que é a tangente do ângulo. Na calculadora, em graus: tan⁻¹(${fmt(m.tg, 3)}) = <b>${fmt(a, 1)}°</b>.</p>
          <p style="margin:.4em 0 0">${ref}</p>
          <p class="nota" style="margin:.4em 0 0">sen = ${fmt(m.sen, 3)} · cos = ${fmt(m.cos, 3)} · inclinação de ${fmt(m.pct, 1)}%. Estimar treina o olho; calcular dá a certeza.</p></div>`;
        LR.som(erro <= 3 ? "acerto" : "erro");
        $("palpite").disabled = true;
        const b = $("btPalpite"); b.textContent = rodada < 5 ? "Próxima rampa" : "Ver resultado";
        b.removeEventListener("click", confirma); b.addEventListener("click", proxima); b.focus();
      });
    }
    proxima();
  }

  /* ---------- 2. Rampa legal? ---------- */
  const BARALHO = [
    ["em graus", "5°", Math.tan(LR.rad(5))], ["em graus", "4,5°", Math.tan(LR.rad(4.5))], ["em graus", "4°", Math.tan(LR.rad(4))], ["em graus", "6°", Math.tan(LR.rad(6))],
    ["em porcentagem", "8%", 0.08], ["em porcentagem", "9%", 0.09], ["em porcentagem", "8,33%", 1 / 12], ["em porcentagem", "10%", 0.1],
    ["como razão", "1 : 14", 1 / 14], ["como razão", "1 : 10", 1 / 10], ["como razão", "1 : 12", 1 / 12], ["como razão", "1 : 11", 1 / 11],
    ["pelas medidas", "h = 30 cm, c = 400 cm", 30 / 400], ["pelas medidas", "h = 40 cm, c = 450 cm", 40 / 450], ["pelas medidas", "h = 18 cm, c = 216 cm", 18 / 216], ["pelas medidas", "h = 50 cm, c = 500 cm", 0.1],
    ["pelo seno", "sen θ = 0,09", Math.tan(Math.asin(0.09))], ["pelo seno", "sen θ = 0,07", Math.tan(Math.asin(0.07))],
    ["pela tangente", "tg θ = 0,0875", 0.0875], ["pela tangente", "tg θ = 0,08", 0.08],
    ["como o seked egípcio", "15 cm no chão a cada 1 cm de altura", 1 / 15], ["como o seked egípcio", "10 cm no chão a cada 1 cm de altura", 1 / 10],
  ];
  function legal() {
    abre("Rampa legal?");
    const cartas = LR.embaralha(BARALHO).slice(0, 10), relampago = $("modoRelampago").checked, LIMITE = 12;
    let i = 0, pontos = 0, seguidas = 0, melhorSeq = 0;
    function proxima() {
      clearInterval(cronometro);
      if (i >= cartas.length) return fim("legal", pontos, 100, `Maior sequência de acertos: ${melhorSeq}. ${pontos >= 80 ? "Você traduz graus, porcentagem, razão e seno sem tropeçar." : "Dica de ouro: transforme tudo em tangente (h ÷ c) e compare com 0,0833."}`);
      const [tipo, texto, tg] = cartas[i]; i++;
      const atende = tg <= LR.NORMA + 1e-9;
      placar([["carta", `${i} de 10`], ["pontos", pontos], ["sequência", seguidas]]);
      $("corpoJogo").innerHTML = `${relampago ? '<div class="relogio" aria-hidden="true"><i id="barraTempo"></i></div>' : ""}
        <div class="carta vira"><p class="tipo">Uma rampa descrita ${tipo}</p><p class="valor">${texto}</p><p>Ela atende à norma (1 : 12)?</p>
        <div class="decisao"><button class="btn tinta" id="btSim">Atende</button><button class="btn obra" id="btNao">Não atende</button></div></div>
        <div id="retLegal" aria-live="polite"></div>`;
      let resta = LIMITE * 10;
      if (relampago) cronometro = setInterval(() => { resta--; const b = $("barraTempo"); if (b) b.style.width = (resta / (LIMITE * 10)) * 100 + "%"; if (resta <= 0) responde(null); }, 100);
      function responde(r) {
        clearInterval(cronometro);
        const certo = r === atende;
        if (certo) { pontos += 10; seguidas++; melhorSeq = Math.max(melhorSeq, seguidas); } else seguidas = 0;
        $("btSim").disabled = $("btNao").disabled = true;
        placar([["carta", `${i} de 10`], ["pontos", pontos], ["sequência", seguidas]]);
        $("retLegal").innerHTML = `<div class="retorno ${certo ? "bom" : "pensa"}">${r === null ? "O tempo acabou. " : certo ? "Isso! " : "Quase. "}Em tangente, essa rampa vale <b>${fmt(tg, 4)}</b> (${fmt(tg * 100, 2)}%, ou ${fmt(LR.graus(Math.atan(tg)), 2)}°). O limite é 0,0833, então ela <b>${atende ? "atende" : "não atende"}</b>.</div>
          <div class="fila" style="justify-content:center"><button class="btn tinta" id="btProxCarta">${i < cartas.length ? "Próxima carta" : "Ver resultado"}</button></div>`;
        LR.som(certo ? "acerto" : "erro");
        $("btProxCarta").addEventListener("click", proxima); $("btProxCarta").focus();
      }
      $("btSim").addEventListener("click", () => responde(true));
      $("btNao").addEventListener("click", () => responde(false));
    }
    proxima();
  }

  /* ---------- 3. Missões ---------- */
  function desenhaMissao(svg, a, h, espaco) {
    const W = 760, H = 300, x0 = 50, y0 = 230;
    const c = h / Math.tan(LR.rad(a));
    const s = Math.min((W - 130) / Math.max(c, espaco), (H - 70) / h, 4);
    const x1 = x0 + c * s, y1 = y0 - h * s, xl = x0 + espaco * s;
    const cabe = c <= espaco + 1e-6, atende = Math.tan(LR.rad(a)) <= LR.NORMA + 1e-9;
    svg.setAttribute("viewBox", `0 0 ${W} ${H}`);
    svg.innerHTML = `<line x1="14" y1="${y0}" x2="${W - 14}" y2="${y0}" class="r-chao"/>
      <rect x="${x0 - 46}" y="${y1}" width="46" height="${y0 - y1}" fill="#EAF0F4" stroke="#15233B" stroke-width="2"/>
      <text x="${x0 - 23}" y="${y1 - 8}" text-anchor="middle" class="r-nome">porta</text>
      <rect x="${x0}" y="${y0}" width="${espaco * s}" height="16" fill="${cabe ? "#E2F3EA" : "#FBE7E3"}" stroke="none"/>
      <polygon points="${x0},${y1} ${x1},${y0} ${x0},${y0}" class="r-corpo${atende ? "" : " fora"}" transform="translate(0,0)"/>
      <line x1="${xl}" y1="30" x2="${xl}" y2="${y0 + 22}" stroke="#A93224" stroke-width="3" stroke-dasharray="9 6"/>
      <text x="${xl - 6}" y="44" text-anchor="end" class="r-norma-txt" style="fill:#A93224">fim do espaço livre</text>
      <text x="${(x0 + x1) / 2}" y="${y0 + 44}" text-anchor="middle" class="r-cota-txt">chão da rampa: ${fmt(c / 100, 2)} m</text>`;
    return { c, cabe, atende };
  }
  const MISSOES = [
    { t: "O jardim", p: "O jardim fica 15 cm acima da calçada e há 2,50 m livres. Ajuste o ângulo para a rampa atender à norma e caber no espaço.", tipo: "ang", h: 15, espaco: 250, dica: "Dois limites: para caber, tg θ ≥ 15 ÷ 250 = 0,06; para a norma, tg θ ≤ 0,0833." },
    { t: "O auditório", p: "Desnível de 30 cm e 4,00 m livres. A janela de ângulos possíveis é estreita.", tipo: "ang", h: 30, espaco: 400, dica: "Para caber: tg θ ≥ 30 ÷ 400 = 0,075. Para a norma: tg θ ≤ 0,0833. Use o ajuste fino." },
    { t: "A biblioteca", p: "Desnível de 36 cm e 4,00 m livres. Construa uma rampa reta que atenda e caiba, ou mostre que é impossível.", tipo: "imp", h: 36, espaco: 400, dica: "Para caber em 4 m, tg θ = 36 ÷ 400 = 0,09. Isso é maior ou menor que 0,0833?" },
    { t: "A escada rolante", p: "Uma escada rolante de 30° vence 6 m de altura. Quanto mede a parte inclinada, em metros?", tipo: "num", resp: 12, tol: 0.3, unid: "m", dica: "sen 30° = altura ÷ parte inclinada = 0,5." },
    { t: "A pista de skate", p: "Uma rampa de skate de 20° tem 3 m de chão. Qual é a altura, em metros, com duas casas?", tipo: "num", resp: 3 * Math.tan(LR.rad(20)), tol: 0.05, unid: "m", dica: "tg 20° ≈ 0,364 = altura ÷ chão." },
    { t: "A Grande Pirâmide", p: "O seked de Quéops é 5½ palmos por côvado de 7 palmos: a face avança 5,5 na horizontal para cada 7 de altura. Qual é o ângulo da face, em graus?", tipo: "num", resp: LR.graus(Math.atan(7 / 5.5)), tol: 1, unid: "°", dica: "tg θ = 7 ÷ 5,5 ≈ 1,27. Use tan⁻¹ na calculadora (modo DEG) ou procure no laboratório.", escriba: true },
  ];
  function missoes() {
    abre("Missões");
    let i = 0, estrelas = 0;
    function proxima() {
      if (i >= MISSOES.length) return fim("missoes", estrelas, 18, estrelas >= 14 ? "Do seked egípcio à norma brasileira: você usa a trigonometria para decidir sobre o mundo real." : "Bom trabalho. Use as dicas e refaça as missões para completar as estrelas.");
      const m = MISSOES[i]; i++; let tentativas = 0;
      placar([["missão", `${i} de ${MISSOES.length}`], ["estrelas", estrelas]]);
      let html = `<h3>Missão ${i}: ${m.t}</h3><p>${m.p}</p>`;
      if (m.tipo !== "num") html += `<div class="palco"><svg id="svgMissao" role="img" aria-label="Porta, rampa e espaço livre"></svg></div>
        <div class="controle"><label for="mAng">Ângulo</label><input id="mAng" type="range" min="1" max="10" step="0.01" value="6"><output id="omAng"></output></div>
        <p id="mInfo" class="nota" aria-live="polite"></p>
        <div class="fila"><button class="btn tinta" id="btConstruir">Construir</button>${m.tipo === "imp" ? '<button class="btn obra" id="btImpossivel">É impossível em linha reta</button>' : ""}<button class="btn" id="btDica">Pedir dica</button></div>`;
      else html += `<div class="fila"><input type="text" id="mResp" inputmode="decimal" autocomplete="off" style="width:9em" aria-label="Sua resposta (vírgula ou ponto)" placeholder="ex.: 1,5"><span>${m.unid}</span><button class="btn tinta" id="btConstruir">Responder</button><button class="btn" id="btDica">Pedir dica</button></div>`;
      html += `<div id="retMissao" aria-live="polite"></div>`;
      $("corpoJogo").innerHTML = html;
      const ganha = (msg) => {
        const e = tentativas === 0 ? 3 : tentativas === 1 ? 2 : 1; estrelas += e;
        if (m.escriba) { melhores.escriba = true; LR.guarda.gravar("melhores", melhores); }
        placar([["missão", `${i} de ${MISSOES.length}`], ["estrelas", estrelas]]);
        $("retMissao").innerHTML = `<div class="retorno bom"><span class="estrelas" aria-label="${e} estrelas">${"★".repeat(e)}${"☆".repeat(3 - e)}</span> ${msg}</div><button class="btn tinta" id="btProxMissao">${i < MISSOES.length ? "Próxima missão" : "Ver resultado"}</button>`;
        document.querySelectorAll("#btConstruir,#btImpossivel,#btDica").forEach((b) => (b.disabled = true));
        LR.som("acerto"); $("btProxMissao").addEventListener("click", proxima); $("btProxMissao").focus();
      };
      const tenta = (msg) => { tentativas++; $("retMissao").innerHTML = `<div class="retorno pensa">${msg}${tentativas >= 2 ? " Que tal pedir a dica?" : ""}</div>`; LR.som("erro"); };
      $("btDica").addEventListener("click", () => { tentativas = Math.max(tentativas, 1); $("retMissao").innerHTML = `<div class="retorno">${m.dica}</div>`; });
      if (m.tipo !== "num") {
        const desenha = () => { const a = +$("mAng").value; const r = desenhaMissao($("svgMissao"), a, m.h, m.espaco); $("omAng").textContent = fmt(a, 2) + "°"; $("mInfo").textContent = `Inclinação de ${fmt(Math.tan(LR.rad(a)) * 100, 2)}% · a rampa ocupa ${fmt(r.c / 100, 2)} m de ${fmt(m.espaco / 100, 2)} m.`; return r; };
        $("mAng").addEventListener("input", desenha); desenha();
        $("btConstruir").addEventListener("click", () => {
          const r = desenha();
          if (m.tipo === "imp") return tenta(r.atende ? "Atende à norma, mas não cabe. Existe algum ângulo que resolva as duas coisas?" : "Não atende à norma. Existe algum ângulo que resolva as duas coisas?");
          if (r.atende && r.cabe) ganha(`Rampa construída: ${fmt(+$("mAng").value, 2)}°, ${fmt(r.c / 100, 2)} m de chão.`);
          else tenta(!r.atende ? "Essa rampa passa de 8,33%: íngreme demais para a norma." : "Essa rampa não cabe no espaço livre.");
        });
        if (m.tipo === "imp") $("btImpossivel").addEventListener("click", () => ganha("Exato. Em 4 m, a rampa teria 9% (≈ 5,14°). Para atender, ela precisa de 4,32 m de chão. Saída: dividir em dois trechos com patamar, em “L”, ou mudar a posição da rampa."));
      } else {
        $("btConstruir").addEventListener("click", () => {
          const v = LR.numero($("mResp").value);
          if (isNaN(v)) return tenta("Digite um número (pode usar vírgula).");
          if (Math.abs(v - m.resp) <= m.tol) ganha(`Correto: ${fmt(m.resp, 2)} ${m.unid}.`);
          else tenta(v > m.resp ? "Ainda não: o valor é menor." : "Ainda não: o valor é maior.");
        });
        $("mResp").addEventListener("keydown", (e) => { if (e.key === "Enter") $("btConstruir").click(); });
      }
    }
    proxima();
  }

  const JOGOS = { olho, legal, missoes };

  /* ---------- certificado ---------- */
  function certificado() {
    $("menuJogos").hidden = true; $("areaJogo").hidden = true; $("areaCert").hidden = false;
    const ganhas = INSIGNIAS.filter((i) => i.ok());
    $("areaCert").innerHTML = `<div class="certificado">
      <p class="nota">Laboratório de Rampas</p><h2>Certificado de engenharia da acessibilidade</h2>
      <p>Certificamos que</p><div class="nome">${LR.seguro(apelido())}</div>
      <p>explorou a trigonometria das rampas e sabe que o seno, o cosseno e a tangente pertencem ao ângulo — e que meio grau pode separar uma rampa que acolhe de uma que exclui.</p>
      <div class="insignias">${INSIGNIAS.map((i) => `<div class="insignia ${i.ok() ? "" : "apagada"}">${medalha(i, i.ok())}<b>${i.nome}</b></div>`).join("")}</div>
      <p class="nota">${ganhas.length} de ${INSIGNIAS.length} insígnias · do seked egípcio (c. 1650 a.C.) à NBR 9050 (2020)</p></div>
      <div class="fila" style="justify-content:center"><button class="btn" id="btVoltaCert">Voltar aos jogos</button></div>`;
    $("btVoltaCert").addEventListener("click", fecha);
    if (ganhas.length === INSIGNIAS.length) LR.confete();
  }

  LR.iniciaJogos = function () {
    $("apelido").value = LR.guarda.ler("apelido", "");
    $("apelido").addEventListener("input", () => LR.guarda.gravar("apelido", $("apelido").value.trim()));
    $("modoRelampago").checked = LR.guarda.ler("relampago", false);
    $("modoRelampago").addEventListener("change", () => LR.guarda.gravar("relampago", $("modoRelampago").checked));
    document.querySelectorAll("[data-jogo]").forEach((b) => b.addEventListener("click", () => JOGOS[b.dataset.jogo]()));
    $("btSairJogo").addEventListener("click", fecha);
    $("btCert").addEventListener("click", certificado);
    desenhaInsignias();
  };
  LR.zeraJogos = () => { Object.assign(melhores, { olho: null, legal: null, missoes: null, escriba: false }); };
})(window.LR);
