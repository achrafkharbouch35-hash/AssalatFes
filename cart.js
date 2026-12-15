
/* ============ Panier AssalatFes ============ */
const Cart = (() => {
  const KEY = "assalatfes_cart_v1";
  let items = [];

  try {
    const saved = JSON.parse(localStorage.getItem(KEY) || "[]");
    items = Array.isArray(saved) ? saved : [];
  } catch {
    items = [];
  }

  const money = n => fmt(n);

  function save() {
    localStorage.setItem(KEY, JSON.stringify(items));
    updateCount();
  }

  function updateCount() {
    const el = document.getElementById("cartCount");
    if (el) el.textContent = items.reduce((s, x) => s + x.qty, 0);
  }

  function total() {
    return items.reduce((s, x) => s + x.price * x.qty, 0);
  }

  function add(product, size, qty = 1) {
    const sold = product.soldOut || [];
    if (!size || sold.includes(size)) return false;

    const existing = items.find(x => x.id === product.id && x.size === size);
    if (existing) {
      existing.qty = Math.min(10, existing.qty + qty);
    } else {
      items.push({
        id: product.id,
        name: product.name,
        price: product.price,
        size,
        qty: Math.min(10, Math.max(1, qty))
      });
    }

    save();
    return true;
  }

  function change(index, delta) {
    if (!items[index]) return;
    items[index].qty = Math.max(1, Math.min(10, items[index].qty + delta));
    save();
    render();
  }

  function remove(index) {
    items.splice(index, 1);
    save();
    render();
  }

  function clear() {
    items = [];
    save();
  }

  function open() {
    const dlg = document.getElementById("cartDlg");
    if (!dlg) return;
    render();
    if (!dlg.open) dlg.showModal();
  }

  function close() {
    const dlg = document.getElementById("cartDlg");
    if (dlg?.open) dlg.close();
  }

  function safe(s) {
    return String(s).replace(/[&<>"']/g, c => ({
      "&": "&amp;", "<": "&lt;", ">": "&gt;",
      '"': "&quot;", "'": "&#39;"
    }[c]));
  }

  function render() {
    const body = document.getElementById("cartBody");
    if (!body) return;

    if (!items.length) {
      body.innerHTML = `
        <div class="cart-empty">
          <div style="font-size:3rem">♧</div>
          <h3>Votre panier est vide</h3>
          <p>Découvrez notre collection et ajoutez vos modèles préférés.</p>
          <button class="btn dark" onclick="Cart.close();document.getElementById('catalogue')?.scrollIntoView({behavior:'smooth'})">
            Découvrir la collection
          </button>
        </div>`;
      return;
    }

    body.innerHTML = `
      <div class="cart-list">
        ${items.map((item, i) => {
          const p = PRODUCTS.find(x => x.id === item.id);
          const src = p ? (p.cardMedia.type === "image"
            ? p.cardMedia.src
            : placeholder(p, "ASSALATFES")) : "";

          return `
            <div class="cart-item">
              <div class="cart-thumb">
                <img src="${src}" alt="${safe(item.name)}">
              </div>
              <div class="cart-details">
                <strong>${safe(item.name)}</strong>
                <small>Taille : ${safe(item.size)}</small>
                <div class="cart-price">${money(item.price)}</div>
                <div class="cart-controls">
                  <button type="button" onclick="Cart.change(${i},-1)">−</button>
                  <span>${item.qty}</span>
                  <button type="button" onclick="Cart.change(${i},1)">+</button>
                  <button type="button" class="cart-remove" onclick="Cart.remove(${i})">Supprimer</button>
                </div>
              </div>
              <strong class="cart-subtotal">${money(item.price * item.qty)}</strong>
            </div>`;
        }).join("")}
      </div>

      <div class="cart-total">
        <span>Total</span>
        <strong>${money(total())}</strong>
      </div>

      <p class="pay-note">Paiement à la livraison · Livraison partout au Maroc.</p>
      <button class="btn dark order-btn" type="button" onclick="Cart.checkout()">
        Commander le panier
      </button>`;
  }

  function checkout() {
    if (!items.length) return;

    const body = document.getElementById("cartBody");

    body.innerHTML = `
      <h3 class="cart-form-title">Vos informations de livraison</h3>
      <form id="cartOrderForm" novalidate>
        <div class="f-row">
          <div class="f">
            <label>Nom complet *</label>
            <input name="nom" required autocomplete="name">
          </div>
          <div class="f">
            <label>Téléphone *</label>
            <input name="tel" type="tel" placeholder="06 12 34 56 78" required>
          </div>
        </div>
        <div class="f-row">
          <div class="f">
            <label>Ville *</label>
            <input name="ville" required>
          </div>
          <div class="f">
            <label>E-mail</label>
            <input name="email" type="email">
          </div>
        </div>
        <div class="f">
          <label>Adresse de livraison *</label>
          <textarea name="adresse" rows="2" required></textarea>
        </div>
        <div class="f">
          <label>Remarque</label>
          <textarea name="note" rows="2"></textarea>
        </div>
        <div class="hp">
          <input name="website" tabindex="-1" autocomplete="off">
        </div>
        <div class="cart-total">
          <span>Total à payer</span>
          <strong>${money(total())}</strong>
        </div>
        <p class="pay-note">Paiement à la livraison. Nous vous appelons pour confirmer la commande.</p>
        <div id="cartFormError" class="hint" role="alert"></div>
        <button class="btn dark order-btn" type="submit">Confirmer la commande</button>
        <button class="btn ghost order-btn" type="button" onclick="Cart.render()">Retour au panier</button>
      </form>`;

    document.getElementById("cartOrderForm").addEventListener("submit", submitOrder);
  }

  function validPhone(v) {
    const d = v.replace(/[\s.\-()]/g, "");
    return /^(\+212|00212|0)[5-7]\d{8}$/.test(d);
  }

  async function submitOrder(e) {
    e.preventDefault();

    const f = e.target;
    const val = n => f.elements[n].value.trim();
    const error = document.getElementById("cartFormError");

    error.textContent = "";

    if (val("website")) return;

    if (val("nom").length < 3 ||
        !validPhone(val("tel")) ||
        val("ville").length < 2 ||
        val("adresse").length < 6) {
      error.textContent = "Veuillez vérifier votre nom, téléphone, ville et adresse.";
      return;
    }

    if (!CONFIG.SCRIPT_URL || CONFIG.SCRIPT_URL.startsWith("COLLER_ICI")) {
      error.textContent = "Configurez SCRIPT_URL dans config.js avant de commander.";
      return;
    }

    const ref = "AF-" + Date.now().toString(36).toUpperCase().slice(-6);

    const orderItems = items.map(x => ({
      produitId: x.id,
      produit: x.name,
      taille: x.size,
      quantite: x.qty,
      prixUnitaire: x.price,
      total: x.price * x.qty
    }));

    const data = {
      ref,
      type: "panier",
      articles: orderItems,
      produit: orderItems.map(x => x.produit + " (" + x.taille + ") x" + x.quantite).join(" ; "),
      total: total(),
      devise: CONFIG.CURRENCY,
      nom: val("nom"),
      telephone: val("tel"),
      ville: val("ville"),
      adresse: val("adresse"),
      email: val("email"),
      note: val("note"),
      website: val("website"),
      page: location.href
    };

    const btn = f.querySelector('[type="submit"]');
    btn.disabled = true;
    btn.textContent = "Envoi en cours…";

    try {
      await fetch(CONFIG.SCRIPT_URL, {
        method: "POST",
        mode: "no-cors",
        headers: { "Content-Type": "text/plain;charset=utf-8" },
        body: JSON.stringify(data)
      });

      const msg = encodeURIComponent(
        "Bonjour AssalatFes, commande " + ref + "\n" +
        orderItems.map(x => x.produit + " - " + x.taille + " x" + x.quantite).join("\n") +
        "\nTotal : " + money(total())
      );

      clear();

      document.getElementById("cartBody").innerHTML = `
        <div class="done">
          <div class="check">✓</div>
          <h4>Merci ${safe(val("nom").split(" ")[0])} !</h4>
          <p>Votre demande de commande a été envoyée. Nous vous contacterons pour la confirmer.</p>
          <div class="ref">N° ${ref}</div>
          <a class="btn dark" href="https://wa.me/${CONFIG.WHATSAPP}?text=${msg}" target="_blank" rel="noopener">WhatsApp</a>
          <button class="btn ghost" onclick="Cart.close()">Fermer</button>
        </div>`;
    } catch (err) {
      btn.disabled = false;
      btn.textContent = "Réessayer";
      error.textContent = "Envoi impossible. Vérifiez votre connexion et réessayez.";
    }
  }

  updateCount();

  return {
    add, change, remove, clear, open, close,
    render, checkout, total,
    getItems: () => items.map(x => ({...x}))
  };
})();
