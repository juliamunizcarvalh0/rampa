/* ==========================================================================
   app.js — liga tudo: navegação por abas (pelo #endereço), diálogos e
   inicialização dos módulos.
   ========================================================================== */
(function (LR) {
  "use strict";
  const $ = LR.$;
  const VISTAS = ["inicio", "laboratorio", "descobrir", "jogos"];
  const TITULOS = { inicio: "Início", laboratorio: "Laboratório", descobrir: "Descobrir", jogos: "Jogos" };

  function mostra(nome, focar) {
    if (!VISTAS.includes(nome)) nome = "inicio";
    VISTAS.forEach((v) => $("v-" + v).classList.toggle("ativa", v === nome));
    document.querySelectorAll(".menu a").forEach((a) => a.setAttribute("aria-current", a.getAttribute("href") === "#" + nome ? "page" : "false"));
    document.title = `${TITULOS[nome]} · Laboratório de Rampas`;
    if (focar) { window.scrollTo(0, 0); const h = $("v-" + nome).querySelector("h1,h2"); if (h) { h.setAttribute("tabindex", "-1"); h.focus({ preventScroll: true }); } }
    if ("speechSynthesis" in window) speechSynthesis.cancel();
  }

  document.addEventListener("DOMContentLoaded", () => {
    LR.iniciaAcessibilidade();
    LR.iniciaHeroi();
    LR.iniciaLaboratorio();
    LR.iniciaDescobrir();
    LR.iniciaJogos();

    window.addEventListener("hashchange", () => mostra(location.hash.slice(1), true));
    mostra(location.hash.slice(1) || "inicio", false);

    $("abrirPriv").addEventListener("click", () => $("dlgPriv").showModal());
    $("abrirSobre").addEventListener("click", () => $("dlgSobre").showModal());
    $("btApagar").addEventListener("click", () => { LR.guarda.apagarTudo(); LR.aviso("Dados apagados deste aparelho. Recarregando…"); setTimeout(() => location.reload(), 900); });
  });
})(window.LR);
