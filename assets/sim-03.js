/* Bölüm 3 · Konkavlık */
(function () {
  const { Plot, C, shell, N, SIMS } = CS;
  const cbrt = Math.cbrt;
  const KF = {
    e8: { ad: "x⁴ − 4x³ + 1 (Örnek 8)", f: x => x ** 4 - 4 * x ** 3 + 1, v: [-1.5, 4, -30, 14], x0: 1 },
    e9: { ad: "x + 2cos x (Örnek 9)", f: x => x + 2 * Math.cos(x), v: [0, 2 * Math.PI, -0.5, 7], x0: 1, pi: true },
    x4: { ad: "x⁴ (f″(0)=0 ama büküm yok)", f: x => x ** 4, v: [-1.6, 1.6, -0.4, 3], x0: -0.8 },
    cb: { ad: "∛x (f″(0) yok ama büküm var)", f: x => cbrt(x), v: [-2.5, 2.5, -1.6, 1.6], x0: -1 },
    s:  { ad: "√x (artan, aşağı konkav)", f: x => x >= 0 ? Math.sqrt(x) : NaN, v: [-0.3, 6, -0.4, 2.8], x0: 1 },
  };
  SIMS["konkavlik"] = function (el) {
    const S = shell(el, { title: "Konkavlık: teğetin eğimi nasıl değişiyor?", w: 720, h: 380, xmin: -1.5, xmax: 4, ymin: -30, ymax: 14,
      hint: "Eğrinin üstünde fareyle sürükle (ya da kaydırıcıyı kullan). Mavi bölgeler yukarı konkav (f″>0), turuncu bölgeler aşağı konkav (f″<0). Yukarı konkav yerde eğri teğetinin üstünde kalıyor." });
    S.select("fn", "Fonksiyon:", Object.entries(KF).map(([k, v]) => [k, v.ad]));
    const sx = S.slider("x", "x =", -1.5, 4, 0.01, 1);
    S.ctl.querySelector("select").addEventListener("change", () => { const F = KF[S.vals.fn]; sx.min = F.v[0]; sx.max = F.v[1]; sx.value = F.x0; sx.dispatchEvent(new Event("input")); });
    S.onDrag(x => { sx.value = x; sx.dispatchEvent(new Event("input")); });
    S.draw = () => {
      const F = KF[S.vals.fn], P = S.P, f = F.f;
      P.view(...F.v).clear();
      // konkavlık bölgelerini boya
      const n = 360, dx = (F.v[1] - F.v[0]) / n;
      for (let i = 0; i < n; i++) {
        const xa = F.v[0] + i * dx, s = N.d2(f, xa + dx / 2, 1e-3);
        if (!isFinite(s) || Math.abs(s) < 1e-6) continue;
        P.g.fillStyle = s > 0 ? "rgba(31,95,191,0.07)" : "rgba(217,130,43,0.10)";
        P.g.fillRect(Math.floor(P.X(xa)), P.pad.t, Math.ceil(P.X(xa + dx) - P.X(xa)) + 1, P.H - P.pad.t - P.pad.b);
      }
      P.axes({ pi: F.pi, xstep: F.pi ? Math.PI / 2 : undefined });
      P.fn(f);
      const x0 = Math.min(Math.max(S.vals.x, F.v[0] + 0.01), F.v[1] - 0.01), y0 = f(x0), m = N.d(f, x0, 1e-5), s2 = N.d2(f, x0, 1e-3);
      if (isFinite(m) && Math.abs(m) < 1e4) P.tangent(x0, y0, m, { color: C.ink, width: 1.4, dash: [6, 4] });
      P.point(x0, y0, { color: s2 > 1e-4 ? C.blue : s2 < -1e-4 ? C.orange : C.ink, r: 6 });
      const kon = !isFinite(s2) || Math.abs(m) > 1e4 ? "tanımsız (dikey teğet)" : s2 > 1e-4 ? `$>0$ → <b style="color:${C.blue}">yukarı konkav</b> $\\smile$, eğri teğetin <b>üstünde</b>` : s2 < -1e-4 ? `$<0$ → <b style="color:${C.orange}">aşağı konkav</b> $\\frown$, eğri teğetin <b>altında</b>` : "$\\approx 0$";
      S.read(`$x=${N.f(x0, 2)}$: eğim $f'=${isFinite(m) && Math.abs(m) < 1e4 ? N.f(m, 3) : "\\infty"}$ (${m > 0 ? "artan" : m < 0 ? "azalan" : "yatay"}); $f''$ ${kon}.`);
    };
    S.draw();
  };
})();
