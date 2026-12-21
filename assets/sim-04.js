/* Bölüm 4 · Eğri çizimi adım adım */
(function () {
  const { Plot, C, shell, N, SIMS } = CS;
  const E = Math.E;
  const EF = {
    e10: { ad: "x²/(x − 1) (Örnek 10)", f: x => x * x / (x - 1), v: [-5, 6, -8, 12], dis: [1], va: [1], asy: [[1, 1, "y = x + 1"]],
      kes: [[0, 0]], ext: [[0, 0, "maks"], [2, 4, "min"]], buk: [] },
    e11: { ad: "x·e^(−x) (Örnek 11)", f: x => x * Math.exp(-x), v: [-1.5, 8, -1.2, 0.6], dis: [], va: [], asy: [[0, 0, "y = 0 (x→∞)"]],
      kes: [[0, 0]], ext: [[1, 1 / E, "maks"]], buk: [[2, 2 / E / E]] },
    h5: { ad: "x/(x² − 1) (Alıştırma 4.1)", f: x => x / (x * x - 1), v: [-4, 4, -4, 4], dis: [-1, 1], va: [-1, 1], asy: [[0, 0, "y = 0"]],
      kes: [[0, 0]], ext: [], buk: [[0, 0]] },
    h6: { ad: "ln(x² + 1) (Alıştırma 4.2)", f: x => Math.log(x * x + 1), v: [-5, 5, -0.6, 3.6], dis: [], va: [], asy: [],
      kes: [[0, 0]], ext: [[0, 0, "min"]], buk: [[-1, Math.log(2)], [1, Math.log(2)]] },
    y: { ad: "(2x + 1)/(x − 3)", f: x => (2 * x + 1) / (x - 3), v: [-8, 12, -8, 12], dis: [3], va: [3], asy: [[0, 2, "y = 2"]],
      kes: [[0, -1 / 3], [-0.5, 0]], ext: [], buk: [] },
    s: { ad: "(x² + 1)/x", f: x => (x * x + 1) / x, v: [-6, 6, -8, 8], dis: [0], va: [0], asy: [[1, 0, "y = x"]],
      kes: [], ext: [[-1, -2, "maks"], [1, 2, "min"]], buk: [] },
  };
  const ADIM = ["", "1 · Tanım kümesi", "2 · Kesişimler", "3 · Asimptotlar", "4 · Ekstremumlar (f′)", "5 · Büküm noktaları (f″)", "6–7 · Eğriyi çiz"];
  SIMS["egri-cizimi"] = function (el) {
    const S = shell(el, { title: "Eğri çizimi, adım adım", w: 720, h: 400, xmin: -5, xmax: 6, ymin: -8, ymax: 12,
      hint: "Adım kaydırıcısını sağa çektikçe grafiğe bir katman eklenir. Uzaklaştırma kaydırıcısıyla eğrinin asimptotlara nasıl yaklaştığını izle." });
    S.select("fn", "Fonksiyon:", Object.entries(EF).map(([k, v]) => [k, v.ad]));
    S.slider("adim", "Adım:", 1, 6, 1, 6, v => ADIM[v]);
    S.slider("zoom", "Uzaklaştır:", 1, 6, 0.1, 1, v => "×" + N.f(v, 1));
    S.draw = () => {
      const F = EF[S.vals.fn], P = S.P, z = S.vals.zoom, k = S.vals.adim;
      const cx = (F.v[0] + F.v[1]) / 2, cy = (F.v[2] + F.v[3]) / 2, hx = (F.v[1] - F.v[0]) / 2 * z, hy = (F.v[3] - F.v[2]) / 2 * z;
      P.view(cx - hx, cx + hx, cy - hy, cy + hy).clear().axes();
      const notes = [];
      if (k >= 1) {
        F.dis.forEach(d => { P.g.fillStyle = "rgba(192,57,43,.08)"; P.g.fillRect(P.X(d) - 3, P.pad.t, 6, P.H - P.pad.t - P.pad.b); });
        notes.push(F.dis.length ? `Tanım dışı: $x=${F.dis.join(",\\ x=")}$` : "Tanım kümesi $\\mathbb{R}$");
      }
      if (k >= 2) { F.kes.forEach(([x, y]) => P.point(x, y, { color: C.teal, r: 4.5 })); notes.push(`${F.kes.length} kesişim noktası`); }
      if (k >= 3) {
        F.va.forEach(a => P.vline(a, { color: C.red, width: 1.8 }));
        F.asy.forEach(([m, b, t]) => { P.line(P.xmin, m * P.xmin + b, P.xmax, m * P.xmax + b, { color: C.red, dash: [7, 5], width: 1.8 }); });
        notes.push("Asimptotlar: " + ([...F.va.map(a => `$x=${a}$`), ...F.asy.map(a => a[2])].join(", ") || "yok"));
      }
      if (k >= 4) { F.ext.forEach(([x, y, t]) => P.point(x, y, { color: C.purple, label: `${t} (${N.f(x, 2)}; ${N.f(y, 3)})` })); notes.push(F.ext.length ? `${F.ext.length} yerel ekstremum` : "ekstremum yok"); }
      if (k >= 5) { F.buk.forEach(([x, y]) => P.point(x, y, { color: C.orange, r: 5.5, label: `büküm (${N.f(x, 2)}; ${N.f(y, 3)})`, lo: { dy: 18 } })); notes.push(F.buk.length ? `${F.buk.length} büküm noktası` : "büküm yok"); }
      if (k >= 6) {
        P.fn(F.f, { n: 2400 });
        const d = x => { const m = F.asy.find(a => a[0] !== 0 || a[1] !== 0) || F.asy[0]; return m ? Math.abs(F.f(x) - (m[0] * x + m[1])) : NaN; };
        if (F.asy.length) notes.push(`$x=${N.f(P.xmax * 0.95, 1)}$'te eğri ile asimptot arası uzaklık: <b>${N.f(d(P.xmax * 0.95), 4)}</b>`);
      }
      S.read(`<b>${ADIM[k]}</b> — ` + notes.join(" · "));
    };
    S.draw();
  };
})();
