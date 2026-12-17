/* Accueil (meilleures ventes) et page catégorie */
(function () {
  // Modifiez cette liste pour choisir vos meilleures ventes
  const BEST = ["djellaba-mlifa-atlanta", "ensemble-flanelle", "caftan-flanelle", "selham-cachemire"];
  const grid = document.getElementById("grid");
  const cat = new URLSearchParams(location.search).get("cat") || "all";
  const isBest = grid.hasAttribute("data-best");
  const list = isBest
    ? BEST.map(id => PRODUCTS.find(p => p.id === id)).filter(Boolean)
    : PRODUCTS.filter(p => cat === "all" || p.cat === cat);

  if (!isBest) {
    const label = (CATEGORIES.find(c => c.id === cat) || {}).label || "Collection";
    document.getElementById("catTitle").textContent = cat === "all" ? "Toute la collection" : label;
    document.getElementById("filters").innerHTML = CATEGORIES.map(c =>
      `<a class="chip${c.id === cat ? " active" : ""}" href="category.html?cat=${c.id}">${c.label}</a>`).join("");
  }

  grid.innerHTML = list.length ? "" : '<div class="empty">Aucun produit dans cette catégorie pour le moment.</div>';
  list.forEach(p => {
    const url = "product.html?id=" + encodeURIComponent(p.id);
    const card = document.createElement("div");
    card.className = "card";
    card.innerHTML = `<a class="card-link" href="${url}"><div class="card-media"></div>
      <div class="card-info"><div class="meta">${p.pieces}</div><h3>${p.name}</h3>
      <div class="price">${p.oldPrice ? "<s>" + fmt(p.oldPrice) + "</s>" : ""}${fmt(p.price)}</div></div></a>
      <a class="card-add" href="${url}">Choisir taille et couleur</a>`;
    const el = mediaEl(p.cardMedia, p);
    if (p.cardMedia.type === "video") el.setAttribute("data-auto", "");
    card.querySelector(".card-media").appendChild(el);
    grid.appendChild(card);
  });
  autoplayWhenVisible(grid);
})();
