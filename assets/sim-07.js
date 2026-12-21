/* Bölüm 7 · Değişken değiştirme: iki dünyada aynı alan */
(function () {
  const { Plot, C, shell, N, SIMS } = CS;
  const UF = {
    c: { ad: "∫ 2x·cos(x²) dx,  u = x²", f: x => 2 * x * Math.cos(x * x), g: x => x * x, fu: u => Math.cos(u), xr: [0, 2.2, -4.5, 4.5], ur: [0, 4.9, -1.2, 1.2], uad: "cos u" },
    p: { ad: "∫ (x² − 3)⁴·2x dx,  u = x² − 3", f: x => (x * x - 3) ** 4 * 2 * x, g: x => x * x - 3, fu: u => u ** 4, xr: [0, 2, -10, 25], ur: [-3.2, 1.2, -5, 85], uad: "u⁴" },
    e: { ad: "∫ x·e^(x²) dx,  u = x²  (½ ∫ eᵘ du)", f: x => x * Math.exp(x * x), g: x => x * x, fu: u => Math.exp(u) / 2, xr: [0, 1.6, -0.5, 25], ur: [0, 2.6, -0.5, 7], uad: "½ eᵘ" },
  };
  SIMS["u-donusum"] = function (el) {
    const S = shell(el, { title: "Değişken değiştirme: alan iki dünyada aynı", w: 720, h: 340, xmin: 0, xmax: 1, ymin: 0, ymax: 1,
      pad: { l: 40, r: 380, t: 26, b: 30 },
      hint: "Solda x-dünyasında f(g(x))·g′(x), sağda u-dünyasında f(u). b'yi değiştir: x ∈ [a, b] aralığı u ∈ [g(a), g(b)] aralığına gider ve gölgeli alanlar her zaman eşit." });
    const P2 = new Plot(S.cv, { w: 720, h: 340, xmin: 0, xmax: 1, ymin: 0, ymax: 1, pad: { l: 400, r: 16, t: 26, b: 30 } });
    S.P = new Plot(S.cv, { w: 720, h: 340, xmin: 0, xmax: 1, ymin: 0, ymax: 1, pad: { l: 40, r: 380, t: 26, b: 30 } });
    P2.g = S.P.g;
    S.select("fn", "İntegral:", Object.entries(UF).map(([k, v]) => [k, v.ad]));
    S.slider("a", "a =", 0, 2.2, 0.01, 0.4);
    S.slider("b", "b =", 0, 2.2, 0.01, 1.5);
    S.draw = () => {
      const F = UF[S.vals.fn], P = S.P;
      const a = Math.min(Math.max(S.vals.a, F.xr[0]), F.xr[1]), b = Math.min(Math.max(S.vals.b, F.xr[0]), F.xr[1]);
      P.view(...F.xr).clear().axes();
      P.fill(F.f, null, a, b, C.fillBlue); P.fn(F.f);
      P.label(48, 6, "x-dünyası: f(g(x))·g′(x)", { bold: true, color: C.blue });
      P2.view(...F.ur).axes();
      const ua = F.g(a), ub = F.g(b);
      P2.fill(F.fu, null, ua, ub, C.fillOrange); P2.fn(F.fu, { color: C.orange });
      P2.label(408, 6, "u-dünyası: " + F.uad, { bold: true, color: C.orange });
      const g = P.g; g.strokeStyle = "#dfe3ea"; g.lineWidth = 1; g.beginPath(); g.moveTo(360, 20); g.lineTo(360, 320); g.stroke();
      const I1 = N.simpson(F.f, a, b), I2 = N.simpson(F.fu, ua, ub);
      S.read(`$\\int_{${N.f(a, 2)}}^{${N.f(b, 2)}}f(g(x))g'(x)\\,dx=${N.f(I1, 4)}$ &nbsp;&nbsp; $\\int_{${N.f(ua, 2)}}^{${N.f(ub, 2)}}f(u)\\,du=${N.f(I2, 4)}$ — sınırlar $u=g(x)$ ile çevrildi.`);
    };
    S.draw();
  };
})();
