/* ==========================================================================
   acessibilidade.js — menu de acessibilidade (Desenho Universal).
   Tamanho da letra, alto contraste, inverter cores, espaçamento, fonte
   simples, pausar animações, sons e leitura em voz alta. As escolhas ficam
   guardadas só neste aparelho.
   ========================================================================== */
(function (LR) {
  "use strict";
  const html = document.documentElement;
  const PREFS = ["contraste", "invertido", "espacado", "fonte-simples", "sem-movimento", "sons"];

  function aplica() {
    const nivel = LR.guarda.ler("pref_letra", 0);
    html.classList.remove("letra--1", "letra-1", "letra-2", "letra-3");
    if (nivel !== 0) html.classList.add("letra-" + nivel);
    PREFS.forEach((p) => {
      const ligado = !!LR.guarda.ler("pref_" + p, false);
      if (p !== "sons") html.classList.toggle(p, ligado);
      const caixa = document.querySelector(`[data-pref="${p}"]`);
      if (caixa) caixa.checked = ligado;
    });
  }

  function leTela() {
    if (!("speechSynthesis" in window)) { LR.aviso("Este navegador não tem leitura em voz alta."); return; }
    const selecao = String(window.getSelection ? window.getSelection() : "").trim();
    const vista = document.querySelector(".vista.ativa");
    const texto = selecao || (vista ? vista.innerText : document.body.innerText);
    speechSynthesis.cancel();
    const fala = new SpeechSynthesisUtterance(texto.slice(0, 4000));
    fala.lang = "pt-BR"; fala.rate = 1;
    const voz = speechSynthesis.getVoices().find((v) => v.lang && v.lang.toLowerCase().startsWith("pt"));
    if (voz) fala.voice = voz;
    speechSynthesis.speak(fala);
  }

  LR.iniciaAcessibilidade = function () {
    aplica();
    const dlg = LR.$("dlgAcess");
    LR.$("abrirAcess").addEventListener("click", () => dlg.showModal());
    LR.$("aMais").addEventListener("click", () => { LR.guarda.gravar("pref_letra", Math.min(3, LR.guarda.ler("pref_letra", 0) + 1)); aplica(); });
    LR.$("aMenos").addEventListener("click", () => { LR.guarda.gravar("pref_letra", Math.max(-1, LR.guarda.ler("pref_letra", 0) - 1)); aplica(); });
    PREFS.forEach((p) => {
      const caixa = document.querySelector(`[data-pref="${p}"]`);
      if (caixa) caixa.addEventListener("change", () => { LR.guarda.gravar("pref_" + p, caixa.checked); aplica(); if (p === "sons" && caixa.checked) LR.som("acerto"); });
    });
    LR.$("btLer").addEventListener("click", () => { dlg.close(); leTela(); });
    LR.$("btParar").addEventListener("click", () => { if ("speechSynthesis" in window) speechSynthesis.cancel(); });
    LR.$("btRestaurar").addEventListener("click", () => { LR.guarda.gravar("pref_letra", 0); PREFS.forEach((p) => LR.guarda.gravar("pref_" + p, false)); aplica(); LR.aviso("Configurações originais restauradas"); });
    // botões "Fechar" de todos os diálogos
    document.querySelectorAll("[data-fechar]").forEach((b) => b.addEventListener("click", () => b.closest("dialog").close()));
  };
})(window.LR);
