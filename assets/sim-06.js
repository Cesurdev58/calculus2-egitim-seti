/* Bölüm 6 · Ters türev ailesi */
(function () {
  const { Plot, C, shell, N, SIMS } = CS;
  const TF = {
    x: { ad: "f(x) = x  →  F = x²/2 + C", f: x => x, F: x => x * x / 2, v: [-3, 3, -4, 6] },
    c: { ad: "f(x) = cos x  →  F = sin x + C", f: x => Math.cos(x), F: x => Math.sin(x), v: [-6.3, 6.3, -4, 4] },
    q: { ad: "i(t) = 6t² + 4cos t  →  q = 2t³ + 4 sin t + C", f: x => 6 * x * x + 4 * Math.cos(x), F: x => 2 * x ** 3 + 4 * Math.sin(x), v: [-1.6, 1.6, -12, 14] },
    r: { ad: "f(x) = 1/x  →  F = ln|x| + C", f: x => 1 / x, F: x => Math.log(Math.abs(x)), v: [-4, 4, -4, 4] },
  };
  SIMS["ters-turev"] = function (el) {
    const S = shell(el, { title: "Ters türev ailesi: F(x) + C", w: 720, h: 390, xmin: -3, xmax: 3, ymin: -4, ymax: 6,
      hint: "Kısa gri çizgiler her noktadaki eğimi (f'nin değerini) gösterir. C'yi değiştirince eğri yukarı-aşağı kayar ama eğimler aynı kalır. Dikey çizginin kestiği her eğride teğetler paralel." });
    S.select("fn", "f:", Object.entries(TF).map(([k, v]) => [k, v.ad]));
    S.slider("C", "C =", -4, 4, 0.1, 0);
    S.slider("x0", "x₀ =", -3, 3, 0.01, 1);
    S.ctl.querySelector("select").addEventListener("change", () => { const F = TF[S.vals.fn]; const s = S.ctl.querySelectorAll("input")[1]; s.min = F.v[0]; s.max = F.v[1]; S.draw(); });
    S.draw = () => {
      const F = TF[S.vals.fn], P = S.P, g = P.g;
      P.view(...F.v).clear().axes();
      // eğim alanı
      const nx = 26, ny = 16;
      g.strokeStyle = "#b9c2d3"; g.lineWidth = 1.2;
      for (let i = 0; i <= nx; i++) for (let j = 0; j <= ny; j++) {
        const x = F.v[0] + (F.v[1] - F.v[0]) * i / nx, y = F.v[2] + (F.v[3] - F.v[2]) * j / ny, m = F.f(x);
        if (!isFinite(m)) continue;
        const dxp = 1, dyp = -m * (P.H / (F.v[3] - F.v[2])) / (P.W / (F.v[1] - F.v[0]));
        const L = 9 / Math.hypot(dxp, dyp);
        g.beginPath(); g.moveTo(P.X(x) - dxp * L, P.Y(y) - dyp * L); g.lineTo(P.X(x) + dxp * L, P.Y(y) + dyp * L); g.stroke();
      }
      for (let c = -4; c <= 4; c++) P.fn(x => F.F(x) + c, { color: "rgba(31,95,191,.22)", width: 1.3, n: 600 });
      P.fn(x => F.F(x) + S.vals.C, { color: C.blue, width: 3, n: 900 });
      const x0 = S.vals.x0;
      if (isFinite(F.f(x0))) {
        P.vline(x0);
        for (let c = -4; c <= 4; c++) {
          const y = F.F(x0) + c; if (y < F.v[2] || y > F.v[3]) continue;
          const m = F.f(x0), h = (F.v[1] - F.v[0]) * 0.05;
          P.line(x0 - h, y - m * h, x0 + h, y + m * h, { color: C.orange, width: 2 });
        }
        P.point(x0, F.F(x0) + S.vals.C, { color: C.red });
      }
      S.read(`Seçili eğri: $F(x)+C$, $C=${N.f(S.vals.C, 1)}$. $x_0=${N.f(x0, 2)}$'da <b>bütün</b> eğrilerin eğimi aynı: $f(x_0)=${N.f(F.f(x0), 3)}$. ${S.vals.fn === "q" ? "Burada $C=q(0)$: kondansatörün başlangıç yükü." : "Türev alınca $C$ kaybolur; integral alınca geri eklenir."}`);
    };
    S.draw();
  };
})();
