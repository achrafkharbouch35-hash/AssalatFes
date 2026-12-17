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

/* Défilement automatique : catégories et meilleures ventes */
document.querySelectorAll(".cat-grid, .grid[data-best]").forEach(track => {
  const items = [...track.children];
  if (!items.length || matchMedia("(prefers-reduced-motion: reduce)").matches) return;

  const copy = () => items.forEach(el => {
    const c = el.cloneNode(true);
    c.setAttribute("aria-hidden", "true");
    track.appendChild(c);
  });
  copy();
  const loop = () => track.children[items.length].offsetLeft - items[0].offsetLeft;
  while (track.scrollWidth < track.clientWidth + loop()) copy();

  let pos = 0, last = 0, paused = false, timer;
  const stop = () => { clearTimeout(timer); paused = true; };
  const resume = () => { clearTimeout(timer); timer = setTimeout(() => { pos = track.scrollLeft; paused = false; }, 1500); };
  ["mouseenter", "touchstart", "focusin"].forEach(e => track.addEventListener(e, stop, { passive: true }));
  ["mouseleave", "touchend", "touchcancel", "focusout"].forEach(e => track.addEventListener(e, resume, { passive: true }));

  requestAnimationFrame(function step(t) {
    if (!paused && last) {
      pos = (pos + Math.min(t - last, 50) * 0.04) % loop(); // 0.04 = vitesse
      track.scrollLeft = pos;
    }
    last = t;
    requestAnimationFrame(step);
  });
});

/* Hero de la page catégorie */
(function () {
  const title = document.getElementById("catTitle");
  if (!title) return;
  const images = { jabador: "jaadou.jpeg", caftan: "ca1.jpeg", djellaba: "jell1.jpeg", gandoura: "andoua.jpeg", accessoires: "sel1.jpeg" };
  const img = images[new URLSearchParams(location.search).get("cat")];
  if (!img) return; // "Tout" : pas d'image
  const hero = document.createElement("section");
  hero.className = "cat-hero";
  hero.style.backgroundImage = `linear-gradient(rgba(0,0,0,.15), rgba(0,0,0,.55)), url("${img}")`;
  const h1 = document.createElement("h1");
  h1.textContent = title.textContent;
  hero.appendChild(h1);
  document.querySelector("main").prepend(hero);
  title.parentElement.remove(); // évite le titre en double
})();
