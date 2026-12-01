/* ==========================================================================
   util.js — ferramentas usadas por todos os módulos.
   Tudo fica dentro do objeto global LR ("Laboratório de Rampas"), para que
   o projeto funcione até abrindo o index.html direto do computador (file://).
   ========================================================================== */
window.LR = window.LR || {};
(function (LR) {
  "use strict";

  /** Atalho para document.getElementById */
  LR.$ = (id) => document.getElementById(id);

  /** Formata número no padrão brasileiro: 4.7636 -> "4,76" */
  LR.fmt = (x, casas = 2) =>
    Number(x).toLocaleString("pt-BR", { minimumFractionDigits: casas, maximumFractionDigits: casas });

  /** Conversões de ângulo */
  LR.rad = (graus) => (graus * Math.PI) / 180;
  LR.graus = (rad) => (rad * 180) / Math.PI;

  /** Limite da norma ABNT NBR 9050 para rampas: 1 : 12 (≈ 8,33% ≈ 4,76°) */
  LR.NORMA = 1 / 12;
  LR.ANGULO_NORMA = (Math.atan(1 / 12) * 180) / Math.PI; // 4,7636°

  /** Todas as medidas de uma rampa a partir do ângulo (graus) e do comprimento no chão (cm). */
  /** NBR 9050:2020, Tabela 4: com inclinação acima de 6,25% até 8,33%, cada segmento vence no máximo 80 cm. */
  LR.SEGMENTO_MAX = 80;
  LR.medidas = (angulo, chao) => {
    const t = Math.tan(LR.rad(angulo));
    const h = chao * t;
    const r = Math.hypot(chao, h);
    return { a: angulo, c: chao, h, r, tg: h / chao, sen: h / r, cos: chao / r, pct: t * 100, atende: t <= LR.NORMA + 1e-9, patamar: h > LR.SEGMENTO_MAX + 1e-9 };
  };

  /** Lê número digitado com vírgula ou ponto. Devolve NaN se não for número. */
  LR.numero = (texto) => parseFloat(String(texto).trim().replace(/\s/g, "").replace(",", "."));

  /** Guarda dados só neste aparelho (localStorage), sem quebrar se o navegador bloquear. */
  LR.guarda = {
    ler(chave, padrao) {
      try { const v = localStorage.getItem("lr3_" + chave); return v === null ? padrao : JSON.parse(v); } catch (e) { return padrao; }
    },
    gravar(chave, valor) { try { localStorage.setItem("lr3_" + chave, JSON.stringify(valor)); } catch (e) { /* sem armazenamento: segue sem guardar */ } },
    apagarTudo() { try { Object.keys(localStorage).filter((k) => k.startsWith("lr3_")).forEach((k) => localStorage.removeItem(k)); } catch (e) {} },
  };

  /** Aviso rápido na parte de baixo da tela, também lido por leitores de tela. */
  LR.aviso = (texto) => {
    const el = LR.$("aviso");
    el.textContent = texto;
    el.classList.add("mostra");
    clearTimeout(el._t);
    el._t = setTimeout(() => el.classList.remove("mostra"), 2600);
  };

  /** Escapa texto digitado pelo usuário antes de colocar no HTML. */
  LR.seguro = (s) => String(s).replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));

  LR.embaralha = (lista) => {
    const a = lista.slice();
    for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; }
    return a;
  };
  LR.sorteia = (min, max) => min + Math.random() * (max - min);

  /** Preferência: o usuário pediu menos movimento? (sistema ou menu de acessibilidade) */
  LR.semMovimento = () =>
    document.documentElement.classList.contains("sem-movimento") || window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  /* ---------- Sons curtos de feedback (desligados por padrão) ---------- */
  let audio = null;
  LR.som = (tipo) => {
    if (!LR.guarda.ler("pref_sons", false)) return;
    try {
      audio = audio || new (window.AudioContext || window.webkitAudioContext)();
      const notas = { acerto: [660, 880], erro: [330, 262], conquista: [523, 659, 784, 1046] }[tipo] || [600];
      notas.forEach((f, i) => {
        const o = audio.createOscillator(), g = audio.createGain();
        o.type = "triangle"; o.frequency.value = f;
        const t0 = audio.currentTime + i * 0.09;
        g.gain.setValueAtTime(0.0001, t0); g.gain.exponentialRampToValueAtTime(0.12, t0 + 0.02); g.gain.exponentialRampToValueAtTime(0.0001, t0 + 0.18);
        o.connect(g).connect(audio.destination); o.start(t0); o.stop(t0 + 0.2);
      });
    } catch (e) { /* navegador sem áudio */ }
  };

  /* ---------- Confete de comemoração (respeita "pausar animações") ---------- */
  LR.confete = () => {
    if (LR.semMovimento()) return;
    const cv = document.createElement("canvas");
    cv.className = "confete"; cv.width = innerWidth; cv.height = innerHeight; cv.setAttribute("aria-hidden", "true");
    document.body.appendChild(cv);
    const ctx = cv.getContext("2d"), cores = ["#FFC53D", "#1D5FC4", "#15233B", "#1A7F50"];
    const p = Array.from({ length: 110 }, () => ({ x: innerWidth / 2 + LR.sorteia(-80, 80), y: innerHeight * 0.35, vx: LR.sorteia(-7, 7), vy: LR.sorteia(-12, -4), s: LR.sorteia(5, 10), c: cores[Math.floor(Math.random() * 4)], r: Math.random() * 6 }));
    let quadros = 0;
    (function anima() {
      ctx.clearRect(0, 0, cv.width, cv.height);
      p.forEach((q) => { q.vy += 0.35; q.x += q.vx; q.y += q.vy; q.r += 0.1; ctx.save(); ctx.translate(q.x, q.y); ctx.rotate(q.r); ctx.fillStyle = q.c; ctx.fillRect(-q.s / 2, -q.s / 4, q.s, q.s / 2); ctx.restore(); });
      if (++quadros < 110) requestAnimationFrame(anima); else cv.remove();
    })();
  };

  /** Pequeno sistema de eventos para os módulos conversarem. */
  const ouvintes = {};
  LR.ao = (evento, fn) => (ouvintes[evento] = ouvintes[evento] || []).push(fn);
  LR.emite = (evento, dados) => (ouvintes[evento] || []).forEach((fn) => fn(dados));
})(window.LR);
