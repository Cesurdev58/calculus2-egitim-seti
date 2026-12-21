/* Bölüm 15-16 · Kökü yok eden dönüşüm ve Weierstrass çemberi */
(function () {
  const { Plot, C, shell, N, SIMS } = CS;
  const KD = {
    e3: { ad: "∫ dx/(1+√x),  u = √x", f: x => 1 / (1 + Math.sqrt(x)), g: x => Math.sqrt(x), fu: u => 2 * u / (1 + u), xr: [0, 9, -0.1, 1.1], ur: [0, 3.2, -0.1, 1.6], uad: "2u/(1+u)" },
    e4: { ad: "∫ dx/(x√(x−1)),  u = √(x−1)", f: x => 1 / (x * Math.sqrt(x - 1)), g: x => Math.sqrt(x - 1), fu: u => 2 / (u * u + 1), xr: [1, 6, -0.1, 3], ur: [0, 2.4, -0.1, 2.2], uad: "2/(u²+1)" },
    e1: { ad: "∫ x/√(2x−5) dx,  u = √(2x−5)", f: x => x / Math.sqrt(2 * x - 5), g: x => Math.sqrt(2 * x - 5), fu: u => (u * u + 5) / 2, xr: [2.5, 8, -0.2, 6], ur: [0, 3.5, -0.2, 9], uad: "(u²+5)/2" },
  };
  SIMS["kok-donusum"] = function (el) {
    const S = shell(el, { title: "Kök kaybolur: x-dünyasında köklü, u-dünyasında rasyonel", w: 720, h: 330, xmin: 0, xmax: 1, ymin: 0, ymax: 1, pad: { l: 40, r: 380, t: 26, b: 30 },
      hint: "Solda köklü integrand, sağda dönüşümden sonraki rasyonel integrand. Sınırlar u = kök ile çevriliyor; gölgeli alanlar eşit." });
    const P2 = new Plot(S.cv, { w: 720, h: 330, xmin: 0, xmax: 1, ymin: 0, ymax: 1, pad: { l: 400, r: 16, t: 26, b: 30 } });
    S.P = new Plot(S.cv, { w: 720, h: 330, xmin: 0, xmax: 1, ymin: 0, ymax: 1, pad: { l: 40, r: 380, t: 26, b: 30 } }); P2.g = S.P.g;
    S.select("fn", "İntegral:", Object.entries(KD).map(([k, v]) => [k, v.ad]));
    S.slider("t", "aralığın sonu (oran):", 0.15, 1, 0.01, 0.7, v => "%" + Math.round(v * 100));
    S.draw = () => {
      const F = KD[S.vals.fn], P = S.P, a = F.xr[0] + 0.02 * (F.xr[1] - F.xr[0]), b = F.xr[0] + S.vals.t * (F.xr[1] - F.xr[0]);
      P.view(...F.xr).clear().axes(); P.fill(F.f, null, a, b, C.fillBlue); P.fn(F.f);
      P.label(48, 6, "x-dünyası (köklü)", { bold: true, color: C.blue });
      P2.view(...F.ur).axes(); P2.fill(F.fu, null, F.g(a), F.g(b), C.fillOrange); P2.fn(F.fu, { color: C.orange });
      P2.label(408, 6, "u-dünyası: " + F.uad, { bold: true, color: C.orange });
      S.read(`$\\int_{${N.f(a, 2)}}^{${N.f(b, 2)}}=${N.f(N.simpson(F.f, a, b, 4000), 4)}$ &nbsp;·&nbsp; $\\int_{${N.f(F.g(a), 2)}}^{${N.f(F.g(b), 2)}}=${N.f(N.simpson(F.fu, F.g(a), F.g(b)), 4)}$`);
    };
    S.draw();
  };

  SIMS["weierstrass"] = function (el) {
    const S = shell(el, { title: "u = tan(x/2): çember üzerindeki nokta, y-ekseninde bir sayı", w: 720, h: 380, xmin: -3.0, xmax: 3.1, ymin: -1.5, ymax: 1.6,
      hint: "x açısını değiştir. (−1, 0) noktasından çember üzerindeki P noktasına çizilen doğru, y-eksenini tam u = tan(x/2) yüksekliğinde keser (çevre açı, merkez açının yarısıdır). Böylece her açı bir u sayısına, her u bir açıya karşılık gelir." });
    S.slider("x", "x =", -3.0, 3.0, 0.01, 1.1, v => N.f(v, 2) + " rad");
    S.draw = () => {
      const P = S.P, x = S.vals.x, u = Math.tan(x / 2), cx = Math.cos(x), sx = Math.sin(x);
      P.clear().axes({ xstep: 0.5, ystep: 0.5 });
      P.param(Math.cos, Math.sin, 0, 2 * Math.PI, { color: C.mute, width: 1.6 });
      P.line(0, 0, cx, sx, { color: C.blue, width: 2 });
      P.line(-1, 0, cx, sx, { color: C.orange, width: 2 });
      P.line(-1, 0, 0, u, { color: C.orange, width: 2, dash: [5, 4] });
      P.line(cx, 0, cx, sx, { color: C.green, dash: [4, 4], width: 1.5 });
      P.point(-1, 0, { color: C.ink, label: "(−1, 0)", lo: { dx: -48, dy: 18 } });
      P.point(cx, sx, { color: C.blue, label: "P = (cos x, sin x)" });
      P.point(0, u, { color: C.orange, label: "u = tan(x/2)", lo: { dx: 8, dy: -6 } });
      const g = P.g; g.strokeStyle = C.red; g.lineWidth = 1.6; g.beginPath(); g.arc(P.X(0), P.Y(0), 24, -Math.max(0, x) , -Math.min(0, x), false); g.stroke();
      const sU = 2 * u / (1 + u * u), cU = (1 - u * u) / (1 + u * u);
      S.read(`$u=${N.f(u, 4)}$ &nbsp;·&nbsp; $\\dfrac{2u}{1+u^2}=${N.f(sU, 4)}=\\sin x$ ✓ &nbsp;·&nbsp; $\\dfrac{1-u^2}{1+u^2}=${N.f(cU, 4)}=\\cos x$ ✓ ${Math.abs(x) > 2.9 ? "· x → ±π iken u → ±∞ (doğru y-eksenine paralelleşiyor)" : ""}`);
    };
    S.draw();
  };
})();
