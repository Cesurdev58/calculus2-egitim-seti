/* Bölüm 17-18 · Hiperbolik fonksiyonlar ve strateji oyunu */
(function () {
  const { Plot, C, shell, N, SIMS } = CS;
  SIMS["hiperbolik"] = function (el) {
    const S = shell(el, { title: "Hiperbolik fonksiyonlar", w: 720, h: 380, xmin: -3, xmax: 3, ymin: -3, ymax: 4,
      hint: "Görünümü değiştir. 'Hiperbol' görünümünde (cosh t, sinh t) noktası x² − y² = 1 hiperbolünün üstünde gezer; gölgeli alan tam t/2'dir (çemberdeki açı-alan ilişkisinin aynısı)." });
    S.select("v", "Görünüm:", [["g", "sinh, cosh, tanh"], ["k", "Katener (cosh) ve parabol"], ["h", "Hiperbol: (cosh t, sinh t)"]]);
    S.slider("t", "t / a =", 0.2, 2.5, 0.01, 1);
    S.draw = () => {
      const P = S.P, t = S.vals.t, v = S.vals.v;
      if (v === "g") {
        P.view(-3, 3, -3, 4).clear().axes();
        P.fn(x => Math.exp(x) / 2, { color: "#c5cbe0", dash: [4, 4], width: 1.4 }); P.fn(x => Math.exp(-x) / 2, { color: "#c5cbe0", dash: [4, 4], width: 1.4 });
        P.fn(Math.cosh, { color: C.blue }); P.fn(Math.sinh, { color: C.orange }); P.fn(Math.tanh, { color: C.green });
        P.hline(1, { color: C.green }); P.hline(-1, { color: C.green });
        P.text(1.9, Math.cosh(1.9), "cosh", { dx: 6, color: C.blue, bold: true }); P.text(1.6, Math.sinh(1.6), "sinh", { dx: 8, dy: 12, color: C.orange, bold: true }); P.text(2.3, 1, "tanh → 1", { dy: -6, color: C.green, bold: true });
        S.read(`Kesikli: $\\tfrac12e^x$ ve $\\tfrac12e^{-x}$. $\\cosh$ bu ikisinin toplamı, $\\sinh$ farkı. $x$ büyüdükçe $\\cosh x\\approx\\sinh x\\approx\\tfrac12e^x$; $\\tanh x\\to1$.`);
      } else if (v === "k") {
        const a = t; P.view(-3, 3, 0, 5).clear().axes();
        P.fn(x => a * Math.cosh(x / a), { color: C.blue, width: 3 }); P.fn(x => a + x * x / (2 * a), { color: C.red, dash: [6, 4] });
        P.label(56, 8, "mavi: katener  y = a·cosh(x/a)    kırmızı: parabol  y = a + x²/(2a)", { color: C.ink });
        S.read(`$a=${N.f(a, 2)}$: tepe yakınında ikisi neredeyse aynı (parabol, cosh'un Taylor açılımının ilk iki terimi). Uzaklaştıkça katener daha hızlı yükselir: $x=2$'de fark $${N.f(a * Math.cosh(2 / a) - a - 4 / (2 * a), 3)}$.`);
      } else {
        P.view(-1, 4.5, -2.6, 2.6).clear().axes();
        P.param(Math.cosh, Math.sinh, -2, 2, { color: C.blue });
        P.line(-1, -1, 3, 3, { color: C.mute, dash: [4, 4], width: 1 }); P.line(-1, 1, 3, -3, { color: C.mute, dash: [4, 4], width: 1 });
        const pts = [[0, 0]]; for (let i = 0; i <= 60; i++) { const s = t * i / 60; pts.push([Math.cosh(s), Math.sinh(s)]); }
        P.poly(pts, { fill: "rgba(217,130,43,.28)", stroke: C.orange });
        P.point(Math.cosh(t), Math.sinh(t), { color: C.red, label: `(cosh t, sinh t)` });
        S.read(`$t=${N.f(t, 2)}$: $\\cosh^2t-\\sinh^2t=${N.f(Math.cosh(t) ** 2, 4)}-${N.f(Math.sinh(t) ** 2, 4)}=1$ ✓ · gölgeli alan $=t/2=${N.f(t / 2, 3)}$`);
      }
    };
    S.draw();
  };

  const Q = [
    ["\\int \\frac{x\\,dx}{\\sqrt{1-x^2}}", 0, "Pay, kök içinin türevi (sabit farkla): $u=1-x^2$."],
    ["\\int \\frac{x^2\\,dx}{\\sqrt{1-x^2}}", 4, "Kökün yanında $x^2$ kalıyor, hiçbir $u$ onu kaldırmıyor: $x=\\sin\\theta$."],
    ["\\int x e^{x}\\,dx", 1, "İki ilgisiz çarpan, $x$ türevle basitleşir: kısmi integrasyon."],
    ["\\int x e^{x^2}\\,dx", 0, "$x$, üssün türevi: $u=x^2$."],
    ["\\int \\frac{dx}{x^2+2x-3}", 2, "Payda $(x-1)(x+3)$ diye ayrılıyor: basit kesirler."],
    ["\\int \\frac{dx}{x^2+2x+5}", 3, "Ayrılmayan ikinci derece, pay sabit: kareye tamamla (arctan)."],
    ["\\int \\sin^3x\\cos^2x\\,dx", 5, "Sinüs tek kuvvetli: bir $\\sin x$ ayır, $u=\\cos x$."],
    ["\\int \\frac{dx}{3+5\\cos x}", 6, "Sin-cos kesri, kısa yol yok: $u=\\tan\\frac x2$."],
    ["\\int \\frac{x\\,dx}{\\sqrt{x+1}}", 7, "Doğrusal ifadenin kökü: $u=\\sqrt{x+1}$."],
    ["\\int \\ln x\\,dx", 1, "$\\ln x\\cdot1$ yaz: kısmi integrasyon."],
    ["\\int \\frac{\\ln x}{x}\\,dx", 0, "Diğer çarpan $\\ln x$'in türevi: $u=\\ln x$."],
    ["\\int \\frac{dx}{(x^2+4)^{3/2}}", 4, "$a^2+x^2$ ve kuvvet: $x=2\\tan\\theta$."],
    ["\\int \\sin^2x\\cos^2x\\,dx", 5, "İki kuvvet de çift: yarım açı / iki kat açı."],
    ["\\int \\frac{x^3-2}{x^2-x-2}\\,dx", 2, "Önce böl (pay derecesi büyük), sonra basit kesirler."],
    ["\\int \\frac{dx}{\\sqrt{x}+\\sqrt[3]{x}}", 7, "Farklı dereceli kökler: $u=\\sqrt[6]{x}$."],
    ["\\int e^{x}\\sin x\\,dx", 1, "Kısmi integrasyon iki kez; integral kendini tekrar ediyor."],
  ];
  const M = ["Değişken değiştirme", "Kısmi integrasyon", "Basit kesirler", "Kareye tamamlama", "Trigonometrik dönüşüm", "Trigonometrik integral (tek/çift kuvvet)", "Weierstrass  u = tan(x/2)", "Kökü değişken yap"];
  SIMS["strateji-oyunu"] = function (el) {
    const S = shell(el, { title: "Teşhis oyunu: hangi yöntem?", w: 720, h: 130, xmin: 0, xmax: 1, ymin: 0, ymax: 1,
      hint: "İntegrale bak ve yöntemi seç. Doğru cevapta kısa bir gerekçe görürsün. 'Sonraki' ile yeni soru gelir; puanın altta." });
    let i = 0, puan = 0, toplam = 0, cevaplandi = false;
    const order = Q.map((_, k) => k).sort(() => Math.random() - 0.5);
    const box = document.createElement("div"); box.style.cssText = "display:flex;flex-wrap:wrap;gap:6px;padding:10px 14px;border-top:1px solid var(--line)";
    S.cv.after(box);
    const ciz = () => {
      const q = Q[order[i % Q.length]], P = S.P, g = P.g;
      P.clear(); g.fillStyle = "#f6f7fa"; g.fillRect(0, 0, P.W, P.H);
      g.fillStyle = C.mute; g.font = "13px Avenir Next"; g.textAlign = "left"; g.fillText(`Soru ${toplam + 1}`, 16, 22);
      S.oku.innerHTML = "";
      const tex = document.createElement("div"); tex.style.cssText = "font-size:1.5rem;text-align:center;padding:10px";
      tex.innerHTML = window.katex ? katex.renderToString(q[0], { displayMode: true }) : q[0];
      S.cv.style.display = "none"; box.innerHTML = ""; box.before(tex); if (S._tex) S._tex.remove(); S._tex = tex;
      M.forEach((m, k) => { const b = document.createElement("button"); b.textContent = m; b.className = "btn"; b.style.margin = "0";
        b.onclick = () => { if (cevaplandi) return; cevaplandi = true; toplam++; const ok = k === q[1]; if (ok) puan++;
          b.style.background = ok ? "var(--okbg)" : "var(--warnbg)"; b.style.borderColor = ok ? "var(--ok)" : "var(--warn)";
          S.read(`${ok ? "<b style='color:#1d7a4a'>Doğru!</b>" : `<b style='color:#b4471b'>Olmadı.</b> Doğrusu: <b>${M[q[1]]}</b>.`} ${q[2]} &nbsp; Puan: <b>${puan}/${toplam}</b>`); };
        box.append(b); });
      const n = document.createElement("button"); n.textContent = "Sonraki →"; n.className = "btn"; n.style.cssText = "margin:0;background:var(--acc);color:#fff";
      n.onclick = () => { i++; cevaplandi = false; ciz(); }; box.append(n);
    };
    S.draw = ciz; ciz();
  };
})();
