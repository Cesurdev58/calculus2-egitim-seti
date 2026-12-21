/* Bölüm 11 · Yarım açı: kuvvet düşürme ve ortalama */
(function () {
  const { Plot, C, shell, N, SIMS } = CS;
  const s = Math.sin, c = Math.cos;
  const TF = {
    s2: { ad: "sin²x = (1 − cos 2x)/2", f: x => s(x) ** 2, F: x => x / 2 - s(2 * x) / 4, m: 0.5, parts: [x => 0.5, x => -c(2 * x) / 2] },
    s4: { ad: "sin⁴x = 3/8 − cos 2x/2 + cos 4x/8", f: x => s(x) ** 4, F: x => 3 * x / 8 - s(2 * x) / 4 + s(4 * x) / 32, m: 3 / 8, parts: [x => 3 / 8, x => -c(2 * x) / 2, x => c(4 * x) / 8] },
    sc: { ad: "sin²x·cos²x = (1 − cos 4x)/8", f: x => (s(x) * c(x)) ** 2, F: x => x / 8 - s(4 * x) / 32, m: 1 / 8, parts: [x => 1 / 8, x => -c(4 * x) / 8] },
  };
  SIMS["trig-ortalama"] = function (el) {
    const S = shell(el, { title: "Kuvvet düşürme: bir kare, sabit + kosinüsler", w: 720, h: 360, xmin: 0, xmax: 2 * Math.PI, ymin: -0.6, ymax: 1.15,
      hint: "Mavi: fonksiyon. Kesikli: yarım açıyla ortaya çıkan parçalar (bir sabit ve kosinüsler). Kosinüslerin bir periyottaki ortalaması 0 olduğu için integral uzun vadede yalnızca sabit terimden gelir." });
    S.select("fn", "Fonksiyon:", Object.entries(TF).map(([k, v]) => [k, v.ad]));
    S.slider("b", "b =", 0.1, 2 * Math.PI, 0.01, Math.PI);
    S.draw = () => {
      const F = TF[S.vals.fn], P = S.P, b = S.vals.b;
      P.clear().axes({ pi: true, xstep: Math.PI / 2 });
      P.fill(F.f, null, 0, b, C.fillBlue);
      const cols = [C.green, C.orange, C.purple];
      F.parts.forEach((p, i) => P.fn(p, { color: cols[i], dash: [6, 4], width: 1.6 }));
      P.fn(F.f, { width: 2.8 });
      P.vline(b);
      const I = F.F(b) - F.F(0);
      S.read(`$\\int_0^{b}f\\,dx=${N.f(I, 4)}$ (formülle) · sayısal $${N.f(N.simpson(F.f, 0, b), 4)}$ · ortalama değer $\\frac1b\\int_0^b f\\,dx=${N.f(I / b, 4)}$ → sabit terim $${N.f(F.m, 4)}$'e yaklaşır (tam periyotta eşit).`);
    };
    S.draw();
  };
})();
