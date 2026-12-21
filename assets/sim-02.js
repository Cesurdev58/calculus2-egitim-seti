/* Bölüm 2 · Ortalama Değer Teoremi ve monotonluk */
(function () {
  const { Plot, C, shell, N, SIMS } = CS;
  const cbrt = Math.cbrt;

  // f'(x) - m = 0 köklerini (a,b) içinde tarayarak bul
  function roots(h, a, b, n = 2000) {
    const r = []; let px = a, pv = h(a);
    for (let i = 1; i <= n; i++) {
      const x = a + (b - a) * i / n, v = h(x);
      if (isFinite(v) && isFinite(pv) && pv * v <= 0 && !(pv === 0 && r.length && Math.abs(r[r.length - 1] - px) < 1e-6)) {
        let lo = px, hi = x; for (let k = 0; k < 50; k++) { const m = (lo + hi) / 2; (h(lo) * h(m) <= 0) ? hi = m : lo = m; }
        const z = (lo + hi) / 2; if (z > a + 1e-6 && z < b - 1e-6 && (!r.length || Math.abs(z - r[r.length - 1]) > 1e-4)) r.push(z);
      }
      px = x; pv = v;
    }
    return r;
  }

  const MF = {
    k: { ad: "x³ − x (Örnek B)", f: x => x ** 3 - x, d: x => 3 * x * x - 1, v: [-2.2, 2.6, -5, 8], ab: [0, 2] },
    s: { ad: "√x", f: x => x >= 0 ? Math.sqrt(x) : NaN, d: x => 0.5 / Math.sqrt(x), v: [-0.5, 6.5, -0.6, 2.8], ab: [0, 4] },
    t: { ad: "sin x + x/3", f: x => Math.sin(x) + x / 3, d: x => Math.cos(x) + 1 / 3, v: [-0.5, 9.5, -1, 4.2], ab: [0.5, 8] },
    m: { ad: "|x| (şart bozuk!)", f: x => Math.abs(x), d: x => x > 0 ? 1 : x < 0 ? -1 : NaN, v: [-2, 2, -0.5, 2.2], ab: [-1, 1] },
  };
  SIMS["ort-deger"] = function (el) {
    const S = shell(el, { title: "Ortalama Değer Teoremi: teğet kirişe paralel", w: 720, h: 380, xmin: -2.2, xmax: 2.6, ymin: -5, ymax: 8,
      hint: "a ve b'yi değiştir. Turuncu: kiriş. Yeşil: kirişe paralel teğet(ler), c noktalarında. |x| seçeneğinde türevlenebilme şartı bozulduğu için c bulunamayabilir." });
    const sel = S.select("fn", "Fonksiyon:", Object.entries(MF).map(([k, v]) => [k, v.ad]));
    const sa = S.slider("a", "a =", -2.2, 2.6, 0.01, 0), sb = S.slider("b", "b =", -2.2, 2.6, 0.01, 2);
    S.check("g", "uzaklık fonksiyonu g(x)", false);
    sel.addEventListener("change", () => {
      const F = MF[S.vals.fn];
      [[sa, F.ab[0], "a"], [sb, F.ab[1], "b"]].forEach(([s, v, k]) => { s.min = F.v[0]; s.max = F.v[1]; s.value = v; s.dispatchEvent(new Event("input")); });
    });
    S.draw = () => {
      const F = MF[S.vals.fn], P = S.P;
      let a = Math.min(S.vals.a, S.vals.b), b = Math.max(S.vals.a, S.vals.b);
      if (S.vals.fn === "s") a = Math.max(a, 0);
      P.view(...F.v).clear().axes();
      P.fn(F.f, { color: "#b8c4dc", width: 1.6 }); P.fn(F.f, { from: a, to: b });
      if (b - a < 0.02) { S.read("a ile b'yi ayır."); return; }
      const fa = F.f(a), fb = F.f(b), m = (fb - fa) / (b - a);
      P.line(a, fa, b, fb, { color: C.orange, width: 2.2 });
      P.point(a, fa, { color: C.orange }); P.point(b, fb, { color: C.orange });
      if (S.vals.g) P.fn(x => F.f(x) - fa - m * (x - a), { from: a, to: b, color: C.purple, dash: [5, 4], width: 2 });
      const cs = roots(x => F.d(x) - m, a, b);
      cs.forEach(c => { P.tangent(c, F.f(c), m, { color: C.green, width: 1.6, dash: [7, 5] }); P.point(c, F.f(c), { color: C.green, label: "c" }); });
      S.read(`Kirişin eğimi $\\dfrac{f(b)-f(a)}{b-a}=${N.f(m, 4)}$. ` + (cs.length
        ? `Bu eğime sahip teğet: ${cs.map(c => `$c=${N.f(c, 4)}$ ($f'(c)=${N.f(F.d(c), 4)}$)`).join(", ")}.`
        : `<b style="color:${C.red}">Aralıkta $f'(c)$ bu değere eşit olmuyor.</b> ${S.vals.fn === "m" ? "Çünkü $|x|$, $x=0$'da türevli değil: teoremin şartı sağlanmıyor." : ""}`));
    };
    S.draw();
  };

  // ---- İşaret tablosu: f ve f' birlikte ----
  const TF = {
    e4: { ad: "x⁴ − 4x³ + 10 (Örnek 4)", f: x => x ** 4 - 4 * x ** 3 + 10, d: x => 4 * x * x * (x - 3), crit: [0, 3], v: [-1.6, 4.6, -24, 22] },
    e5: { ad: "x^(2/3)(x − 5) (Örnek 5)", f: x => cbrt(x * x) * (x - 5), d: x => 5 * (x - 2) / (3 * cbrt(x)), crit: [0, 2], v: [-2.5, 6.5, -7, 4] },
    e6: { ad: "x/(x² + 1) (Örnek 6)", f: x => x / (x * x + 1), d: x => (1 - x * x) / (x * x + 1) ** 2, crit: [-1, 1], v: [-5, 5, -0.8, 0.8] },
    h3: { ad: "x^(1/3)(x + 4) (Alıştırma 2.3)", f: x => cbrt(x) * (x + 4), d: x => 4 * (x + 1) / (3 * cbrt(x * x)), crit: [-1, 0], v: [-4.5, 2.5, -4, 8] },
    h4: { ad: "x² e^(−x) (Alıştırma 2.4)", f: x => x * x * Math.exp(-x), d: x => x * (2 - x) * Math.exp(-x), crit: [0, 2], v: [-1.2, 7, -0.3, 1.4] },
  };
  SIMS["isaret-tablosu"] = function (el) {
    const S = shell(el, { title: "İşaret tablosu ve birinci türev testi", w: 720, h: 420, xmin: -1.6, xmax: 4.6, ymin: -24, ymax: 22,
      pad: { l: 46, r: 16, t: 16, b: 96 },
      hint: "Eğri, artan olduğu yerde yeşil, azalan olduğu yerde kırmızı. Alttaki şerit f′'nin işareti. Fareyle eğrinin üstünde sürükleyerek teğeti gezdir." });
    S.select("fn", "Fonksiyon:", Object.entries(TF).map(([k, v]) => [k, v.ad]));
    let xs = null;
    S.onDrag(x => { xs = x; S.draw(); });
    S.draw = () => {
      const F = TF[S.vals.fn], P = S.P, g = P.g;
      P.view(...F.v).clear().axes();
      const seg = [F.v[0], ...F.crit, F.v[1]];
      for (let i = 0; i < seg.length - 1; i++) {
        const mid = (seg[i] + seg[i + 1]) / 2, s = F.d(mid);
        P.fn(F.f, { from: seg[i] + 1e-6, to: seg[i + 1] - 1e-6, color: s > 0 ? C.green : C.red, width: 2.8 });
      }
      F.crit.forEach(c => { P.vline(c); P.point(c, F.f(c), { color: C.ink }); });
      // işaret şeridi
      const y0 = P.H - 60, h = 26;
      g.font = "600 13px Avenir Next, Helvetica"; g.textBaseline = "middle"; g.textAlign = "right"; g.fillStyle = C.ink; g.fillText("f′:", P.pad.l - 6, y0 + h / 2);
      g.fillText("f:", P.pad.l - 6, y0 + h + 16);
      for (let i = 0; i < seg.length - 1; i++) {
        const x1 = P.X(seg[i]), x2 = P.X(seg[i + 1]), s = F.d((seg[i] + seg[i + 1]) / 2) > 0;
        g.fillStyle = s ? "rgba(29,122,74,.16)" : "rgba(192,57,43,.14)"; g.fillRect(x1, y0, x2 - x1, h);
        g.fillStyle = s ? C.green : C.red; g.textAlign = "center"; g.font = "700 16px Avenir Next, Helvetica";
        g.fillText(s ? "+" : "−", (x1 + x2) / 2, y0 + h / 2); g.font = "600 15px Avenir Next, Helvetica"; g.fillText(s ? "↗ artan" : "↘ azalan", (x1 + x2) / 2, y0 + h + 16);
      }
      F.crit.forEach(c => { g.strokeStyle = C.ink; g.lineWidth = 1.5; g.beginPath(); g.moveTo(P.X(c), y0 - 4); g.lineTo(P.X(c), y0 + h + 4); g.stroke();
        g.fillStyle = C.ink; g.font = "12px Avenir Next"; g.textAlign = "center"; g.fillText(Plot.fmt(c), P.X(c), y0 - 12); });
      // sürüklenen teğet
      let msg = F.crit.map(c => {
        const l = F.d(c - 1e-3) > 0, r = F.d(c + 1e-3) > 0;
        const t = l === r ? "işaret değişmiyor ⇒ <b>ekstremum yok</b>" : (!l && r ? "$-\\to+$ ⇒ <b>yerel minimum</b>" : "$+\\to-$ ⇒ <b>yerel maksimum</b>");
        return `$x=${N.f(c)}$: ${t} ($f=${N.f(F.f(c), 3)}$)`;
      }).join(" · ");
      if (xs !== null && xs > F.v[0] && xs < F.v[1]) {
        const y = F.f(xs), m = F.d(xs);
        if (isFinite(m)) { P.tangent(xs, y, m, { color: C.blue, width: 1.4 }); P.point(xs, y, { color: C.blue }); msg += `<br>Teğet: $x=${N.f(xs, 2)}$, eğim $f'=${N.f(m, 3)}$`; }
      }
      S.read(msg);
    };
    S.draw();
  };
})();
