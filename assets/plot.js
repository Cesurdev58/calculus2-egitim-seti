/* Calculus 2 Eğitim Seti — küçük çizim kütüphanesi ve simülasyon altyapısı.
   Plot: dünya koordinatlarını (x, y) canvas piksellerine çevirip çizer.
   SIMS / GRAFS: sayfadaki .sim[data-sim] ve figure.graf[data-graf] öğelerini doldurur. */
(function () {
  const C = {
    ink: "#1d2330", mute: "#8a93a6", grid: "#eef1f6", axis: "#5b6475",
    blue: "#1f5fbf", red: "#c0392b", green: "#1d7a4a", orange: "#d9822b",
    purple: "#6a3fb5", teal: "#00838f", gold: "#c99700",
    fillBlue: "rgba(31,95,191,0.18)", fillRed: "rgba(192,57,43,0.16)",
    fillGreen: "rgba(29,122,74,0.18)", fillOrange: "rgba(217,130,43,0.20)",
  };

  class Plot {
    constructor(canvas, o) {
      this.cv = canvas;
      this.W = o.w || 720; this.H = o.h || 400;
      const dpr = Math.max(window.devicePixelRatio || 1, 2);
      canvas.width = this.W * dpr; canvas.height = this.H * dpr;
      canvas.style.aspectRatio = this.W + " / " + this.H;
      this.g = canvas.getContext("2d");
      this.g.setTransform(dpr, 0, 0, dpr, 0, 0);
      this.pad = o.pad || { l: 46, r: 16, t: 16, b: 30 };
      this.view(o.xmin, o.xmax, o.ymin, o.ymax);
    }
    view(xmin, xmax, ymin, ymax) { Object.assign(this, { xmin, xmax, ymin, ymax }); return this; }
    X(x) { return this.pad.l + (x - this.xmin) / (this.xmax - this.xmin) * (this.W - this.pad.l - this.pad.r); }
    Y(y) { return this.H - this.pad.b - (y - this.ymin) / (this.ymax - this.ymin) * (this.H - this.pad.t - this.pad.b); }
    invX(px) { return this.xmin + (px - this.pad.l) / (this.W - this.pad.l - this.pad.r) * (this.xmax - this.xmin); }
    clear() { const g = this.g; g.clearRect(0, 0, this.W, this.H); g.fillStyle = "#fff"; g.fillRect(0, 0, this.W, this.H); return this; }
    clip(on) {
      const g = this.g;
      if (on) { g.save(); g.beginPath(); g.rect(this.pad.l, this.pad.t, this.W - this.pad.l - this.pad.r, this.H - this.pad.t - this.pad.b); g.clip(); }
      else g.restore();
    }
    static fmt(v, pi) {
      if (pi) {
        const k = Math.round(v / (Math.PI / 2));
        if (Math.abs(v - k * Math.PI / 2) < 1e-9) {
          if (k === 0) return "0";
          const n = k % 2 === 0 ? k / 2 : k, d = k % 2 === 0 ? 1 : 2;
          const s = (n === 1 ? "" : n === -1 ? "−" : String(n).replace("-", "−")) + "π";
          return d === 1 ? s : s + "/2";
        }
      }
      const r = Math.round(v * 1000) / 1000;
      return String(r).replace("-", "−").replace(".", ",");
    }
    axes(o = {}) {
      const g = this.g, xs = o.xstep || niceStep(this.xmax - this.xmin), ys = o.ystep || niceStep(this.ymax - this.ymin);
      g.lineWidth = 1; g.strokeStyle = C.grid;
      for (let x = Math.ceil(this.xmin / xs) * xs; x <= this.xmax + 1e-9; x += xs) { g.beginPath(); g.moveTo(this.X(x), this.pad.t); g.lineTo(this.X(x), this.H - this.pad.b); g.stroke(); }
      for (let y = Math.ceil(this.ymin / ys) * ys; y <= this.ymax + 1e-9; y += ys) { g.beginPath(); g.moveTo(this.pad.l, this.Y(y)); g.lineTo(this.W - this.pad.r, this.Y(y)); g.stroke(); }
      g.strokeStyle = C.axis; g.lineWidth = 1.3;
      const y0 = Math.min(Math.max(0, this.ymin), this.ymax), x0 = Math.min(Math.max(0, this.xmin), this.xmax);
      g.beginPath(); g.moveTo(this.pad.l, this.Y(y0)); g.lineTo(this.W - this.pad.r, this.Y(y0)); g.stroke();
      g.beginPath(); g.moveTo(this.X(x0), this.pad.t); g.lineTo(this.X(x0), this.H - this.pad.b); g.stroke();
      g.fillStyle = C.mute; g.font = "12px Avenir Next, Helvetica, sans-serif";
      g.textAlign = "center"; g.textBaseline = "top";
      for (let x = Math.ceil(this.xmin / xs) * xs; x <= this.xmax + 1e-9; x += xs) {
        if (Math.abs(x) < 1e-9 && o.noZero !== false) continue;
        g.fillText(Plot.fmt(x, o.pi), this.X(x), Math.min(this.Y(y0) + 4, this.H - this.pad.b + 4));
      }
      g.textAlign = "right"; g.textBaseline = "middle";
      for (let y = Math.ceil(this.ymin / ys) * ys; y <= this.ymax + 1e-9; y += ys) {
        if (Math.abs(y) < 1e-9) continue;
        g.fillText(Plot.fmt(y), Math.max(this.X(x0) - 5, this.pad.l - 5), this.Y(y));
      }
      if (o.xlabel) { g.textAlign = "right"; g.textBaseline = "bottom"; g.fillStyle = C.axis; g.fillText(o.xlabel, this.W - this.pad.r - 2, this.Y(y0) - 3); }
      if (o.ylabel) { g.textAlign = "left"; g.textBaseline = "top"; g.fillStyle = C.axis; g.fillText(o.ylabel, this.X(x0) + 6, this.pad.t + 1); }
      return this;
    }
    fn(f, o = {}) {
      const g = this.g, a = o.from ?? this.xmin, b = o.to ?? this.xmax, n = o.n || 900;
      const jump = (this.ymax - this.ymin) * 3;
      g.save(); this.clip(true);
      g.strokeStyle = o.color || C.blue; g.lineWidth = o.width || 2.4; g.setLineDash(o.dash || []);
      g.beginPath(); let pen = false, prev = null;
      for (let i = 0; i <= n; i++) {
        const x = a + (b - a) * i / n, y = f(x);
        if (!isFinite(y) || (prev !== null && Math.abs(y - prev) > jump)) { pen = false; prev = isFinite(y) ? y : null; continue; }
        const py = Math.max(-1e4, Math.min(1e4, this.Y(y)));
        if (pen) g.lineTo(this.X(x), py); else { g.moveTo(this.X(x), py); pen = true; }
        prev = y;
      }
      g.stroke(); this.clip(false); g.restore();
      return this;
    }
    param(xf, yf, t0, t1, o = {}) {
      const g = this.g, n = o.n || 600;
      g.save(); this.clip(true); g.strokeStyle = o.color || C.blue; g.lineWidth = o.width || 2.4; g.setLineDash(o.dash || []);
      g.beginPath();
      for (let i = 0; i <= n; i++) { const t = t0 + (t1 - t0) * i / n; const X = this.X(xf(t)), Y = this.Y(yf(t)); i ? g.lineTo(X, Y) : g.moveTo(X, Y); }
      g.stroke(); this.clip(false); g.restore(); return this;
    }
    fill(f, h, a, b, color, n = 300) {
      const g = this.g; h = h || (() => 0);
      g.save(); this.clip(true); g.fillStyle = color || C.fillBlue; g.beginPath();
      for (let i = 0; i <= n; i++) { const x = a + (b - a) * i / n; const X = this.X(x), Y = this.Y(f(x)); i ? g.lineTo(X, Y) : g.moveTo(X, Y); }
      for (let i = n; i >= 0; i--) { const x = a + (b - a) * i / n; g.lineTo(this.X(x), this.Y(h(x))); }
      g.closePath(); g.fill(); this.clip(false); g.restore(); return this;
    }
    poly(pts, o = {}) {
      const g = this.g; g.save(); this.clip(true); g.beginPath();
      pts.forEach(([x, y], i) => i ? g.lineTo(this.X(x), this.Y(y)) : g.moveTo(this.X(x), this.Y(y)));
      if (o.close !== false) g.closePath();
      if (o.fill) { g.fillStyle = o.fill; g.fill(); }
      if (o.stroke) { g.strokeStyle = o.stroke; g.lineWidth = o.width || 1.2; g.setLineDash(o.dash || []); g.stroke(); }
      this.clip(false); g.restore(); return this;
    }
    rect(x1, y1, x2, y2, o = {}) { return this.poly([[x1, y1], [x2, y1], [x2, y2], [x1, y2]], { fill: o.fill || C.fillBlue, stroke: o.stroke || C.blue, width: o.width || 1 }); }
    line(x1, y1, x2, y2, o = {}) {
      const g = this.g; g.save(); this.clip(true); g.strokeStyle = o.color || C.ink; g.lineWidth = o.width || 1.6; g.setLineDash(o.dash || []);
      g.beginPath(); g.moveTo(this.X(x1), this.Y(y1)); g.lineTo(this.X(x2), this.Y(y2)); g.stroke(); this.clip(false); g.restore(); return this;
    }
    // (x0,y0) noktasından eğimi m olan doğruyu tüm pencere boyunca çizer
    tangent(x0, y0, m, o = {}) { return this.line(this.xmin, y0 + m * (this.xmin - x0), this.xmax, y0 + m * (this.xmax - x0), o); }
    vline(x, o = {}) { return this.line(x, this.ymin, x, this.ymax, Object.assign({ dash: [6, 5], color: C.mute, width: 1.3 }, o)); }
    hline(y, o = {}) { return this.line(this.xmin, y, this.xmax, y, Object.assign({ dash: [6, 5], color: C.mute, width: 1.3 }, o)); }
    point(x, y, o = {}) {
      const g = this.g; if (!isFinite(y)) return this;
      g.beginPath(); g.arc(this.X(x), this.Y(y), o.r || 5, 0, 2 * Math.PI);
      if (o.open) { g.fillStyle = "#fff"; g.fill(); g.lineWidth = 2; g.strokeStyle = o.color || C.ink; g.stroke(); }
      else { g.fillStyle = o.color || C.ink; g.fill(); }
      if (o.label) this.text(x, y, o.label, Object.assign({ dx: 8, dy: -8, color: o.color || C.ink }, o.lo || {}));
      return this;
    }
    text(x, y, s, o = {}) {
      const g = this.g; g.fillStyle = o.color || C.ink; g.font = (o.bold ? "600 " : "") + (o.size || 13) + "px Avenir Next, Helvetica, sans-serif";
      g.textAlign = o.align || "left"; g.textBaseline = o.base || "alphabetic";
      const px = typeof x === "string" ? 0 : this.X(x), py = this.Y(y);
      if (o.bg) { const w = g.measureText(s).width; g.fillStyle = "rgba(255,255,255,.85)"; const ax = o.align === "center" ? w / 2 : o.align === "right" ? w : 0; g.fillRect(px + (o.dx || 0) - ax - 3, py + (o.dy || 0) - 13, w + 6, 17); g.fillStyle = o.color || C.ink; }
      g.fillText(s, px + (o.dx || 0), py + (o.dy || 0)); return this;
    }
    // ekranın köşesine (piksel) metin
    label(px, py, s, o = {}) {
      const g = this.g; g.font = (o.bold ? "600 " : "") + (o.size || 13) + "px Avenir Next, Helvetica, sans-serif";
      g.textAlign = o.align || "left"; g.textBaseline = "top";
      if (o.bg !== false) { const w = g.measureText(s).width; const ax = o.align === "right" ? w : 0; g.fillStyle = "rgba(255,255,255,.9)"; g.fillRect(px - ax - 4, py - 3, w + 8, 20); }
      g.fillStyle = o.color || C.ink; g.fillText(s, px, py); return this;
    }
  }

  function niceStep(span) {
    const raw = span / 8, p = Math.pow(10, Math.floor(Math.log10(raw))), m = raw / p;
    return (m < 1.5 ? 1 : m < 3.5 ? 2 : m < 7.5 ? 5 : 10) * p;
  }

  // ---- simülasyon kabuğu ----
  function shell(el, o) {
    el.innerHTML = "";
    const head = document.createElement("div"); head.className = "sbas";
    head.innerHTML = "Simülasyon" + (o.title ? "<span>· " + o.title + "</span>" : "");
    const cv = document.createElement("canvas");
    const ctl = document.createElement("div"); ctl.className = "ctl";
    const oku = document.createElement("div"); oku.className = "oku";
    el.append(head, cv, ctl);
    if (o.readout !== false) el.append(oku);
    if (o.hint) { const h = document.createElement("div"); h.className = "ipucu"; h.textContent = o.hint; el.append(h); }
    const P = new Plot(cv, o);
    const api = {
      P, cv, ctl, oku, vals: {},
      slider(name, label, min, max, step, val, fmt) {
        const l = document.createElement("label");
        const inp = Object.assign(document.createElement("input"), { type: "range", min, max, step, value: val });
        const out = document.createElement("output");
        const f = fmt || (v => Plot.fmt(+v));
        l.append(label, inp, out); ctl.append(l);
        const upd = () => { api.vals[name] = +inp.value; out.textContent = f(+inp.value); };
        upd(); inp.addEventListener("input", () => { upd(); api.draw(); });
        return inp;
      },
      select(name, label, options, val) {
        const l = document.createElement("label"); const s = document.createElement("select");
        options.forEach(([v, t]) => { const op = document.createElement("option"); op.value = v; op.textContent = t; s.append(op); });
        s.value = val ?? options[0][0]; l.append(label, s); ctl.append(l);
        api.vals[name] = s.value; s.addEventListener("change", () => { api.vals[name] = s.value; api.draw(); }); return s;
      },
      check(name, label, val) {
        const l = document.createElement("label"); const c = Object.assign(document.createElement("input"), { type: "checkbox", checked: !!val });
        l.append(c, label); ctl.append(l); api.vals[name] = !!val;
        c.addEventListener("change", () => { api.vals[name] = c.checked; api.draw(); }); return c;
      },
      button(label, fn) { const b = document.createElement("button"); b.textContent = label; b.addEventListener("click", fn); ctl.append(b); return b; },
      read(html) { oku.innerHTML = html.replace(/\$([^$]+)\$/g, (_, t) => window.katex ? katex.renderToString(t.replace(/(\d),(\d)/g, "$1{,}$2"), { throwOnError: false }) : t); },
      draw() {},
      onDrag(fn) {
        let down = false;
        const at = e => { const r = cv.getBoundingClientRect(); const t = e.touches ? e.touches[0] : e; return P.invX((t.clientX - r.left) / r.width * P.W); };
        cv.addEventListener("mousedown", e => { down = true; fn(at(e)); });
        window.addEventListener("mouseup", () => down = false);
        cv.addEventListener("mousemove", e => { if (down) fn(at(e)); });
        cv.addEventListener("touchstart", e => { fn(at(e)); e.preventDefault(); }, { passive: false });
        cv.addEventListener("touchmove", e => { fn(at(e)); e.preventDefault(); }, { passive: false });
        cv.style.cursor = "ew-resize";
      },
    };
    return api;
  }

  // sayısal yardımcılar
  const N = {
    d(f, x, h = 1e-5) { return (f(x + h) - f(x - h)) / (2 * h); },
    d2(f, x, h = 1e-4) { return (f(x + h) - 2 * f(x) + f(x - h)) / (h * h); },
    simpson(f, a, b, n = 2000) { if (n % 2) n++; const h = (b - a) / n; let s = f(a) + f(b); for (let i = 1; i < n; i++) s += (i % 2 ? 4 : 2) * f(a + i * h); return s * h / 3; },
    f(v, k = 3) { return (Math.round(v * 10 ** k) / 10 ** k).toLocaleString("tr-TR", { maximumFractionDigits: k }); },
  };

  window.CS = { Plot, C, shell, N, SIMS: {}, GRAFS: {} };

  function init() {
    document.querySelectorAll(".sim[data-sim]").forEach(el => {
      const f = CS.SIMS[el.dataset.sim];
      if (!f) { el.textContent = "Simülasyon bulunamadı: " + el.dataset.sim; return; }
      try { f(el, el.dataset); } catch (e) { el.textContent = "Simülasyon hatası: " + e.message; console.error(e); }
    });
    document.querySelectorAll("figure.graf[data-graf]").forEach(el => {
      const f = CS.GRAFS[el.dataset.graf];
      const cap = el.querySelector("figcaption");
      const cv = document.createElement("canvas"); el.insertBefore(cv, cap);
      if (!f) { el.prepend("Grafik bulunamadı: " + el.dataset.graf); return; }
      try { f(cv, el.dataset); } catch (e) { el.prepend("Grafik hatası: " + e.message); console.error(e); }
    });
    document.querySelectorAll(".alistirma .btn").forEach(b => b.addEventListener("click", () => b.closest(".alistirma").classList.add("acik")));
  }
  document.addEventListener("DOMContentLoaded", () => setTimeout(init, 0));
})();
