/* Bölüm 1 · Uç değerler */
(function () {
  const { Plot, C, shell, N, SIMS, GRAFS } = CS;
  const cbrt = Math.cbrt;

  // ---- Ekstremum Değer Teoremi: şartlardan biri bozulunca ----
  SIMS["evt-ihlal"] = function (el) {
    const S = shell(el, { title: "Ekstremum Değer Teoremi'nin şartları", w: 720, h: 330, xmin: -0.3, xmax: 2.3, ymin: -0.3, ymax: 1.4,
      hint: "Durumu değiştir. Mavi eğri fonksiyon; içi boş daire, değerin yaklaşılıp alınmadığı noktayı gösterir." });
    S.select("d", "Durum:", [["ok", "Her şey yolunda: x², [0,1]"], ["acik", "Aralık açık: x, (0,1)"], ["sur", "Süreksiz: x (0≤x<1), f(1)=0"], ["sin", "Sınırsız: x, [0,∞)"]]);
    S.draw = () => {
      const P = S.P, d = S.vals.d;
      if (d === "sin") P.view(-0.3, 4.3, -0.4, 4.6); else P.view(-0.3, 1.6, -0.3, 1.4);
      P.clear().axes();
      if (d === "ok") {
        P.fn(x => x * x, { from: 0, to: 1 }); P.point(0, 0, { color: C.green, label: "min = 0" }); P.point(1, 1, { color: C.red, label: "max = 1" });
        S.read("Şartlar sağlanıyor: <b>sürekli</b> ve <b>kapalı-sınırlı</b> aralık. Maksimum ($1$) ve minimum ($0$) ikisi de alınıyor.");
      } else if (d === "acik") {
        P.fn(x => x, { from: 0, to: 1 }); P.point(0, 0, { open: true }); P.point(1, 1, { open: true });
        P.text(1, 1, "1'e yaklaşır, ulaşmaz", { dx: 10, dy: 4, color: C.red }); P.text(0, 0, "0'a yaklaşır, ulaşmaz", { dx: 10, dy: -8, color: C.green });
        S.read("Uç noktalar kümede değil. Her değerden daha büyüğü (ve küçüğü) var: <b>maksimum da minimum da yok</b>.");
      } else if (d === "sur") {
        P.fn(x => x, { from: 0, to: 0.9999 }); P.point(1, 1, { open: true }); P.point(1, 0, { color: C.ink, label: "f(1) = 0" }); P.point(0, 0, { color: C.green });
        P.text(1, 1, "değerler 1'e yaklaşıyor ama f(1)=0", { dx: -10, dy: -10, align: "right", color: C.red });
        S.read("$x=1$'de süreklilik bozuluyor. Değerler $1$'e yaklaşıyor ama son anda $0$'a düşüyor: <b>maksimum yok</b> (minimum $0$ var).");
      } else {
        P.fn(x => x, { from: 0, to: 4.3 }); P.point(0, 0, { color: C.green, label: "min = 0" });
        P.text(3.6, 4.1, "→ sınırsız büyüyor", { align: "right", color: C.red });
        S.read("Aralık sınırlı değil, değerler sınırsız büyüyor: <b>maksimum yok</b> (minimum $f(0)=0$ var).");
      }
    };
    S.draw();
  };

  // ---- Kapalı aralık yöntemi ----
  const FN = {
    p: { ad: "x³ − 3x² − 9x + 5 (Örnek 1)", f: x => x ** 3 - 3 * x * x - 9 * x + 5, crit: [-1, 3], ab: [-2, 6], lim: [-3, 7, -30, 65] },
    k: { ad: "x^(2/3) (Örnek 2)", f: x => cbrt(x * x), crit: [0], ab: [-2, 3], lim: [-3, 4, -0.5, 2.8] },
    t: { ad: "2 sin x + cos 2x (Örnek 3)", f: x => 2 * Math.sin(x) + Math.cos(2 * x), crit: [Math.PI / 6, Math.PI / 2, 5 * Math.PI / 6, 3 * Math.PI / 2], ab: [0, 2 * Math.PI], lim: [-0.4, 6.7, -3.5, 2.2], pi: true },
    g: { ad: "100R/(R+2)² (Alıştırma 1.5)", f: x => 100 * x / ((x + 2) ** 2), crit: [2], ab: [0.5, 10], lim: [0, 11, -1, 14] },
  };
  SIMS["kapali-aralik"] = function (el) {
    const S = shell(el, { title: "Kapalı aralık yöntemi", w: 720, h: 380, xmin: -3, xmax: 7, ymin: -30, ymax: 65,
      hint: "Fonksiyonu seç, a ve b'yi kaydır. Yeşil: aralıktaki adaylar (uçlar + kritik noktalar). Kırmızı halka: mutlak maksimum, mavi halka: mutlak minimum." });
    let A, B;
    const sel = S.select("fn", "Fonksiyon:", Object.entries(FN).map(([k, v]) => [k, v.ad]));
    const sa = S.slider("a", "a =", -3, 7, 0.05, -2), sb = S.slider("b", "b =", -3, 7, 0.05, 6);
    const reset = () => {
      const F = FN[S.vals.fn];
      for (const [s, v, name] of [[sa, F.ab[0], "a"], [sb, F.ab[1], "b"]]) {
        s.min = F.lim[0]; s.max = F.lim[1]; s.value = v; S.vals[name] = v; s.dispatchEvent(new Event("input"));
      }
    };
    sel.addEventListener("change", reset);
    S.draw = () => {
      const F = FN[S.vals.fn], P = S.P;
      let a = Math.min(S.vals.a, S.vals.b), b = Math.max(S.vals.a, S.vals.b);
      P.view(...F.lim).clear().axes({ pi: F.pi, xstep: F.pi ? Math.PI / 2 : undefined });
      P.fill(F.f, null, a, b, "rgba(31,95,191,0.06)");
      P.fn(F.f, { color: "#b8c4dc", width: 1.6 });
      P.fn(F.f, { from: a, to: b });
      P.vline(a); P.vline(b);
      const cand = [[a, "uç"], ...F.crit.filter(c => c > a && c < b).map(c => [c, "kritik"]), [b, "uç"]];
      const vals = cand.map(([x, k]) => ({ x, k, y: F.f(x) }));
      const mx = vals.reduce((p, q) => q.y > p.y + 1e-9 ? q : p), mn = vals.reduce((p, q) => q.y < p.y - 1e-9 ? q : p);
      for (const v of vals) {
        P.point(v.x, v.y, { color: C.green, r: 4.5 });
        if (Math.abs(v.y - mx.y) < 1e-6) P.point(v.x, v.y, { open: true, color: C.red, r: 9 });
        if (Math.abs(v.y - mn.y) < 1e-6) P.point(v.x, v.y, { open: true, color: C.blue, r: 9 });
      }
      let rows = vals.map(v => `<td style="padding:2px 8px">${v.k === "uç" ? "uç" : "kritik"} $x=${N.f(v.x, 3)}$: <b>${N.f(v.y, 3)}</b></td>`).join("");
      S.read(`<table style="margin:0;font-size:.85rem"><tr>${rows}</tr></table>
        Mutlak maksimum <b style="color:${C.red}">${N.f(mx.y, 3)}</b> ($x=${N.f(mx.x, 3)}$, ${mx.k === "uç" ? "uç noktada" : "kritik noktada"}) ·
        mutlak minimum <b style="color:${C.blue}">${N.f(mn.y, 3)}</b> ($x=${N.f(mn.x, 3)}$, ${mn.k === "uç" ? "uç noktada" : "kritik noktada"}).`);
    };
    S.draw();
  };

  // ---- Statik grafik: üç kritik nokta ----
  GRAFS["kritik-uclu"] = function (cv) {
    const P = new Plot(cv, { w: 720, h: 250, xmin: 0, xmax: 3, ymin: 0, ymax: 1, pad: { l: 4, r: 4, t: 4, b: 4 } });
    P.clear();
    const panels = [["f(x) = x³", x => x ** 3, "f′(0) = 0 · ekstremum yok"], ["f(x) = |x|", x => Math.abs(x), "f′(0) yok · minimum var"], ["f(x) = ∛x", x => cbrt(x), "f′(0) yok · ekstremum yok"]];
    const W = 240;
    panels.forEach(([t, f, s], i) => {
      const sub = { X: x => i * W + W / 2 + x * 70, Y: y => 125 - y * 70 };
      const g = P.g;
      g.strokeStyle = C.axis; g.lineWidth = 1.2;
      g.beginPath(); g.moveTo(i * W + 20, 125); g.lineTo(i * W + W - 20, 125); g.stroke();
      g.beginPath(); g.moveTo(i * W + W / 2, 30); g.lineTo(i * W + W / 2, 215); g.stroke();
      g.strokeStyle = C.blue; g.lineWidth = 2.6; g.beginPath();
      for (let k = 0; k <= 400; k++) { const x = -1.35 + 2.7 * k / 400, y = f(x); const X = sub.X(x), Y = sub.Y(y); if (Y < 25 || Y > 220) continue; k ? g.lineTo(X, Y) : g.moveTo(X, Y); }
      g.stroke();
      g.fillStyle = C.red; g.beginPath(); g.arc(sub.X(0), sub.Y(f(0)), 5, 0, 7); g.fill();
      g.fillStyle = C.ink; g.font = "600 14px Avenir Next, Helvetica"; g.textAlign = "center"; g.fillText(t, i * W + W / 2, 20);
      g.fillStyle = C.mute; g.font = "12.5px Avenir Next, Helvetica"; g.fillText(s, i * W + W / 2, 240);
    });
  };
})();
