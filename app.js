
/* ============ Page d'accueil : filtres + grille ============ */
(function () {
  const grid = document.getElementById("grid");
  const filters = document.getElementById("filters");
  let current = "all";

  function renderFilters() {
    filters.innerHTML = "";
    CATEGORIES.forEach(c => {
      const b = document.createElement("button");
      b.className = "chip" + (c.id === current ? " active" : "");
      b.textContent = c.label;
      b.type = "button";
      b.addEventListener("click", () => {
        current = c.id;
        renderFilters();
        renderGrid();
      });
      filters.appendChild(b);
    });
  }

  function priceHTML(p) {
    return (p.oldPrice ? "<s>" + fmt(p.oldPrice) + "</s>" : "") + fmt(p.price);
  }

  function card(p) {
    const a = document.createElement("div");
    a.className = "card";

    const link = document.createElement("a");
    link.href = "product.html?id=" + encodeURIComponent(p.id);
    link.className = "card-link";
    link.setAttribute("aria-label", p.name + " — voir le produit");

    const media = document.createElement("div");
    media.className = "card-media";

    const allSold = p.soldOut && p.sizes.every(s => p.soldOut.includes(s));
    const badge = allSold ? ["Épuisé", "sold"] :
      p.oldPrice ? ["Promo", "promo"] :
      (p.badge && p.badge !== "Film") ? [p.badge, ""] : null;

    if (badge) {
      const t = document.createElement("span");
      t.className = "tag " + badge[1];
      t.textContent = badge[0];
      media.appendChild(t);
    }

    const el = mediaEl(p.cardMedia, p);
    if (p.cardMedia.type === "video") {
      el.setAttribute("data-auto", "");
      const f = document.createElement("span");
      f.className = "film";
      f.textContent = "▶ Film";
      media.appendChild(f);
    }

    media.appendChild(el);
    link.appendChild(media);

    const info = document.createElement("div");
    info.className = "card-info";
    info.innerHTML =
      '<div class="meta">' + p.pieces + '</div>' +
      '<h3>' + p.name + '</h3>' +
      '<div class="price">' + priceHTML(p) + '</div>';

    link.appendChild(info);
    a.appendChild(link);

    const add = document.createElement("button");
    add.className = "card-add";
    add.type = "button";
    add.textContent = allSold ? "Épuisé" : "Ajouter au panier";
    add.disabled = !!allSold;

    add.addEventListener("click", () => {
      window.location.href = "product.html?id=" + encodeURIComponent(p.id);
    });

    a.appendChild(add);
    return a;
  }

  function renderGrid() {
    grid.innerHTML = "";
    const list = PRODUCTS.filter(p => current === "all" || p.cat === current);

    if (!list.length) {
      grid.innerHTML = '<div class="empty">Aucun produit dans cette catégorie pour le moment.</div>';
      return;
    }

    list.forEach(p => grid.appendChild(card(p)));
    autoplayWhenVisible(grid);
  }

  document.querySelectorAll("[data-go]").forEach(a => {
    a.addEventListener("click", () => {
      current = a.getAttribute("data-go");
      renderFilters();
      renderGrid();
      document.querySelector(".nav")?.classList.remove("open");
    });
  });

  const hv = document.getElementById("heroVideo");
  if (hv) {
    hv.addEventListener("error", () => hv.remove(), { once: true });
    hv.play().catch(() => {});
  }

  renderFilters();
  renderGrid();
})();
/* ============ Défilement catégories ============ */

(function () {
  const track = document.getElementById("categoriesTrack");
  const prev = document.getElementById("catPrev");
  const next = document.getElementById("catNext");

  if (!track) return;

  function move(direction) {
    const card = track.querySelector(".category-card");
    if (!card) return;

    const gap = parseFloat(getComputedStyle(track).gap) || 0;
    const distance = card.offsetWidth + gap;

    track.scrollBy({
      left: direction * distance,
      behavior: "smooth"
    });
  }

  prev?.addEventListener("click", () => move(-1));
  next?.addEventListener("click", () => move(1));
})();
