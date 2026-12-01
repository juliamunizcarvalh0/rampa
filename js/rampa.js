/* ==========================================================================
   rampa.js — o desenho técnico da rampa (componente reutilizável).
   Desenha num <svg> um triângulo retângulo com cotas, arco do ângulo,
   linha-limite da norma, contorno para comparação e a cadeira de rodas
   que sobe a rampa. A ponta amarela pode ser arrastada com o mouse, o dedo
   ou o teclado (setas).
   Uso: const r = new LR.Rampa(svg, { angulo: 12, chao: 300, aoMudar: m => {...} });
   ========================================================================== */
(function (LR) {
  "use strict";
  const NS = "http://www.w3.org/2000/svg";
  const W = 760, H = 420;                       // tamanho do viewBox
  const MARGEM = { esq: 60, dir: 150, topo: 40, baixo: 78 };

  function el(tag, attrs, pai) {
    const e = document.createElementNS(NS, tag);
    for (const k in attrs) e.setAttribute(k, attrs[k]);
    if (pai) pai.appendChild(e);
    return e;
  }

  class Rampa {
    constructor(svg, opcoes = {}) {
      this.svg = svg;
      this.o = Object.assign({
        angulo: 12, chao: 300,
        arrastavel: true,          // ponta amarela ativa
        travarAngulo: () => false, // se true, arrastar só muda o tamanho
        mostrarNorma: true,        // linha tracejada do limite 1 : 12
        nomes: false,              // cateto oposto, adjacente, hipotenusa
        ocultarAngulo: false,      // mostra "?" no lugar do ângulo (jogo)
        ocultarCotas: false,
        anguloMax: 60, anguloMin: 1, chaoMin: 50, chaoMax: 800,
        aoMudar: null,
      }, opcoes);
      this.a = this.o.angulo; this.c = this.o.chao;
      this.fantasmaM = null;
      this.escala = null;          // congelada durante o arrasto
      this.jaArrastou = false;
      this.svg.setAttribute("viewBox", `0 0 ${W} ${H}`);
      this.camada = el("g", {}, this.svg);
      this.cadeira = this.criaCadeira();
      this.svg.appendChild(this.cadeira);
      this.ligaArrasto();
      this.desenha();
    }

    /* ---------- estado ---------- */
    medidas() { return LR.medidas(this.a, this.c); }
    definir(angulo, chao, avisar = true) {
      this.a = Math.min(this.o.anguloMax, Math.max(this.o.anguloMin, angulo));
      this.c = Math.min(this.o.chaoMax, Math.max(this.o.chaoMin, chao));
      this.desenha();
      if (avisar && this.o.aoMudar) this.o.aoMudar(this.medidas());
    }
    configurar(op) { Object.assign(this.o, op); this.desenha(); }
    fantasma(m) { this.fantasmaM = m; this.desenha(); }

    /* ---------- escala: cabe a rampa (e o contorno guardado) no desenho ---------- */
    calculaEscala() {
      const m = this.medidas();
      let cMax = m.c, hMax = m.h;
      if (this.fantasmaM) { cMax = Math.max(cMax, this.fantasmaM.c); hMax = Math.max(hMax, this.fantasmaM.h); }
      const sx = (W - MARGEM.esq - MARGEM.dir) / cMax;
      const sy = (H - MARGEM.topo - MARGEM.baixo) / hMax;
      return Math.min(sx, sy, 3);
    }

    /* ---------- desenho ---------- */
    desenha() {
      const g = this.camada; g.innerHTML = "";
      const m = this.medidas();
      const s = this.escala || this.calculaEscala();
      const x0 = MARGEM.esq, y0 = H - MARGEM.baixo;
      const x1 = x0 + m.c * s, y1 = y0 - m.h * s;
      this.geo = { s, x0, y0, x1, y1 };

      // chão com hachura de desenho técnico
      el("line", { x1: 14, y1: y0, x2: W - 14, y2: y0, class: "r-chao" }, g);
      for (let x = 20; x < W - 14; x += 14) el("line", { x1: x, y1: y0, x2: x - 9, y2: y0 + 9, class: "r-hachura" }, g);

      // contorno guardado
      if (this.fantasmaM) {
        const f = this.fantasmaM;
        el("polygon", { points: `${x0},${y0} ${x0 + f.c * s},${y0} ${x0 + f.c * s},${y0 - f.h * s}`, class: "r-fantasma" }, g);
      }

      // corpo da rampa
      el("polygon", { points: `${x0},${y0} ${x1},${y0} ${x1},${y1}`, class: "r-corpo" + (this.o.mostrarNorma && !m.atende ? " fora" : "") }, g);
      const q = Math.min(16, m.h * s * 0.45, m.c * s * 0.2);
      if (q > 4) el("path", { d: `M${x1 - q},${y0} V${y0 - q} H${x1}`, class: "r-reto" }, g);

      // limite da norma (1 : 12) saindo do mesmo ponto (por cima da rampa, para aparecer sempre)
      if (this.o.mostrarNorma) {
        const xn = Math.min(W - 20, x0 + Math.max(m.c * s, 300));
        const yn = y0 - (xn - x0) / 12;
        el("line", { x1: x0, y1: y0, x2: xn, y2: yn, class: "r-norma" }, g);
        const xt = x0 + (xn - x0) * 0.5, yt = y0 - (xt - x0) / 12 - 10;
        const t = el("text", { x: xt, y: yt, "text-anchor": "middle", class: "r-norma-txt", transform: `rotate(${-LR.ANGULO_NORMA} ${xt} ${yt})` }, g);
        t.textContent = "limite da norma 1 : 12";
      }

      // arco do ângulo
      const raio = Math.max(34, Math.min(90, m.c * s * 0.38));
      const ax = x0 + raio * Math.cos(LR.rad(m.a)), ay = y0 - raio * Math.sin(LR.rad(m.a));
      el("path", { d: `M${x0 + raio},${y0} A${raio},${raio} 0 0 0 ${ax},${ay}`, class: "r-arco" }, g);
      const meio = LR.rad(m.a / 2);
      const tx = x0 + (raio + 14) * Math.cos(meio), ty = y0 - (raio + 14) * Math.sin(meio);
      const ta = el("text", { x: Math.max(tx, x0 + raio + 8), y: Math.min(ty, y0 - 12), class: "r-ang-txt" }, g);
      ta.textContent = this.o.ocultarAngulo ? "?" : LR.fmt(m.a, 2) + "°";

      // cotas (traços inclinados, como no desenho de arquitetura)
      if (!this.o.ocultarCotas) {
        const yc = y0 + 40;
        el("line", { x1: x0, y1: y0 + 14, x2: x0, y2: yc + 8, class: "r-cota" }, g);
        el("line", { x1: x1, y1: y0 + 14, x2: x1, y2: yc + 8, class: "r-cota" }, g);
        el("line", { x1: x0, y1: yc, x2: x1, y2: yc, class: "r-cota" }, g);
        [x0, x1].forEach((x) => el("line", { x1: x - 6, y1: yc + 6, x2: x + 6, y2: yc - 6, class: "r-cota" }, g));
        const tc = el("text", { x: (x0 + x1) / 2, y: yc - 7, "text-anchor": "middle", class: "r-cota-txt" }, g);
        tc.textContent = `c = ${LR.fmt(m.c, 0)} cm`;

        const xh = x1 + 26;
        el("line", { x1: x1 + 10, y1: y1, x2: xh + 8, y2: y1, class: "r-cota" }, g);
        el("line", { x1: xh, y1: y0, x2: xh, y2: y1, class: "r-cota" }, g);
        [y0, y1].forEach((y) => el("line", { x1: xh - 6, y1: y + 6, x2: xh + 6, y2: y - 6, class: "r-cota" }, g));
        const th = el("text", { x: xh + 12, y: (y0 + y1) / 2 + 6, class: "r-cota-txt h" }, g);
        th.textContent = `h = ${LR.fmt(m.h, 1)} cm`;

        // r ao longo da rampa
        const mx = (x0 + x1) / 2, my = (y0 + y1) / 2;
        const ang = -Math.min(m.a, 70);
        const off = 16;
        const px = mx - off * Math.sin(LR.rad(m.a)), py = my - off * Math.cos(LR.rad(m.a));
        const tr = el("text", { x: px, y: py, "text-anchor": "middle", class: "r-cota-txt", transform: `rotate(${ang} ${px} ${py})` }, g);
        tr.textContent = `r = ${LR.fmt(m.r, 1)} cm`;
      }

      // nomes dos lados (depois da descoberta)
      if (this.o.nomes) {
        const n1 = el("text", { x: (x0 + x1) / 2, y: y0 + 66, "text-anchor": "middle", class: "r-nome" }, g); n1.textContent = "cateto adjacente ao ângulo";
        const n2 = el("text", { x: x1 + 38, y: (y0 + y1) / 2 + 26, class: "r-nome" }, g); n2.textContent = "cateto oposto";
        const mx = (x0 + x1) / 2 + 26 * Math.sin(LR.rad(m.a)), my = (y0 + y1) / 2 + 30 * Math.cos(LR.rad(m.a));
        const n3 = el("text", { x: mx, y: my, "text-anchor": "middle", class: "r-nome", transform: `rotate(${-Math.min(m.a, 70)} ${mx} ${my})` }, g); n3.textContent = "hipotenusa";
      }

      // ponta arrastável
      if (this.o.arrastavel) {
        if (!this.jaArrastou) el("circle", { cx: x1, cy: y1, r: 12, class: "r-alca-anel" }, g);
        const alca = el("circle", { cx: x1, cy: y1, r: 12, class: "r-alca", tabindex: 0, role: "slider",
          "aria-label": "Ponta da rampa. Setas para cima e para baixo mudam o ângulo; para os lados, o comprimento.",
          "aria-valuemin": this.o.anguloMin, "aria-valuemax": this.o.anguloMax, "aria-valuenow": m.a.toFixed(2),
          "aria-valuetext": `${LR.fmt(m.a, 2)} graus, chão ${LR.fmt(m.c, 0)} centímetros` }, g);
        this.alca = alca;
        alca.addEventListener("keydown", (e) => this.teclado(e));
        if (this._focoAlca) { alca.focus({ preventScroll: true }); }
      }
      this.posicionaCadeira(this._tCadeira || null);
    }

    /* ---------- arrastar com mouse, dedo ou caneta ---------- */
    pontoSVG(ev) {
      const p = this.svg.createSVGPoint(); p.x = ev.clientX; p.y = ev.clientY;
      return p.matrixTransform(this.svg.getScreenCTM().inverse());
    }
    ligaArrasto() {
      let arrastando = false;
      this.svg.addEventListener("pointerdown", (ev) => {
        if (!this.o.arrastavel || !ev.target.classList.contains("r-alca")) return;
        arrastando = true; this.jaArrastou = true; this.escala = this.geo.s;
        this.svg.setPointerCapture(ev.pointerId); ev.preventDefault();
      });
      this.svg.addEventListener("pointermove", (ev) => {
        if (!arrastando) return;
        const p = this.pontoSVG(ev), { s, x0, y0 } = this.geo;
        let c = (p.x - x0) / s, h = (y0 - p.y) / s;
        if (this.o.travarAngulo()) {
          const t = LR.rad(this.a);
          const d = Math.max(0, (p.x - x0) * Math.cos(t) + (y0 - p.y) * Math.sin(t)) / s;
          this.definir(this.a, d * Math.cos(t));
        } else {
          c = Math.max(this.o.chaoMin, c);
          const a = LR.graus(Math.atan2(Math.max(h, 0.001), c));
          this.definir(a, c);
        }
      });
      const solta = () => { if (!arrastando) return; arrastando = false; this.escala = null; this.desenha(); };
      this.svg.addEventListener("pointerup", solta);
      this.svg.addEventListener("pointercancel", solta);
    }
    teclado(e) {
      const passoA = e.shiftKey ? 0.01 : 0.5, passoC = e.shiftKey ? 1 : 10;
      const mapa = { ArrowUp: [passoA, 0], ArrowDown: [-passoA, 0], ArrowRight: [0, passoC], ArrowLeft: [0, -passoC] };
      if (!mapa[e.key]) return;
      e.preventDefault(); this.jaArrastou = true; this._focoAlca = true;
      this.definir(this.a + mapa[e.key][0], this.c + mapa[e.key][1]);
      this._focoAlca = false;
    }

    /* ---------- cadeira de rodas que sobe a rampa ---------- */
    criaCadeira() {
      const g = el("g", { class: "r-cadeira", "aria-hidden": "true", visibility: "hidden" });
      el("circle", { cx: 0, cy: -15, r: 15, class: "fundo" }, g);
      el("circle", { cx: 0, cy: -15, r: 15 }, g);
      el("circle", { cx: 19, cy: -4, r: 4 }, g);
      el("path", { d: "M-6,-15 L-6,-34 M-6,-24 L12,-24 L19,-8" }, g);
      el("circle", { cx: -4, cy: -46, r: 6, class: "cabeca" }, g);
      el("path", { d: "M-4,-38 L-4,-26 L10,-26 L14,-12 M-4,-34 L8,-30" }, g);
      return g;
    }
    posicionaCadeira(t) {
      if (t === null || !this.geo) { this.cadeira.setAttribute("visibility", "hidden"); return; }
      const { x0, y0, x1, y1 } = this.geo;
      const x = x0 + (x1 - x0) * t, y = y0 + (y1 - y0) * t;
      const esc = Math.max(0.6, Math.min(1.2, (x1 - x0) / 420));
      this.cadeira.setAttribute("transform", `translate(${x},${y}) rotate(${-this.a}) scale(${esc})`);
      this.cadeira.setAttribute("visibility", "visible");
    }
    /** Anima a subida. Resolve com true se chegou ao topo com autonomia. */
    subir() {
      const m = this.medidas();
      return new Promise((resolve) => {
        if (LR.semMovimento()) { this._tCadeira = m.atende ? 1 : 0.5; this.posicionaCadeira(this._tCadeira); resolve(m.atende); return; }
        const alvo = m.atende ? 1 : 0.45;
        const dur = (m.atende ? 1800 : 1400) * (1 + m.sen * 4);
        let ini = null, voltando = false;
        const passo = (ts) => {
          if (!ini) ini = ts;
          const k = Math.min(1, (ts - ini) / dur);
          if (!voltando) {
            this._tCadeira = alvo * (1 - Math.pow(1 - k, m.atende ? 2 : 3));
            this.posicionaCadeira(this._tCadeira);
            if (k < 1) return requestAnimationFrame(passo);
            if (m.atende) { resolve(true); return; }
            voltando = true; ini = ts;
            return requestAnimationFrame(passo);
          }
          const kv = Math.min(1, (ts - ini) / 900);
          this._tCadeira = alvo * (1 - kv * kv) + 0.02;
          this.posicionaCadeira(this._tCadeira);
          if (kv < 1) requestAnimationFrame(passo); else resolve(false);
        };
        requestAnimationFrame(passo);
      });
    }
    escondeCadeira() { this._tCadeira = null; this.posicionaCadeira(null); }
  }

  LR.Rampa = Rampa;
})(window.LR);
