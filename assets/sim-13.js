/* Bölüm 13 · Kareye tamamlama: tepe noktası ve hangi kalıp */
(function () {
  const { Plot, C, shell, N, SIMS } = CS;
  const sg = v => (v >= 0 ? "+ " : "− ") + N.f(Math.abs(v), 3);
  SIMS["kare-tamamla"] = function (el) {
    const S = shell(el, { title: "x² + bx + c = (x + b/2)² + (c − b²/4)", w: 720, h: 360, xmin: -8, xmax: 8, ymin: -8, ymax: 14,
      hint: "b ve c'yi değiştir. Tepe noktası (−b/2, c − b²/4). Tepe x-ekseninin üstündeyse (k² > 0) paydadaki ifade arctan verir; altındaysa ifade çarpanlara ayrılır ve basit kesirler (ln) gerekir." });
    S.slider("b", "b =", -8, 8, 0.5, -4);
    S.slider("c", "c =", -6, 14, 0.5, 8);
    S.draw = () => {
      const P = S.P, b = S.vals.b, c = S.vals.c, h = -b / 2, k = c - b * b / 4;
      P.clear().axes();
      P.fn(x => x * x + b * x + c, { width: 2.8 });
      P.line(h, 0, h, k, { color: C.orange, dash: [5, 4], width: 1.6 });
      P.point(h, k, { color: C.orange, label: `tepe (${N.f(h, 2)}; ${N.f(k, 2)})` });
      let tur;
      if (k > 1e-9) tur = `Tepe eksenin üstünde, gerçek kök yok: $\\displaystyle\\int\\frac{dx}{x^2+bx+c}=\\frac{1}{\\sqrt{k}}\\arctan\\frac{x${h <= 0 ? "+" : "-"}${N.f(Math.abs(h), 2)}}{\\sqrt{k}}$, $k=${N.f(k, 3)}$.`;
      else if (k < -1e-9) { const r = Math.sqrt(-k); tur = `Tepe eksenin altında: iki gerçek kök $x=${N.f(h - r, 3)}$ ve $x=${N.f(h + r, 3)}$. İfade çarpanlara ayrılır → <b>basit kesirler</b> (iki $\\ln$).`; P.point(h - r, 0, { color: C.red }); P.point(h + r, 0, { color: C.red }); }
      else tur = `Tepe tam eksen üstünde: tam kare $(x${h <= 0 ? "+" : "-"}${N.f(Math.abs(h), 2)})^2$ → kuvvet kuralı: $-\\dfrac{1}{x-${N.f(h, 2)}}$.`;
      S.read(`$x^2${sg(b)}x${sg(c)}=(x${sg(-h)})^2${sg(k)}$ &nbsp;·&nbsp; ${tur}`);
    };
    S.draw();
  };
})();
