/* ============ AssalatFes — Trouver ma taille (hauteur + poids) ============
   À charger sur product.html, APRÈS extras.js :
   <script src="sizefinder.js"></script>

   Le client saisit sa hauteur et son poids, le site choisit la taille.
   Les boutons de taille d'origine sont masqués mais restent utilisés en
   interne : tout le reste du site (panier, commande) continue de marcher.
   Les produits sans tailles S/M/L/XL… (ex. « Taille unique », « 165 à 187 cm »)
   gardent leur affichage normal.
*/
(function () {
  "use strict";

  /* ---- TABLEAU DES TAILLES : à adapter à vos vraies mesures ----
     Chaque liste donne les limites (exclues) de S, M, L, XL, XXL ;
     au-delà de la dernière limite = 3XL.
     Exemple hauteur : moins de 165 cm = S, moins de 173 = M, etc.
     La taille finale est la plus grande des deux (hauteur ou poids). */
  const ORDER = ["S", "M", "L", "XL", "XXL", "3XL"];
  const HEIGHT_LIMITS = [165, 173, 181, 188, 196];   // cm
  const WEIGHT_LIMITS = [60, 71, 81, 91, 101];       // kg

  const idxFor = (v, limits) => {
    const i = limits.findIndex(l => v < l);
    return i === -1 ? ORDER.length - 1 : i;
  };
  const recommend = (cm, kg) =>
    Math.max(idxFor(cm, HEIGHT_LIMITS), idxFor(kg, WEIGHT_LIMITS));

  const css = `
.sf-btn{display:block;width:100%;padding:.9rem 1rem;margin-bottom:1.3rem;border:1px solid var(--green);color:var(--green);background:#fff;border-radius:var(--radius);letter-spacing:.1em;text-transform:uppercase;font-size:.82rem;transition:.25s}
.sf-btn:hover{background:var(--green);color:#fff}
.sf-edit{cursor:pointer}
.sf-seg{display:grid;grid-template-columns:1fr 1fr;gap:4px;padding:6px;background:var(--sand);border-radius:12px;margin:0 0 1.2rem}
.sf-seg button{padding:.7rem;border-radius:9px;font-size:.85rem;letter-spacing:.08em;font-weight:500;color:var(--muted)}
.sf-seg button.on{background:#fff;color:var(--ink);box-shadow:0 1px 4px rgba(0,0,0,.12)}
.sf-intro{text-align:center;color:var(--muted);margin-bottom:1.1rem}
.sf-result{text-align:center;padding:.5rem 0}
.sf-result .big{font-family:var(--serif);font-size:4rem;line-height:1;color:var(--green);margin:.4rem 0}
.sf-result p{color:var(--muted);margin-bottom:.8rem}
.sf-note{color:var(--danger);font-size:.85rem;margin:.2rem 0 .8rem}
.sf-actions{display:grid;gap:.6rem;margin-top:1rem}
`;

  function ready(fn) {
    const t0 = Date.now();
    (function tick() {
      const sizes = document.getElementById("sizes");
      if (sizes && sizes.querySelector(".size")) return fn(sizes);
      if (Date.now() - t0 < 4000) setTimeout(tick, 80);
    })();
  }

  document.addEventListener("DOMContentLoaded", () => ready(init));

  function init(sizes) {
    const buttons = [...sizes.querySelectorAll(".size")];
    const labels = buttons.map(b => b.textContent.trim().toUpperCase());
    // Le calculateur n'a de sens que si le produit a de vraies tailles S…3XL
    if (labels.filter(l => ORDER.includes(l)).length < 2) return;

    const st = document.createElement("style");
    st.textContent = css;
    document.head.appendChild(st);

    // masque la liste de tailles d'origine (et son titre)
    const prev = sizes.previousElementSibling;
    if (prev && prev.classList.contains("field-label")) prev.style.display = "none";
    sizes.style.display = "none";

    // bloc « Taille » affiché à la place
    const box = document.createElement("div");
    box.innerHTML =
      '<div class="field-label"><span>Taille : <b id="sfSize">à calculer</b></span>' +
      '<a class="sf-edit" id="sfEdit" style="display:none">Modifier</a></div>' +
      '<button type="button" class="sf-btn" id="sfOpen">Trouver ma taille</button>';
    sizes.before(box);
    const sfSize = box.querySelector("#sfSize");
    const sfEdit = box.querySelector("#sfEdit");
    const sfOpen = box.querySelector("#sfOpen");

    // boîte de dialogue
    const dlg = document.createElement("dialog");
    dlg.id = "sfDlg";
    dlg.innerHTML =
      '<div class="dlg-head"><h3>Trouver ma taille</h3>' +
      '<button class="dlg-x" type="button" aria-label="Fermer">×</button></div>' +
      '<div class="dlg-body" id="sfBody"></div>';
    document.body.appendChild(dlg);
    const body = dlg.querySelector("#sfBody");
    dlg.querySelector(".dlg-x").onclick = () => dlg.close();
    dlg.addEventListener("click", e => { if (e.target === dlg) dlg.close(); });

    let unit = "metric";      // "metric" = cm/kg, "imperial" = in/lbs
    let chosen = null;        // { size, cm, kg }

    function isAvailable(i) {
      const b = buttons[labels.indexOf(ORDER[i])];
      return !!b && !b.classList.contains("off");
    }
    // taille conseillée, ou la plus proche disponible (d'abord au-dessus)
    function nearestAvailable(i) {
      for (let k = i; k < ORDER.length; k++) if (isAvailable(k)) return k;
      for (let k = i - 1; k >= 0; k--) if (isAvailable(k)) return k;
      return -1;
    }

    function formView(err, hv, wv) {
      const m = unit === "metric";
      body.innerHTML =
        '<p class="sf-intro">Renseignez vos mensurations, nous calculons votre taille idéale.</p>' +
        '<div class="sf-seg"><button type="button" data-u="metric" class="' + (m ? "on" : "") + '">CM / KG</button>' +
        '<button type="button" data-u="imperial" class="' + (!m ? "on" : "") + '">IN / LBS</button></div>' +
        '<div class="f-row">' +
        '<div class="f"><label>Votre hauteur (' + (m ? "cm" : "in") + ')</label>' +
        '<input id="sfH" type="number" inputmode="decimal" min="1" step="any" placeholder="' + (m ? "178" : "70") + '" value="' + (hv || "") + '"></div>' +
        '<div class="f"><label>Votre poids (' + (m ? "kg" : "lbs") + ')</label>' +
        '<input id="sfW" type="number" inputmode="decimal" min="1" step="any" placeholder="' + (m ? "80" : "176") + '" value="' + (wv || "") + '"></div>' +
        '</div>' +
        '<div class="sf-note">' + (err || "") + '</div>' +
        '<button type="button" class="btn dark order-btn" id="sfGo">Continuer</button>';
      body.querySelectorAll(".sf-seg button").forEach(b => b.onclick = () => {
        const h = body.querySelector("#sfH").value, w = body.querySelector("#sfW").value;
        unit = b.dataset.u;
        // convertit les valeurs déjà saisies quand on change d'unité
        const ch = h ? (unit === "imperial" ? (h / 2.54).toFixed(1) : Math.round(h * 2.54)) : "";
        const cw = w ? (unit === "imperial" ? Math.round(w / 0.45359237) : Math.round(w * 0.45359237)) : "";
        formView("", ch, cw);
      });
      body.querySelector("#sfGo").onclick = go;
      body.querySelectorAll("input").forEach(i => i.addEventListener("keydown", e => { if (e.key === "Enter") go(); }));
    }

    function go() {
      let h = parseFloat(body.querySelector("#sfH").value);
      let w = parseFloat(body.querySelector("#sfW").value);
      const hv = body.querySelector("#sfH").value, wv = body.querySelector("#sfW").value;
      if (!(h > 0) || !(w > 0)) return formView("Renseignez votre hauteur et votre poids.", hv, wv);
      const cm = unit === "imperial" ? h * 2.54 : h;
      const kg = unit === "imperial" ? w * 0.45359237 : w;
      if (cm < 120 || cm > 230 || kg < 30 || kg > 220)
        return formView("Valeurs inhabituelles : vérifiez votre hauteur et votre poids.", hv, wv);

      const wanted = recommend(cm, kg);
      const got = nearestAvailable(wanted);
      if (got === -1) {
        body.innerHTML = '<div class="sf-result"><p>Ce modèle n\'est plus disponible dans votre taille. Contactez-nous sur WhatsApp, nous ferons le nécessaire.</p></div>';
        return;
      }
      const note = got !== wanted
        ? "La taille " + ORDER[wanted] + " n'est pas disponible pour ce modèle. La plus proche est " + ORDER[got] + "."
        : "D'après " + Math.round(cm) + " cm et " + Math.round(kg) + " kg.";
      body.innerHTML =
        '<div class="sf-result"><p>Votre taille idéale</p><div class="big">' + ORDER[got] + '</div><p>' + note + '</p>' +
        '<div class="sf-actions"><button type="button" class="btn dark order-btn" id="sfPick">Choisir la taille ' + ORDER[got] + '</button>' +
        '<button type="button" class="btn ghost" id="sfBack" style="color:var(--green)">Modifier mes mensurations</button></div></div>';
      body.querySelector("#sfBack").onclick = () => formView("", hv, wv);
      body.querySelector("#sfPick").onclick = () => {
        chosen = { size: ORDER[got], cm: Math.round(cm), kg: Math.round(kg) };
        const btn = buttons[labels.indexOf(ORDER[got])];
        btn.click();                                   // le reste du site voit la taille choisie
        sfSize.textContent = chosen.size + " (" + chosen.cm + " cm · " + chosen.kg + " kg)";
        sfEdit.style.display = "";
        sfOpen.textContent = "Recalculer ma taille";
        const hint = document.getElementById("hint");
        if (hint) hint.textContent = "";
        dlg.close();
      };
    }

    const open = () => { unit = "metric"; formView("", chosen ? chosen.cm : "", chosen ? chosen.kg : ""); if (!dlg.open) dlg.showModal(); };
    sfOpen.onclick = open;
    sfEdit.onclick = open;

    // Sans taille calculée, commander ouvre le calculateur au lieu de continuer
    document.addEventListener("click", e => {
      if (!chosen && e.target.closest("#orderBtn, #addCartBtn")) {
        e.stopImmediatePropagation();
        e.preventDefault();
        const hint = document.getElementById("hint");
        if (hint) hint.textContent = "Indiquez votre hauteur et votre poids pour trouver votre taille.";
        open();
      }
    }, true);

    // La hauteur et le poids suivent la taille dans le panier
    if (window.Cart && typeof Cart.add === "function") {
      const add = Cart.add;
      Cart.add = (prod, size, qty) =>
        add(prod, chosen ? size + " (" + chosen.cm + " cm · " + chosen.kg + " kg)" : size, qty);
    }
  }
})();
