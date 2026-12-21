/* Bölüm 12 · Referans üçgenleri */
(function () {
  const { Plot, C, shell, N, SIMS, GRAFS } = CS;
  // üçgeni piksel koordinatında çiz: dik açı sağ altta, θ sol altta
  function tri(g, x0, y0, w, h, lab, col) {
    g.fillStyle = "rgba(31,95,191,.10)"; g.strokeStyle = C.blue; g.lineWidth = 2.4;
    g.beginPath(); g.moveTo(x0, y0); g.lineTo(x0 + w, y0); g.lineTo(x0 + w, y0 - h); g.closePath(); g.fill(); g.stroke();
    g.lineWidth = 1.2; g.strokeRect(x0 + w - 12, y0 - 12, 12, 12);
    g.strokeStyle = C.red; g.lineWidth = 1.6; g.beginPath(); g.arc(x0, y0, 30, -Math.atan2(h, w), 0); g.stroke();
    g.font = "italic 15px Iowan Old Style, Georgia"; g.fillStyle = C.red; g.textAlign = "left"; g.fillText("θ", x0 + 34, y0 - 7);
    g.font = "14px Avenir Next, Helvetica"; g.fillStyle = col || C.ink;
    g.textAlign = "center"; g.fillText(lab.alt, x0 + w / 2, y0 + 20);
    g.textAlign = "left"; g.fillText(lab.sag, x0 + w + 8, y0 - h / 2 + 5);
    g.save(); g.translate(x0 + w / 2 - 10, y0 - h / 2 - 8); g.rotate(-Math.atan2(h, w)); g.textAlign = "center"; g.fillText(lab.hip, 0, 0); g.restore();
  }
  GRAFS["ucgenler"] = function (cv) {
    const P = new Plot(cv, { w: 720, h: 210, xmin: 0, xmax: 1, ymin: 0, ymax: 1 }); const g = P.g; P.clear();
    tri(g, 30, 160, 160, 100, { alt: "√(a² − x²)", sag: "x", hip: "a" });
    tri(g, 270, 160, 160, 100, { alt: "a", sag: "x", hip: "√(a² + x²)" });
    tri(g, 510, 160, 140, 110, { alt: "a", sag: "√(x² − a²)", hip: "x" });
    g.font = "600 14px Avenir Next, Helvetica"; g.fillStyle = C.ink; g.textAlign = "center";
    g.fillText("x = a sin θ", 110, 200); g.fillText("x = a tan θ", 350, 200); g.fillText("x = a sec θ", 580, 200);
  };

  SIMS["ucgen-donusum"] = function (el) {
    const S = shell(el, { title: "Referans üçgeni: x değişince θ ve kök nasıl değişir?", w: 720, h: 300, xmin: 0, xmax: 1, ymin: 0, ymax: 1,
      hint: "Dönüşümü seç ve x'i kaydır. Üçgenin kenarları gerçek oranlarla çiziliyor. Alttaki satır, kökün neden tek bir trigonometrik fonksiyona dönüştüğünü sayılarla gösteriyor." });
    S.select("t", "Dönüşüm:", [["sin", "√(4 − x²):  x = 2 sin θ"], ["tan", "√(x² + 4):  x = 2 tan θ"], ["sec", "√(x² − 4):  x = 2 sec θ"]]);
    S.slider("x", "x =", 0.1, 4, 0.01, 1.2);
    S.draw = () => {
      const P = S.P, g = P.g, t = S.vals.t, a = 2;
      let x = S.vals.x; if (t === "sin") x = Math.min(x, 1.98); if (t === "sec") x = Math.max(x, 2.02);
      P.clear();
      let w, h, lab, th, root, rtxt;
      if (t === "sin") { th = Math.asin(x / a); w = Math.sqrt(a * a - x * x); h = x; lab = { alt: "√(4 − x²) = " + N.f(w, 3), sag: "x = " + N.f(x, 2), hip: "2" }; root = w; rtxt = `\\sqrt{4-x^2}=${N.f(root, 4)}=2\\cos\\theta=2\\cdot${N.f(Math.cos(th), 4)}`; }
      else if (t === "tan") { th = Math.atan(x / a); w = a; h = x; lab = { alt: "2", sag: "x = " + N.f(x, 2), hip: "√(x² + 4) = " + N.f(Math.hypot(x, a), 3) }; root = Math.hypot(x, a); rtxt = `\\sqrt{x^2+4}=${N.f(root, 4)}=2\\sec\\theta=2\\cdot${N.f(1 / Math.cos(th), 4)}`; }
      else { th = Math.acos(a / x); w = a; h = Math.sqrt(x * x - a * a); lab = { alt: "2", sag: "√(x² − 4) = " + N.f(h, 3), hip: "x = " + N.f(x, 2) }; root = h; rtxt = `\\sqrt{x^2-4}=${N.f(root, 4)}=2\\tan\\theta=2\\cdot${N.f(Math.tan(th), 4)}`; }
      const sc = Math.min(330 / w, 220 / h);
      tri(g, 140, 260, w * sc, h * sc, lab);
      S.read(`$\\theta=${N.f(th, 4)}$ rad $=${N.f(th * 180 / Math.PI, 1)}°$ &nbsp;·&nbsp; $${rtxt}$ ✓ &nbsp;·&nbsp; $\\theta$ her zaman $0$ ile $\\tfrac{\\pi}{2}$ arasında: kök pozitif kalıyor.`);
    };
    S.draw();
  };
})();
