/* Bölüm 5 · Optimizasyon */
(function () {
  const { Plot, C, shell, N, SIMS } = CS;

  SIMS["tel-kesme"] = function (el) {
    const A = x => x * x / 16 + (24 - x) ** 2 / (4 * Math.PI);
    const xs = 96 / (Math.PI + 4);
    const S = shell(el, { title: "Teli nereden kesmeli?", w: 720, h: 360, xmin: 0, xmax: 24, ymin: 0, ymax: 50,
      pad: { l: 330, r: 18, t: 18, b: 30 },
      hint: "Kesim noktasını kaydır. Solda tel parçalarından oluşan kare ve çember (aynı ölçekte), sağda toplam alanın grafiği." });
    S.slider("x", "Kareye giden parça x =", 0, 24, 0.01, 6, v => N.f(v, 2) + " cm");
    S.draw = () => {
      const P = S.P, g = P.g, x = S.vals.x;
      P.clear().axes({ xstep: 4, ystep: 10, xlabel: "x (cm)", ylabel: "A (cm²)" });
      P.fn(A, { from: 0, to: 24 });
      P.point(xs, A(xs), { color: C.green, r: 4, label: "min", lo: { dy: 16 } });
      P.point(x, A(x), { color: C.red, r: 6 });
      // sol panel: kare ve çember
      const sc = 16; // piksel / cm
      const side = x / 4, r = (24 - x) / (2 * Math.PI);
      g.fillStyle = "rgba(31,95,191,.18)"; g.strokeStyle = C.blue; g.lineWidth = 2;
      g.fillRect(30, 120 - side * sc / 2, side * sc, side * sc); g.strokeRect(30, 120 - side * sc / 2, side * sc, side * sc);
      g.fillStyle = "rgba(217,130,43,.22)"; g.strokeStyle = C.orange;
      g.beginPath(); g.arc(200, 120, Math.max(r * sc, 0.01), 0, 2 * Math.PI); g.fill(); g.stroke();
      // tel çubuğu
      const L = 270, x0 = 25;
      g.lineWidth = 6; g.strokeStyle = C.blue; g.beginPath(); g.moveTo(x0, 300); g.lineTo(x0 + L * x / 24, 300); g.stroke();
      g.strokeStyle = C.orange; g.beginPath(); g.moveTo(x0 + L * x / 24, 300); g.lineTo(x0 + L, 300); g.stroke();
      g.fillStyle = C.ink; g.font = "12px Avenir Next, Helvetica"; g.textAlign = "center";
      g.fillText("24 cm'lik tel", x0 + L / 2, 325); g.fillText("✂", x0 + L * x / 24, 288);
      g.fillText(`kare: ${N.f(side * side, 2)} cm²`, 30 + Math.max(side * sc, 60) / 2, 225);
      g.fillText(`çember: ${N.f(Math.PI * r * r, 2)} cm²`, 200, 225);
      S.read(`Kare alanı $${N.f(side * side, 2)}$ + çember alanı $${N.f(Math.PI * r * r, 2)}$ = <b>${N.f(A(x), 2)} cm²</b>. En küçük toplam $${N.f(A(xs), 2)}$ cm², $x\\approx${N.f(xs, 2)}$ cm'de. ${x > 23.9 ? "Hepsi kare." : x < 0.1 ? "Hepsi çember: <b>en büyük</b> alan." : ""}`);
    };
    S.draw();
  };

  SIMS["kablo"] = function (el) {
    const Cst = x => 4 * (8 - x) + 5 * Math.sqrt(x * x + 9);
    const S = shell(el, { title: "Kabloyu nereden suya sokmalı?", w: 720, h: 330, xmin: -1, xmax: 9, ymin: -1.2, ymax: 4.2,
      hint: "Kablonun suya girdiği noktayı kaydır. Kara: 4 bin TL/km, su: 5 bin TL/km." });
    S.slider("x", "P'den uzaklık x =", 0, 8, 0.01, 1.5, v => N.f(v, 2) + " km");
    S.draw = () => {
      const P = S.P, g = P.g, x = S.vals.x;
      P.clear();
      // deniz
      g.fillStyle = "rgba(0,131,143,.10)"; g.fillRect(P.pad.l, P.pad.t, P.W - P.pad.l - P.pad.r, P.Y(0) - P.pad.t);
      P.line(-1, 0, 9, 0, { color: "#8d6e3f", width: 3 });
      P.text(8.9, 0, "kıyı", { dy: 18, align: "right", color: "#8d6e3f" });
      P.text(4, 3.6, "deniz", { color: C.teal, align: "center" });
      // yollar
      P.line(8, 0, x, 0, { color: C.green, width: 5 });
      P.line(x, 0, 0, 3, { color: C.blue, width: 4 });
      P.line(0, 0, 0, 3, { color: C.mute, dash: [4, 4], width: 1 });
      P.point(8, 0, { color: C.ink, label: "A (trafo)", lo: { dy: 20, dx: -20 } });
      P.point(0, 0, { color: C.ink, label: "P", lo: { dy: 20, dx: -4 } });
      P.point(0, 3, { color: C.ink, label: "B (platform)" });
      P.point(x, 0, { color: C.red, r: 6 });
      P.text((8 + x) / 2, 0, `kara ${N.f(8 - x, 2)} km`, { dy: -8, align: "center", color: C.green, bold: true });
      P.text(x / 2 + 0.15, 1.5, `su ${N.f(Math.sqrt(x * x + 9), 2)} km`, { color: C.blue, bold: true });
      P.text(0, 1.5, "3 km", { dx: -8, align: "right", color: C.mute });
      const c = Cst(x);
      S.read(`Maliyet $C(x)=4(8-x)+5\\sqrt{x^2+9}=${N.f(4 * (8 - x), 2)}+${N.f(5 * Math.sqrt(x * x + 9), 2)}=$ <b>${N.f(c, 2)} bin TL</b>. En düşük maliyet 41 bin TL, $x=4$'te. ${Math.abs(x - 4) < 0.05 ? "<b style='color:#1d7a4a'>Optimumdasın!</b>" : `Fark: +${N.f(c - 41, 2)} bin TL.`}`);
    };
    S.draw();
  };
})();
