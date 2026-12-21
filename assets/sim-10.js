/* Bölüm 10 · Kısmi integrasyonun geometrik resmi */
(function () {
  const { Plot, C, shell, N, SIMS } = CS;
  SIMS["kismi-alan"] = function (el) {
    const g = u => Math.log(u) + 1;          // v = g(u), artan bir eğri
    const ginv = v => Math.exp(v - 1);
    const S = shell(el, { title: "∫u dv + ∫v du = uv: iki alan bir dikdörtgen", w: 720, h: 380, xmin: 0, xmax: 6, ymin: 0, ymax: 3.2,
      hint: "Eğri (u, v) düzleminde. Mavi alan ∫v du (eğrinin altı), turuncu alan ∫u dv (eğrinin solu). İkisinin toplamı büyük dikdörtgen eksi küçük dikdörtgen: u₂v₂ − u₁v₁. Formül tam olarak bu resim." });
    S.slider("u1", "u₁ =", 0.5, 3, 0.01, 1);
    S.slider("u2", "u₂ =", 1, 6, 0.01, 4);
    S.draw = () => {
      const P = S.P, u1 = Math.min(S.vals.u1, S.vals.u2 - 0.1), u2 = S.vals.u2, v1 = g(u1), v2 = g(u2);
      P.clear().axes({ xlabel: "u", ylabel: "v" });
      P.fill(g, null, u1, u2, "rgba(31,95,191,.25)");
      P.poly([[0, v1], [u1, v1], ...Array.from({ length: 80 }, (_, i) => { const v = v1 + (v2 - v1) * i / 79; return [ginv(v), v]; }), [0, v2]], { fill: "rgba(217,130,43,.30)" });
      P.rect(0, 0, u1, v1, { fill: "rgba(140,140,140,.18)", stroke: C.mute, width: 1 });
      P.fn(g, { from: 0.3, color: C.ink, width: 2.5 });
      P.line(u2, 0, u2, v2, { color: C.mute, dash: [5, 4], width: 1.2 }); P.line(0, v2, u2, v2, { color: C.mute, dash: [5, 4], width: 1.2 });
      P.point(u1, v1, { color: C.ink, label: "(u₁, v₁)" }); P.point(u2, v2, { color: C.ink, label: "(u₂, v₂)" });
      const Ivdu = N.simpson(g, u1, u2), Iudv = N.simpson(ginv, v1, v2);
      S.read(`$\\int v\\,du=${N.f(Ivdu, 3)}$ (mavi) $+\\ \\int u\\,dv=${N.f(Iudv, 3)}$ (turuncu) $=${N.f(Ivdu + Iudv, 3)}$ &nbsp; ve &nbsp; $u_2v_2-u_1v_1=${N.f(u2 * v2 - u1 * v1, 3)}$. Yani $\\int u\\,dv=uv\\big|-\\int v\\,du$.`);
    };
    S.draw();
  };
})();
