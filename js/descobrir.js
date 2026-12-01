/* ==========================================================================
   descobrir.js — sequência guiada no espírito do Ensino Exploratório:
   a pessoa testa na rampa, responde, recebe um retorno que faz pensar e só
   no fim recebe os nomes seno, cosseno e tangente. Errar não tira pontos:
   o retorno sugere um novo teste.
   ========================================================================== */
(function (LR) {
  "use strict";
  const $ = LR.$, fmt = LR.fmt;

  const PASSOS = [
    {
      prepara: (r) => { r.definir(30, 200); r.fantasma(r.medidas()); },
      acao: "A rampa está em 30°. O contorno tracejado guarda o tamanho inicial. Agora arraste o controle “Comprimento no chão” para os dois lados e acompanhe h ÷ c.",
      pergunta: "Quando a rampa cresce e o ângulo fica o mesmo, o que acontece com h ÷ c?",
      opcoes: [
        { t: "Aumenta, porque a altura aumenta.", r: "A altura aumenta mesmo. Mas olhe o chão: ele também aumenta. Compare h ÷ c com o chão em 100 cm e em 600 cm." },
        { t: "Diminui, porque o chão aumenta.", r: "O chão aumenta, sim. E a altura? Teste dois tamanhos bem diferentes e compare o número." },
        { t: "Não muda.", certo: true, r: "Isso. Altura e chão crescem juntos, na mesma proporção, e a divisão dá sempre o mesmo número." },
      ],
    },
    {
      acao: "Continue mudando só o tamanho. Agora olhe para h ÷ r e c ÷ r.",
      pergunta: "E as outras duas razões, h ÷ r e c ÷ r?",
      opcoes: [
        { t: "Também não mudam.", certo: true, r: "Exato. As três razões ficam iguais quando só o tamanho muda." },
        { t: "Mudam, porque a rampa r fica maior.", r: "r fica maior, mas h e c também. Compare os números em dois tamanhos." },
        { t: "Só c ÷ r muda.", r: "Teste de novo com tamanhos bem diferentes e acompanhe c ÷ r." },
      ],
    },
    {
      acao: "Pense nos dois triângulos: o tracejado e o novo.",
      pergunta: "Por que as razões não mudam quando só o tamanho muda?",
      opcoes: [
        { t: "Porque as duas rampas são triângulos semelhantes: mesmos ângulos, lados proporcionais.", certo: true, r: "Isso mesmo. Dois triângulos retângulos com um ângulo agudo igual têm os três ângulos iguais (critério AA). Então são semelhantes, e a razão entre dois lados não depende do tamanho." },
        { t: "Porque a altura continua a mesma.", r: "Olhe as medidas: a altura muda quando o tamanho muda. O que continua o mesmo?" },
        { t: "É coincidência dos números.", r: "Teste outros ângulos e outros tamanhos. Se fosse coincidência, aconteceria sempre?" },
      ],
    },
    {
      prepara: (r) => { r.fantasma(null); },
      acao: "Agora faça o contrário: deixe o tamanho e mude o ângulo, de 5° a 60°.",
      pergunta: "Quando o ângulo aumenta, o que acontece com h ÷ r?",
      opcoes: [
        { t: "Aumenta.", certo: true, r: "Sim. Com o ângulo maior, a altura ocupa uma parte maior da rampa. E repare: c ÷ r diminui." },
        { t: "Diminui.", r: "Teste 10° e depois 50°. Qual h ÷ r é maior?" },
        { t: "Não muda.", r: "Desta vez o ângulo mudou. Compare 10° e 50°." },
      ],
    },
    {
      acao: "Use o controle de ângulo para testar.",
      pergunta: "Em qual ângulo a altura é exatamente a metade da rampa (h ÷ r = 0,5)?",
      opcoes: [
        { t: "30°", certo: true, r: "Isso. Em qualquer rampa de 30°, a altura é metade da rampa. É um número que pertence ao ângulo." },
        { t: "45°", r: "Em 45°, altura e chão ficam iguais. Procure h ÷ r = 0,5." },
        { t: "60°", r: "Em 60°, h ÷ r passa de 0,8. Tente um ângulo menor." },
      ],
    },
  ];

  let passo = 0, rampa = null;

  function razoesMini() {
    const m = rampa.medidas();
    $("odAng").textContent = fmt(m.a, 0) + "°"; $("odTam").textContent = fmt(m.c, 0) + " cm";
    $("dAng").value = m.a; $("dTam").value = m.c;
    const linha = (s, d, v) => `<div class="razao"><div class="nome"><b>${s}</b><small>${d}</small></div><div class="valor">${fmt(v, 3)}</div></div>`;
    $("dRazoes").innerHTML = linha("h ÷ c", "altura ÷ chão", m.tg) + linha("h ÷ r", "altura ÷ rampa", m.sen) + linha("c ÷ r", "chão ÷ rampa", m.cos);
  }

  function trilho() {
    $("trilhoDesc").innerHTML = PASSOS.concat([{}]).map((_, i) => `<span class="${i < passo ? "feito" : i === passo ? "atual" : ""}"></span>`).join("");
  }

  function mostraPasso() {
    trilho();
    if (passo >= PASSOS.length) return revelacao();
    const p = PASSOS[passo];
    if (p.prepara) p.prepara(rampa);
    razoesMini();
    $("passoDesc").innerHTML = `
      <p class="nota">Passo ${passo + 1} de ${PASSOS.length}</p>
      <p>${p.acao}</p>
      <p class="pergunta" id="pergDesc">${p.pergunta}</p>
      <div class="opcoes" role="group" aria-labelledby="pergDesc">${p.opcoes.map((o, i) => `<button class="opcao" data-i="${i}" aria-pressed="false">${o.t}</button>`).join("")}</div>
      <div id="retDesc"></div>`;
    $("passoDesc").querySelectorAll(".opcao").forEach((b) => b.addEventListener("click", () => {
      $("passoDesc").querySelectorAll(".opcao").forEach((x) => x.setAttribute("aria-pressed", "false"));
      b.setAttribute("aria-pressed", "true");
      const o = p.opcoes[+b.dataset.i];
      $("retDesc").innerHTML = `<div class="retorno ${o.certo ? "bom" : "pensa"}">${o.r}</div>` +
        (o.certo ? `<button class="btn tinta" id="btProx">${passo + 1 < PASSOS.length ? "Próximo passo" : "Ver o que você descobriu"}</button>` : "");
      LR.som(o.certo ? "acerto" : "erro");
      if (o.certo) { const bp = $("btProx"); bp.addEventListener("click", () => { passo++; mostraPasso(); }); bp.focus(); }
    }));
  }

  function revelacao() {
    LR.guarda.gravar("descobriu", true);
    $("passoDesc").innerHTML = `
      <h3>Você descobriu: as razões pertencem ao ângulo</h3>
      <p>Cada ângulo agudo tem três razões que não dependem do tamanho do triângulo. Por serem tão úteis, elas ganharam nomes:</p>
      <div class="revelacao">
        <div><b>tangente</b><span>h ÷ c<br>cateto oposto ÷ cateto adjacente</span></div>
        <div><b>seno</b><span>h ÷ r<br>cateto oposto ÷ hipotenusa</span></div>
        <div><b>cosseno</b><span>c ÷ r<br>cateto adjacente ÷ hipotenusa</span></div>
      </div>
      <p>A tangente é a inclinação da rampa: a norma de 8,33% é tg θ × 100. E a calculadora já sabe essas razões: são as teclas <b>tan</b>, <b>sin</b> e <b>cos</b> (no modo DEG).</p>
      <p class="nota">Curiosidade: a palavra “seno” vem do latim <i>sinus</i>, “dobra”, por causa de uma leitura trocada de uma palavra sânscrita. A história completa está na aba História.</p>
      <div class="fila"><a class="btn tinta" href="#laboratorio">Ver os nomes no laboratório</a><a class="btn obra" href="#jogos">Ir para os jogos</a><button class="btn" id="btRefazer">Refazer do início</button></div>`;
    LR.emite("nomesLiberados"); LR.emite("progresso");
    LR.som("conquista"); LR.confete();
    $("btRefazer").addEventListener("click", () => { passo = 0; mostraPasso(); });
  }

  LR.iniciaDescobrir = function () {
    rampa = new LR.Rampa($("svgDesc"), { angulo: 30, chao: 200, mostrarNorma: false, anguloMin: 5, chaoMin: 80, chaoMax: 700, aoMudar: razoesMini });
    $("dAng").addEventListener("input", () => rampa.definir(+$("dAng").value, rampa.c));
    $("dTam").addEventListener("input", () => rampa.definir(rampa.a, +$("dTam").value));
    mostraPasso();
  };
})(window.LR);
