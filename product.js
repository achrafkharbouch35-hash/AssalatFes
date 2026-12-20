/* ============ Page produit : galerie, tailles, formulaire ============ */
(function () {
  const view = document.getElementById("view");
  const crumbs = document.getElementById("crumbs");
  const dlg = document.getElementById("orderDlg");
  const dlgBody = document.getElementById("dlgBody");
  const id = new URLSearchParams(location.search).get("id");
  const p = PRODUCTS.find(x => x.id === id);

  if (!p) {
    view.innerHTML = '<div class="empty" style="padding:5rem 0"><h2 style="font-family:var(--serif);font-size:2rem">Produit introuvable</h2><p style="margin:1rem 0 2rem">Ce modèle n\'existe pas ou n\'est plus disponible.</p><a class="btn dark" href="index.html">Retour à la boutique</a></div>';
    return;
  }

  document.title = p.name + " — AssalatFes";
  const catLabel = (CATEGORIES.find(c => c.id === p.cat) || {}).label || "";
  crumbs.innerHTML = '<a href="index.html">Accueil</a> / <a href="index.html#catalogue">' + catLabel + '</a> / ' + p.name;

  let idx = 0, size = null, qty = 1;
  const available = p.sizes.filter(s => !(p.soldOut || []).includes(s));

  /* ---------- Rendu ---------- */
  const priceHTML = (p.oldPrice ? "<s>" + fmt(p.oldPrice) + "</s>" : "") + fmt(p.price);
  const detailsRows = p.details.map(d => "<tr><th>" + d[0] + "</th><td>" + d[1] + "</td></tr>").join("");

  view.innerHTML = `
  <div class="product">
    <div class="gallery">
      <div class="thumbs" id="thumbs"></div>
      <div class="stage" id="stage"></div>
    </div>
    <div class="info">
      <div class="eyebrow" style="color:var(--gold)">${catLabel} · ${p.pieces}</div>
      <h1>${p.name}</h1>
      <div class="price">${priceHTML}</div>
      <p class="lead">${p.lead}</p>

      <div class="field-label"><span>Taille</span><a id="guideLink">Guide des tailles</a></div>
      <div class="sizes" id="sizes"></div>

      <div class="field-label"><span>Quantité</span></div>
      <div class="qty-row">
        <div class="qty">
          <button type="button" id="minus" aria-label="Moins">–</button>
          <output id="qty">1</output>
          <button type="button" id="plus" aria-label="Plus">+</button>
        </div>
      </div>

      <div class="hint" id="hint" role="alert"></div>
      <button class="btn dark order-btn" id="orderBtn" type="button">Commander</button>
<button class="btn cart-add-product" id="addCartBtn" type="button">
  + Ajouter au panier
</button>
<div class="cart-feedback" id="cartFeedback" aria-live="polite"></div>

      <div class="perks">
        <div>✦ Paiement à la livraison</div>
        <div>✦ Confirmation de votre commande par téléphone</div>
        <div>✦ Confection artisanale à Fès</div>
      </div>

      <details class="acc" open><summary>Détails du produit</summary>
        <div class="body"><table>${detailsRows}</table></div>
      </details>
      <details class="acc" id="guide"><summary>Guide des tailles</summary>
        <div class="body">
          <p style="margin-bottom:.6rem">Mesures indicatives en cm. Comparez-les à un vêtement qui vous va bien avant de choisir.</p>
          <table>
            <tr><th>Taille</th><th>Poitrine</th><th>Épaules</th><th>Longueur tunique</th></tr>
            <tr><td>S</td><td>96</td><td>43</td><td>95</td></tr>
            <tr><td>M</td><td>102</td><td>45</td><td>98</td></tr>
            <tr><td>L</td><td>108</td><td>47</td><td>101</td></tr>
            <tr><td>XL</td><td>114</td><td>49</td><td>104</td></tr>
            <tr><td>XXL</td><td>120</td><td>51</td><td>107</td></tr>
            <tr><td>3XL</td><td>126</td><td>53</td><td>110</td></tr>
          </table>
        </div>
      </details>
      <details class="acc"><summary>Livraison et retours</summary>
        <div class="body">Livraison partout au Maroc. Nous vous appelons pour confirmer l'adresse et le délai avant l'expédition. Vous payez à la réception.</div>
      </details>
    </div>
  </div>`;

  /* ---------- Galerie ---------- */
  const stage = document.getElementById("stage");
  const thumbs = document.getElementById("thumbs");

  function showMedia(i) {
    idx = (i + p.gallery.length) % p.gallery.length;
    stage.innerHTML = "";
    const item = p.gallery[idx];
    const el = mediaEl(item, p, { controls: item.type === "video", autoplay: true, eager: true });
    stage.appendChild(el);
    if (item.type === "video") el.play().catch(() => {});
    if (p.gallery.length > 1) {
      stage.insertAdjacentHTML("beforeend",
        '<button class="nav-btn prev" type="button" aria-label="Précédent">‹</button>' +
        '<button class="nav-btn next" type="button" aria-label="Suivant">›</button>' +
        '<div class="counter">' + (idx + 1) + " / " + p.gallery.length + "</div>");
      stage.querySelector(".prev").onclick = () => showMedia(idx - 1);
      stage.querySelector(".next").onclick = () => showMedia(idx + 1);
    }
    [...thumbs.children].forEach((t, k) => t.classList.toggle("active", k === idx));
  }

  p.gallery.forEach((item, i) => {
    const b = document.createElement("button");
    b.type = "button";
    b.className = "thumb";
    b.setAttribute("aria-label", "Média " + (i + 1));
    b.appendChild(mediaEl(item, p, { thumb: true }));
    if (item.type === "video") b.insertAdjacentHTML("beforeend", '<span class="play">▶</span>');
    b.onclick = () => showMedia(i);
    thumbs.appendChild(b);
  });
  showMedia(0);

  // flèches du clavier + balayage tactile
  document.addEventListener("keydown", e => {
    if (dlg.open) return;
    if (e.key === "ArrowRight") showMedia(idx + 1);
    if (e.key === "ArrowLeft") showMedia(idx - 1);
  });
  let sx = null;
  stage.addEventListener("touchstart", e => { sx = e.touches[0].clientX; }, { passive: true });
  stage.addEventListener("touchend", e => {
    if (sx === null) return;
    const dx = e.changedTouches[0].clientX - sx;
    if (Math.abs(dx) > 50) showMedia(idx + (dx < 0 ? 1 : -1));
    sx = null;
  });

  /* ---------- Tailles / quantité ---------- */
  const sizesEl = document.getElementById("sizes");
  const hint = document.getElementById("hint");
  p.sizes.forEach(s => {
    const b = document.createElement("button");
    const off = (p.soldOut || []).includes(s);
    b.type = "button";
    b.className = "size" + (off ? " off" : "");
    b.textContent = s;
    b.onclick = () => {
      size = s; hint.textContent = "";
      [...sizesEl.children].forEach(c => c.classList.toggle("active", c === b));
    };
    sizesEl.appendChild(b);
  });
  if (available.length === 1) sizesEl.children[p.sizes.indexOf(available[0])].click();

  /* ---------- Calculateur de taille : hauteur + poids ----------
     Pour les produits qui ont de vraies tailles (S, M, L, XL…), les boutons
     de taille sont remplacés par « Trouver ma taille ». Les autres produits
     (« Taille unique », « 165 à 187 cm »…) gardent leur affichage normal.

     >>> TABLEAU À ADAPTER À VOS VRAIES MESURES <<<
     Limites (exclues) de S, M, L, XL, XXL ; au-delà de la dernière = 3XL.
     Exemple : moins de 165 cm = S, moins de 173 cm = M, etc.
     La taille proposée est la plus grande des deux (hauteur ou poids). */
  const SIZE_ORDER = ["S", "M", "L", "XL", "XXL", "3XL"];
  const HEIGHT_LIMITS = [165, 173, 181, 188, 196];   // cm
  const WEIGHT_LIMITS = [60, 71, 81, 91, 101];       // kg

  let finder = null;
  if (p.sizes.filter(s => SIZE_ORDER.includes(s)).length >= 2) finder = initSizeFinder();

  function initSizeFinder() {
    const st = document.createElement("style");
    st.textContent =
      ".sf-btn{display:block;width:100%;padding:.9rem 1rem;margin-bottom:1.3rem;border:1px solid var(--green);color:var(--green);background:#fff;border-radius:var(--radius);letter-spacing:.1em;text-transform:uppercase;font-size:.82rem;transition:.25s}" +
      ".sf-btn:hover{background:var(--green);color:#fff}" +
      ".sf-seg{display:grid;grid-template-columns:1fr 1fr;gap:4px;padding:6px;background:var(--sand);border-radius:12px;margin:0 0 1.2rem}" +
      ".sf-seg button{padding:.7rem;border-radius:9px;font-size:.85rem;letter-spacing:.08em;font-weight:500;color:var(--muted)}" +
      ".sf-seg button.on{background:#fff;color:var(--ink);box-shadow:0 1px 4px rgba(0,0,0,.12)}" +
      ".sf-intro{text-align:center;color:var(--muted);margin-bottom:1.1rem}" +
      ".sf-result{text-align:center;padding:.5rem 0}" +
      ".sf-result .big{font-family:var(--serif);font-size:4rem;line-height:1;color:var(--green);margin:.4rem 0}" +
      ".sf-result p{color:var(--muted);margin-bottom:.8rem}" +
      ".sf-note{color:var(--danger);font-size:.85rem;margin:.2rem 0 .8rem;min-height:1.1rem}" +
      ".sf-actions{display:grid;gap:.6rem;margin-top:1rem}";
    document.head.appendChild(st);

    const labelRow = sizesEl.previousElementSibling;           // ligne « Taille / Guide des tailles »
    labelRow.querySelector("span").innerHTML = 'Taille : <b id="sfSize">à calculer</b>';
    labelRow.insertAdjacentHTML("afterend", '<button type="button" class="sf-btn" id="sfOpen">Trouver ma taille</button>');
    sizesEl.style.display = "none";
    const sfSize = document.getElementById("sfSize");
    const sfOpen = document.getElementById("sfOpen");

    const fd = document.createElement("dialog");
    fd.id = "sfDlg";
    fd.innerHTML = '<div class="dlg-head"><h3>Trouver ma taille</h3><button class="dlg-x" type="button" aria-label="Fermer">×</button></div><div class="dlg-body" id="sfBody"></div>';
    document.body.appendChild(fd);
    const body = fd.querySelector("#sfBody");
    fd.querySelector(".dlg-x").onclick = () => fd.close();
    fd.addEventListener("click", e => { if (e.target === fd) fd.close(); });

    let unit = "metric";            // metric = cm/kg, imperial = in/lbs
    let last = null;                // dernières mesures validées {cm, kg}

    const idxFor = (v, limits) => { const i = limits.findIndex(l => v < l); return i === -1 ? SIZE_ORDER.length - 1 : i; };
    const isAvailable = i => available.includes(SIZE_ORDER[i]);
    const nearestAvailable = i => {
      for (let k = i; k < SIZE_ORDER.length; k++) if (isAvailable(k)) return k;
      for (let k = i - 1; k >= 0; k--) if (isAvailable(k)) return k;
      return -1;
    };

    function formView(err, hv, wv) {
      const m = unit === "metric";
      body.innerHTML =
        '<p class="sf-intro">Renseignez vos mensurations, nous calculons votre taille idéale.</p>' +
        '<div class="sf-seg"><button type="button" data-u="metric" class="' + (m ? "on" : "") + '">CM / KG</button>' +
        '<button type="button" data-u="imperial" class="' + (!m ? "on" : "") + '">IN / LBS</button></div>' +
        '<div class="f-row">' +
        '<div class="f"><label>Votre hauteur (' + (m ? "cm" : "in") + ')</label><input id="sfH" type="number" inputmode="decimal" min="1" step="any" placeholder="' + (m ? "178" : "70") + '" value="' + (hv || "") + '"></div>' +
        '<div class="f"><label>Votre poids (' + (m ? "kg" : "lbs") + ')</label><input id="sfW" type="number" inputmode="decimal" min="1" step="any" placeholder="' + (m ? "80" : "176") + '" value="' + (wv || "") + '"></div>' +
        '</div><div class="sf-note">' + (err || "") + '</div>' +
        '<button type="button" class="btn dark order-btn" id="sfGo">Continuer</button>';
      body.querySelectorAll(".sf-seg button").forEach(b => b.onclick = () => {
        const h = body.querySelector("#sfH").value, w = body.querySelector("#sfW").value;
        unit = b.dataset.u;
        const ch = h ? (unit === "imperial" ? (h / 2.54).toFixed(1) : Math.round(h * 2.54)) : "";
        const cw = w ? (unit === "imperial" ? Math.round(w / 0.45359237) : Math.round(w * 0.45359237)) : "";
        formView("", ch, cw);
      });
      body.querySelector("#sfGo").onclick = go;
      body.querySelectorAll("input").forEach(i => i.addEventListener("keydown", e => { if (e.key === "Enter") go(); }));
    }

    function go() {
      const hv = body.querySelector("#sfH").value, wv = body.querySelector("#sfW").value;
      const h = parseFloat(hv), w = parseFloat(wv);
      if (!(h > 0) || !(w > 0)) return formView("Renseignez votre hauteur et votre poids.", hv, wv);
      const cm = unit === "imperial" ? h * 2.54 : h;
      const kg = unit === "imperial" ? w * 0.45359237 : w;
      if (cm < 120 || cm > 230 || kg < 30 || kg > 220)
        return formView("Valeurs inhabituelles : vérifiez votre hauteur et votre poids.", hv, wv);

      const wanted = Math.max(idxFor(cm, HEIGHT_LIMITS), idxFor(kg, WEIGHT_LIMITS));
      const got = nearestAvailable(wanted);
      if (got === -1) {
        body.innerHTML = '<div class="sf-result"><p>Ce modèle n\'est plus disponible dans votre taille. Écrivez-nous sur WhatsApp, nous ferons le nécessaire.</p></div>';
        return;
      }
      const note = got !== wanted
        ? "La taille " + SIZE_ORDER[wanted] + " n'est pas disponible pour ce modèle. La plus proche est " + SIZE_ORDER[got] + "."
        : "D'après " + Math.round(cm) + " cm et " + Math.round(kg) + " kg.";
      body.innerHTML =
        '<div class="sf-result"><p>Votre taille idéale</p><div class="big">' + SIZE_ORDER[got] + '</div><p>' + note + '</p>' +
        '<div class="sf-actions"><button type="button" class="btn dark order-btn" id="sfPick">Choisir la taille ' + SIZE_ORDER[got] + '</button>' +
        '<button type="button" class="btn ghost" id="sfBack" style="color:var(--green)">Modifier mes mensurations</button></div></div>';
      body.querySelector("#sfBack").onclick = () => formView("", hv, wv);
      body.querySelector("#sfPick").onclick = () => {
        const sz = SIZE_ORDER[got], c = Math.round(cm), k = Math.round(kg);
        sizesEl.children[p.sizes.indexOf(sz)].click();        // sélectionne la taille (comme avant)
        size = sz + " (" + c + " cm · " + k + " kg)";         // la commande et le panier gardent les mesures
        last = { cm: c, kg: k };
        sfSize.textContent = size;
        sfOpen.textContent = "Recalculer ma taille";
        hint.textContent = "";
        fd.close();
      };
    }

    function open() {
      unit = "metric";
      formView("", last ? last.cm : "", last ? last.kg : "");
      if (!fd.open) fd.showModal();
    }
    sfOpen.onclick = open;
    return { open };
  }

  const qtyEl = document.getElementById("qty");
  document.getElementById("minus").onclick = () => { qty = Math.max(1, qty - 1); qtyEl.textContent = qty; };
  document.getElementById("plus").onclick = () => { qty = Math.min(10, qty + 1); qtyEl.textContent = qty; };
  document.getElementById("guideLink").onclick = () => {
    const g = document.getElementById("guide"); g.open = true; g.scrollIntoView({ behavior: "smooth", block: "center" });
  };

  const orderBtn = document.getElementById("orderBtn");
  /* ---------- Ajout au panier ---------- */
const addCartBtn = document.getElementById("addCartBtn");

addCartBtn.addEventListener("click", () => {
  if (!size) {
    if (finder) {
      hint.textContent = "Indiquez votre hauteur et votre poids pour trouver votre taille.";
      finder.open();
      return;
    }
    hint.textContent = "Veuillez choisir une taille.";
    sizesEl.scrollIntoView({
      behavior: "smooth",
      block: "center"
    });
    return;
  }

  const ok = Cart.add(p, size, qty);

  if (ok) {
    const feedback = document.getElementById("cartFeedback");
    feedback.textContent = "✓ Produit ajouté à votre panier.";
    feedback.classList.add("visible");

    addCartBtn.textContent = "✓ Ajouté au panier";

    setTimeout(() => {
      addCartBtn.textContent = "+ Ajouter au panier";
      feedback.classList.remove("visible");
    }, 2200);
  }
});
  if (!available.length) { orderBtn.textContent = "Épuisé"; orderBtn.disabled = true; }

  /* ---------- Formulaire de commande ---------- */
  orderBtn.onclick = () => {
    if (!size) {
      if (finder) {
        hint.textContent = "Indiquez votre hauteur et votre poids pour trouver votre taille.";
        finder.open();
        return;
      }
      hint.textContent = "Veuillez choisir une taille."; sizesEl.scrollIntoView({ behavior: "smooth", block: "center" }); return;
    }
    openForm();
  };
  document.getElementById("dlgClose").onclick = () => dlg.close();
  dlg.addEventListener("click", e => { if (e.target === dlg) dlg.close(); });

  function openForm() {
    const first = p.gallery.find(g => g.type === "image") || p.gallery[0];
    const total = p.price * qty;
    dlgBody.innerHTML = `
      <div class="summary">
        <div id="sumThumb"></div>
        <div><b>${p.name}</b><small>Taille ${size} · Quantité ${qty}</small></div>
        <div class="tot">${fmt(total)}</div>
      </div>
      <form id="orderForm" novalidate>
        <div class="f-row">
          <div class="f"><label for="nom">Nom complet *</label><input id="nom" name="nom" autocomplete="name" required><div class="err">Veuillez saisir votre nom.</div></div>
          <div class="f"><label for="tel">Téléphone *</label><input id="tel" name="tel" type="tel" inputmode="tel" autocomplete="tel" placeholder="06 12 34 56 78" required><div class="err">Numéro invalide (ex : 06 12 34 56 78).</div></div>
        </div>
        <div class="f-row">
          <div class="f"><label for="ville">Ville *</label><input id="ville" name="ville" autocomplete="address-level2" required><div class="err">Veuillez saisir votre ville.</div></div>
          <div class="f"><label for="email">E-mail (facultatif)</label><input id="email" name="email" type="email" autocomplete="email"></div>
        </div>
        <div class="f"><label for="adresse">Adresse de livraison *</label><textarea id="adresse" name="adresse" rows="2" autocomplete="street-address" required></textarea><div class="err">Veuillez saisir votre adresse.</div></div>
        <div class="f"><label for="note">Remarque (facultatif)</label><textarea id="note" name="note" rows="2" placeholder="Date de l'événement, mesures particulières…"></textarea></div>
        <input class="hp" type="text" name="website" tabindex="-1" autocomplete="off" aria-hidden="true">
        <p class="pay-note">Paiement à la livraison. Nous vous appelons pour confirmer votre commande et le délai.</p>
        <div class="hint" id="formErr" role="alert"></div>
        <button class="btn dark order-btn" id="sendBtn" type="submit">Confirmer la commande · ${fmt(total)}</button>
      </form>`;
    document.getElementById("sumThumb").appendChild(mediaEl(first, p, { thumb: true }));
    document.getElementById("orderForm").addEventListener("submit", submitOrder);
    dlg.showModal();
  }

  function validPhone(v) {
    const d = v.replace(/[\s.\-()]/g, "");
    return /^(\+212|00212|0)[5-7]\d{8}$/.test(d);
  }

  async function submitOrder(e) {
    e.preventDefault();
    const f = e.target;
    const val = n => f.elements[n].value.trim();
    let ok = true;
    const check = (name, test) => {
      const wrap = f.elements[name].closest(".f");
      const good = test(val(name));
      wrap.classList.toggle("bad", !good);
      if (!good) ok = false;
    };
    check("nom", v => v.length >= 3);
    check("tel", validPhone);
    check("ville", v => v.length >= 2);
    check("adresse", v => v.length >= 6);
    const errEl = document.getElementById("formErr");
    errEl.textContent = "";
    if (!ok) { errEl.textContent = "Merci de corriger les champs en rouge."; return; }

    const ref = "AF-" + Date.now().toString(36).toUpperCase().slice(-6);
    const data = {
      ref,
      produitId: p.id,
      produit: p.name,
      taille: size,
      quantite: qty,
      prixUnitaire: p.price,
      total: p.price * qty,
      devise: CONFIG.CURRENCY,
      nom: val("nom"),
      telephone: val("tel"),
      ville: val("ville"),
      adresse: val("adresse"),
      email: val("email"),
      note: val("note"),
      website: val("website"),      // champ piège anti-spam
      page: location.href
    };

    if (!CONFIG.SCRIPT_URL || CONFIG.SCRIPT_URL.startsWith("COLLER_ICI")) {
      errEl.textContent = "Le site n'est pas encore relié à Google Sheets : renseignez SCRIPT_URL dans config.js (voir LISEZMOI.md).";
      return;
    }

    const btn = document.getElementById("sendBtn");
    btn.disabled = true; btn.textContent = "Envoi en cours…";
    try {
      // text/plain évite la pré-requête CORS d'Apps Script ; la réponse est opaque (no-cors)
      await fetch(CONFIG.SCRIPT_URL, {
        method: "POST",
        mode: "no-cors",
        headers: { "Content-Type": "text/plain;charset=utf-8" },
        body: JSON.stringify(data)
      });
      showDone(data);
    } catch (err) {
      btn.disabled = false; btn.textContent = "Confirmer la commande";
      errEl.textContent = "Envoi impossible. Vérifiez votre connexion et réessayez, ou écrivez-nous sur WhatsApp.";
    }
  }

  function showDone(d) {
    const msg = encodeURIComponent("Bonjour AssalatFes, commande " + d.ref + " : " + d.produit + ", taille " + d.taille + ", x" + d.quantite + ".");
    dlgBody.innerHTML = `
      <div class="done">
        <div class="check">✓</div>
        <h4>Merci ${d.nom.split(" ")[0]} !</h4>
        <p>Votre commande est bien enregistrée. Nous vous appelons très bientôt pour la confirmer.</p>
        <div class="ref">N° ${d.ref}</div><br>
        <a class="btn dark" href="https://wa.me/${CONFIG.WHATSAPP}?text=${msg}" target="_blank" rel="noopener">Écrire sur WhatsApp</a>
        <button class="btn ghost" type="button" onclick="document.getElementById('orderDlg').close()" style="margin-left:.4rem;color:var(--green)">Fermer</button>
      </div>`;
  }

  /* ---------- Autres modèles ---------- */
  const more = document.getElementById("more");
  const others = PRODUCTS.filter(x => x.id !== p.id).slice(0, 4);
  more.innerHTML = '<div class="section-title"><h2>Vous aimerez aussi</h2><div class="ornament">✦</div></div><div class="grid" id="moreGrid"></div>';
  const mg = document.getElementById("moreGrid");
  others.forEach(o => {
    const a = document.createElement("a");
    a.className = "card"; a.href = "product.html?id=" + encodeURIComponent(o.id);
    const m = document.createElement("div"); m.className = "card-media";
    const el = mediaEl(o.cardMedia, o);
    if (o.cardMedia.type === "video") el.setAttribute("data-auto", "");
    m.appendChild(el);
    const inf = document.createElement("div"); inf.className = "card-info";
    inf.innerHTML = '<h3>' + o.name + '</h3><div class="price">' + fmt(o.price) + '</div>';
    a.append(m, inf); mg.appendChild(a);
  });
  autoplayWhenVisible(mg);
})();
