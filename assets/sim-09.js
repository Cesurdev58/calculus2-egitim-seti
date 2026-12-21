/* Bölüm 9 · İki eğri arası alan */
(function () {
  const { Plot, C, shell, N, SIMS } = CS;
  const IE = {
    e6: { ad: "y = x² − 6 ve y = x (Örnek 6)", f: x => x * x - 6, g: x => x, a: -2, b: 3, cut: [], v: [-3.5, 4.5, -7, 5], A: 125 / 6 },
    e8: { ad: "y = x³ − 2x ve y = −x (Örnek 8)", f: x => x ** 3 - 2 * x, g: x => -x, a: -1, b: 1, cut: [0], v: [-1.8, 1.8, -1.6, 1.6], A: 0.5 },
    e7: { ad: "y = x, y = 1/x, x = 2 (Örnek 7)", f: x => x, g: x => 1 / x, a: 1, b: 2, cut: [], v: [0, 2.6, -0.2, 2.6], A: 1.5 - Math.log(2) },
    h3: { ad: "y = sin x ve y = cos x, [0, π/2] (Alıştırma 9.3)", f: x => Math.sin(x), g: x => Math.cos(x), a: 0, b: Math.PI / 2, cut: [Math.PI / 4], v: [-0.2, 1.8, -0.2, 1.2], A: 2 * Math.SQRT2 - 2 },
    s: { ad: "y = sin x ve x-ekseni, [−π, π]", f: x => Math.sin(x), g: x => 0, a: -Math.PI, b: Math.PI, cut: [0], v: [-3.4, 3.4, -1.3, 1.3], A: 4 },
  };
  SIMS["iki-egri"] = function (el) {
    const S = shell(el, { title: "İki eğri arasındaki alan: üst − alt", w: 720, h: 380, xmin: -3.5, xmax: 4.5, ymin: -7, ymax: 5,
      hint: "Şeritler üstteki eğrinin rengini alır. Kesişim noktasında renk değişiyorsa integral orada bölünmeli. Alttaki sayılar: doğru alan ile bölmeden alınan (yanlış) integral." });
    S.select("fn", "Bölge:", Object.entries(IE).map(([k, v]) => [k, v.ad]));
    S.slider("n", "Şerit sayısı:", 4, 80, 1, 20, v => String(v));
    S.draw = () => {
      const F = IE[S.vals.fn], P = S.P, n = S.vals.n, dx = (F.b - F.a) / n;
      P.view(...F.v).clear().axes();
      for (let k = 0; k < n; k++) {
        const xm = F.a + (k + 0.5) * dx, top = Math.max(F.f(xm), F.g(xm)), bot = Math.min(F.f(xm), F.g(xm));
        const fTop = F.f(xm) >= F.g(xm);
        P.rect(F.a + k * dx, bot, F.a + (k + 1) * dx, top, { fill: fTop ? "rgba(31,95,191,.22)" : "rgba(217,130,43,.28)", stroke: fTop ? C.blue : C.orange, width: 0.6 });
      }
      P.fn(F.f, { color: C.blue }); P.fn(F.g, { color: C.orange });
      F.cut.forEach(c => { P.vline(c, { color: C.red }); P.point(c, F.f(c), { color: C.red, label: "kesişim" }); });
      const wrong = N.simpson(x => F.f(x) - F.g(x), F.a, F.b);
      let sum = 0; for (let k = 0; k < n; k++) { const xm = F.a + (k + 0.5) * dx; sum += Math.abs(F.f(xm) - F.g(xm)) * dx; }
      S.read(`Şeritlerin toplamı $\\approx${N.f(sum, 4)}$ → gerçek alan $${N.f(F.A, 4)}$. ${F.cut.length ? `Bölmeden $\\int_a^b(f-g)\\,dx=${N.f(wrong, 4)}$ çıkıyor: <b style="color:${C.red}">yanlış</b>, çünkü üstteki eğri değişiyor.` : `Üstteki eğri hiç değişmiyor: tek integral yeterli.`}`);
    };
    S.draw();
  };
})();
