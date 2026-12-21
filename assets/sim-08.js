/* Bölüm 8 · Riemann toplamları ve alan fonksiyonu */
(function () {
  const { Plot, C, shell, N, SIMS } = CS;
  const RF = {
    a: { ad: "x² + 1, [0, 2] (Örnek 1)", f: x => x * x + 1, a: 0, b: 2, I: 14 / 3, v: [-0.2, 2.2, -0.3, 5.5] },
    b: { ad: "x², [0, 1]", f: x => x * x, a: 0, b: 1, I: 1 / 3, v: [-0.1, 1.1, -0.1, 1.1] },
    c: { ad: "1/x, [1, 3] (Alıştırma 8.1)", f: x => 1 / x, a: 1, b: 3, I: Math.log(3), v: [0.8, 3.2, -0.1, 1.15] },
    d: { ad: "x − 1, [0, 3] (işaret değişiyor)", f: x => x - 1, a: 0, b: 3, I: 1.5, v: [-0.2, 3.2, -1.3, 2.3] },
    e: { ad: "sin x, [0, π]", f: x => Math.sin(x), a: 0, b: Math.PI, I: 2, v: [-0.2, 3.35, -0.2, 1.15] },
  };
  SIMS["riemann"] = function (el) {
    const S = shell(el, { title: "Riemann toplamları", w: 720, h: 380, xmin: 0, xmax: 2, ymin: 0, ymax: 5,
      hint: "Dikdörtgen sayısını (n) artır: üç yöntem de aynı sayıya, belirli integrale yaklaşır. Eksenin altındaki dikdörtgenler kırmızı (negatif katkı)." });
    S.select("fn", "f:", Object.entries(RF).map(([k, v]) => [k, v.ad]));
    S.select("y", "Yükseklik:", [["L", "sol uç (Lₙ)"], ["R", "sağ uç (Rₙ)"], ["M", "orta nokta (Mₙ)"]]);
    S.slider("n", "n =", 1, 100, 1, 4, v => String(v));
    S.draw = () => {
      const F = RF[S.vals.fn], P = S.P, n = S.vals.n, dx = (F.b - F.a) / n;
      P.view(...F.v).clear().axes();
      let sum = 0;
      for (let k = 0; k < n; k++) {
        const xl = F.a + k * dx, xs = S.vals.y === "L" ? xl : S.vals.y === "R" ? xl + dx : xl + dx / 2, h = F.f(xs);
        sum += h * dx;
        P.rect(xl, 0, xl + dx, h, h >= 0 ? { fill: "rgba(201,151,0,.30)", stroke: "#a88000", width: n > 40 ? 0.4 : 1 } : { fill: "rgba(192,57,43,.25)", stroke: C.red, width: n > 40 ? 0.4 : 1 });
        if (n <= 12) P.point(xs, h, { r: 3.5, color: C.ink });
      }
      P.fn(F.f, { width: 2.6 });
      const err = sum - F.I;
      S.read(`$${S.vals.y}_{${n}}=\\sum f(x_k^*)\\,\\Delta x=${N.f(sum, 5)}$ &nbsp; ($\\Delta x=${N.f(dx, 4)}$) · gerçek değer $\\int=${N.f(F.I, 5)}$ · hata ${err >= 0 ? "+" : ""}${N.f(err, 5)}`);
    };
    S.draw();
  };

  SIMS["alan-fonksiyonu"] = function (el) {
    const f = t => 0.6 + Math.sin(1.6 * t) * 0.9 + 0.15 * t;
    const A = x => N.simpson(f, 0, x, 400);
    const S = shell(el, { title: "Temel Teorem: alan fonksiyonunun türevi f'dir", w: 720, h: 460, xmin: 0, xmax: 6, ymin: -0.6, ymax: 2.7,
      pad: { l: 46, r: 16, t: 14, b: 250 },
      hint: "x'i kaydır (ya da grafikte sürükle). Üstte gölgeli alan A(x); altta A(x)'in grafiği. Alttaki eğrinin x'teki eğimi (turuncu teğet), üstteki eğrinin x'teki yüksekliğine eşit." });
    const P2 = new Plot(S.cv, { w: 720, h: 460, xmin: 0, xmax: 6, ymin: -0.3, ymax: 8, pad: { l: 46, r: 16, t: 240, b: 26 } });
    S.P = new Plot(S.cv, { w: 720, h: 460, xmin: 0, xmax: 6, ymin: -0.6, ymax: 2.7, pad: { l: 46, r: 16, t: 14, b: 250 } });
    P2.g = S.P.g;
    const sx = S.slider("x", "x =", 0, 6, 0.01, 2.5);
    S.onDrag(x => { sx.value = x; sx.dispatchEvent(new Event("input")); });
    S.draw = () => {
      const P = S.P, x = S.vals.x;
      P.clear().axes({ ylabel: "f(t)", ystep: 0.5 });
      P.fill(f, null, 0, x, C.fillBlue); P.fn(f);
      P.line(x, 0, x, f(x), { color: C.red, width: 2.5 }); P.point(x, f(x), { color: C.red });
      P2.axes({ ylabel: "A(x)" });
      P2.fn(A, { color: "#b8c4dc", width: 1.6, n: 200 }); P2.fn(A, { to: x, color: C.blue, n: 200 });
      const ax = A(x); P2.tangent(x, ax, f(x), { color: C.orange, width: 1.6, dash: [6, 4] }); P2.point(x, ax, { color: C.blue });
      S.read(`$A(x)=\\int_0^x f(t)\\,dt=${N.f(ax, 4)}$ &nbsp;·&nbsp; $A$'nın eğimi $A'(x)\\approx${N.f(N.d(A, x, 1e-3), 4)}$ &nbsp;=&nbsp; $f(x)=${N.f(f(x), 4)}$ (kırmızı çizginin boyu)`);
    };
    S.draw();
  };
})();
