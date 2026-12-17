/* Couleurs par produit : [nom, fichier photo, pastille] */
(function () {
  const c = (prefix, ext, rows) => rows.map(r => [r[1], prefix + r[0] + ext, r[2]]);
  const kids = c("caa", ".jpeg", [[1,"Camel","#b08a63"],[2,"Bleu clair","#9db2c4"],[3,"Anthracite","#2f2e2e"],[4,"Gris","#8d8b86"],[5,"Marron foncé","#2e1f20"],[6,"Beige rosé","#c9b4aa"],[7,"Bleu marine","#272c52"],[8,"Taupe clair","#a89c8e"]]);
  const COLORS = {
    "caftan-flanelle": c("ca", ".jpeg", [[1,"Bleu","#6f8ea8"],[2,"Beige et marron","#b29a7c"],[3,"Lilas","#c4b4bd"],[4,"Vert sauge","#97a9a1"],[5,"Gris","#8b8b8d"],[6,"Noir","#1f2024"],[7,"Prune","#564550"],[8,"Ivoire","#eee6d2"],[9,"Taupe clair","#bfae9e"]]),
    "caftan-flanelle-enfant-4-8": kids,
    "caftan-flanelle-enfant-10-16": kids,
    "selham-cachemire": c("sel", "", [["2.jpg","Gris","#6d6d73"],["3.jpeg","Marron","#59382a"],["4.jpeg","Noir","#17130f"],["5.jpeg","Beige","#c5a880"],["6.jpeg","Bleu marine","#16213f"]]),
    "ensemble-wazzania": c("jol", ".jpeg", [[1,"Gris doré","#cbc5b4"],[2,"Beige et olive","#b9b29a"],[3,"Gris et marine","#9a9aa5"],[4,"Ivoire doré","#eee7cf"]]),
    "ensemble-flanelle": c("jall", ".jpeg", [[1,"Taupe et marron","#a39186"],[2,"Gris clair","#bdb8aa"],[3,"Camel","#bd8a48"],[4,"Gris perle et doré","#cdc8bd"],[5,"Lilas","#c2acb9"],[6,"Gris chiné","#7d7d7f"],[7,"Vert sauge","#93a79c"]]),
    "ensemble-djellaba-carreaux": c("jal", ".jpeg", [[1,"Beige et noir","#a98d72"],[2,"Bleu marine","#3a4266"],[3,"Gris et vert","#4d5a58"]]),
    "ensemble-mlifa-atlanta": c("jell", ".jpeg", [[1,"Moutarde","#b79a5c"],[2,"Camel clair","#b08d70"],[3,"Vieux rose","#bd97a2"],[4,"Violet nuit","#39305f"],[6,"Vert d’eau","#69a89b"],[7,"Bordeaux","#80334a"],[8,"Marron","#a27649"]]),
    "djellaba-mlifa-atlanta": c("jel", ".jpeg", [[1,"Lilas","#bfa6b4"],[2,"Bleu marine","#232a47"],[3,"Moutarde","#c09a48"],[4,"Beige","#cdc4ae"],[5,"Bordeaux","#5e1a31"],[6,"Bleu pétrole","#2b5578"],[7,"Vert d’eau","#7faaa4"],[8,"Bleu nuit","#20263b"]])
  };

  // Djellaba cachemire d'hiver
  COLORS["djellaba-cachemire-hiver"] = [["Beige","kc1.jpg","#c2b29d"],["Taupe","kc2.jpg","#a58c86"],["Camel","kc3.jpg","#b08a55"],["Marron grisé","kc4.jpg","#5a4a4a"],["Gris clair","kc5.jpg","#a9abab"],["Noir","kc6.jpg","#15161a"],["Vert","kc7.jpg","#5d7a6b"],["Gris foncé","kc8.jpg","#55565c"],["Bordeaux","kc9.jpg","#6e1630"],["Vert olive","kc10.jpg","#54462c"],["Noir uni","kc11.jpg","#1d1a1a"],["Marron","kc12.jpg","#46281a"]];
  PRODUCTS.unshift({
    id: "djellaba-cachemire-hiver", name: "Djellaba Cachemire d’hiver", cat: "djellaba",
    pieces: "Djellaba", price: 230, badge: "Nouveau", tone: ["#efe7d6", "#b8955a"],
    cardMedia: { type: "image", src: "kc1.jpg" },
    gallery: COLORS["djellaba-cachemire-hiver"].map(x => ({ type: "image", src: x[1] })),
    sizes: ["Taille standard"], soldOut: [],
    lead: "Une djellaba chaude en cachemire, idéale pour l’hiver.",
    details: [["Composition", "Djellaba seule"], ["Tissu", "Cachemire"], ["Saison", "Hiver"]]
  });

  // Réparations du catalogue : ligne mal écrite et photos en double
  PRODUCTS.forEach(p => {
    p.details = p.details.filter(Array.isArray);
    if (["ensemble-wazzania", "ensemble-mlifa-atlanta"].includes(p.id))
      p.gallery = COLORS[p.id].map(x => ({ type: "image", src: x[1] }));
  });

  document.addEventListener("DOMContentLoaded", () => {
    const sizes = document.getElementById("sizes");
    if (!sizes) return;
    const p = PRODUCTS.find(x => x.id === new URLSearchParams(location.search).get("id"));
    const link = document.querySelectorAll("#crumbs a")[1];
    if (link) link.href = "category.html?cat=" + p.cat;
    const list = COLORS[p.id];
    if (!list) return;

    const base = p.name;
    let color = null;
    const box = document.createElement("div");
    box.innerHTML = '<div class="field-label"><span>Couleur : <b id="colorName">à choisir</b></span></div><div class="swatches"></div>';
    sizes.after(box);
    const row = box.querySelector(".swatches");
    list.forEach(([name, src, hex]) => {
      const b = document.createElement("button");
      b.type = "button";
      b.className = "swatch";
      b.style.background = hex;
      b.title = name;
      b.setAttribute("aria-label", name);
      b.onclick = () => {
        color = name;
        p.name = base + " (" + name + ")"; // repris dans la commande directe
        document.getElementById("colorName").textContent = name;
        document.getElementById("hint").textContent = "";
        [...row.children].forEach(x => x.classList.toggle("active", x === b));
        const i = p.gallery.findIndex(g => g.src === src);
        if (i >= 0) document.getElementById("thumbs").children[i].click();
      };
      row.appendChild(b);
    });

    // La couleur est obligatoire avant de commander
    document.addEventListener("click", e => {
      if (!color && e.target.closest("#orderBtn, #addCartBtn")) {
        e.stopPropagation();
        document.getElementById("hint").textContent = "Veuillez choisir une couleur.";
        box.scrollIntoView({ behavior: "smooth", block: "center" });
      }
    }, true);

    // Panier : une ligne par taille et couleur
    const add = Cart.add;
    Cart.add = (prod, size, qty) => add({ ...prod, name: base }, size + " · " + color, qty);
  });
})();
