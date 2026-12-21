/* Bölüm 14 · Basit kesirler: parçaların toplamı = orijinal */
(function () {
  const { Plot, C, shell, N, SIMS } = CS;
  const BK = {
    e1: { ad: "4/(x² − 1) = 2/(x−1) − 2/(x+1)", f: x => 4 / (x * x - 1), p: [[x => 2 / (x - 1), "2/(x − 1)"], [x => -2 / (x + 1), "−2/(x + 1)"]], v: [-4, 4, -8, 8] },
    e5: { ad: "(5x²−17x+15)/((x−1)(x−2)²)", f: x => (5 * x * x - 17 * x + 15) / ((x - 1) * (x - 2) ** 2), p: [[x => 3 / (x - 1), "3/(x − 1)"], [x => 2 / (x - 2), "2/(x − 2)"], [x => 1 / (x - 2) ** 2, "1/(x − 2)²"]], v: [-2, 5, -10, 14] },
    e6: { ad: "(3x²+7)/((x+1)(x²+4))", f: x => (3 * x * x + 7) / ((x + 1) * (x * x + 4)), p: [[x => 2 / (x + 1), "2/(x + 1)"], [x => (x - 1) / (x * x + 4), "(x − 1)/(x² + 4)"]], v: [-5, 5, -8, 8] },
    e10: { ad: "(x³−2)/(x²−x−2) = x+1 + 2/(x−2) + 1/(x+1)", f: x => (x ** 3 - 2) / (x * x - x - 2), p: [[x => x + 1, "x + 1 (bölüm)"], [x => 2 / (x - 2), "2/(x − 2)"], [x => 1 / (x + 1), "1/(x + 1)"]], v: [-4, 5, -10, 14] },
  };
  const COL = [C.orange, C.green, C.purple];
  SIMS["basit-kesir"] = function (el) {
    const S = shell(el, { title: "Parçaların toplamı orijinal kesre eşit", w: 720, h: 380, xmin: -4, xmax: 4, ymin: -8, ymax: 8,
      hint: "Kesikli renkli eğriler basit kesirler; kalın mavi eğri orijinal fonksiyon. 'Toplamı göster' işaretliyken siyah noktalar parçaların toplamını gösteriyor: mavi eğrinin tam üstüne düşüyorlar." });
    S.select("fn", "Kesir:", Object.entries(BK).map(([k, v]) => [k, v.ad]));
    S.check("top", "toplamı göster", true);
    S.slider("x", "x =", -4, 5, 0.01, 0.5);
    S.draw = () => {
      const F = BK[S.vals.fn], P = S.P;
      P.view(...F.v).clear().axes();
      F.p.forEach(([g], i) => P.fn(g, { color: COL[i], dash: [6, 4], width: 1.8, n: 1600 }));
      P.fn(F.f, { width: 3, n: 1600 });
      const sum = x => F.p.reduce((s, [g]) => s + g(x), 0);
      if (S.vals.top) for (let i = 0; i <= 60; i++) { const x = F.v[0] + (F.v[1] - F.v[0]) * i / 60, y = sum(x); if (Math.abs(y) < 50) P.point(x, y, { r: 2.6, color: C.ink }); }
      const x0 = Math.min(Math.max(S.vals.x, F.v[0]), F.v[1]);
      P.vline(x0);
      const parts = F.p.map(([g, ad], i) => `<span style="color:${COL[i]}">${ad} = ${N.f(g(x0), 4)}</span>`).join(" + ");
      S.read(`$x=${N.f(x0, 2)}$: ${parts} = <b>${N.f(sum(x0), 4)}</b> &nbsp; ve &nbsp; orijinal $f(x)=${N.f(F.f(x0), 4)}$`);
    };
    S.draw();
  };
})();
