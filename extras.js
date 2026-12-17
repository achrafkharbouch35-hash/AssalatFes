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

// ===== 3 nouveaux produits (à coller dans extras.js, avant le bloc "Réparations du catalogue") =====

  // Balgha cuir pointue
  COLORS["balgha-cuir-pointue"] = [["Rouge","bl1.jpg","#c4323a"],["Noir","bl2.jpg","#1b1d20"],["Vert","bl1.jpg","#4c6152"],["Marron","bl3.jpg","#38241f"],["Jaune","bl1.jpg","#e6d437"],["Gris","bl1.jpg","#7f8b98"],["Beige","bl1.jpg","#ddc795"],["Blanc","bl1.jpg","#f1f1f1"]];
  PRODUCTS.unshift({
    id: "balgha-cuir-pointue", name: "Balgha Cuir Pointue", cat: "accessoires",
    pieces: "Babouche", price: 130, badge: "Nouveau", tone: ["#efe7d6", "#b8955a"],
    cardMedia: { type: "image", src: "bl1.jpg" },
    gallery: ["bl1.jpg", "bl2.jpg", "bl3.jpg"].map(s => ({ type: "image", src: s })),
    sizes: ["Pointure en remarque"], soldOut: [],
    lead: "Une balgha en cuir à bout pointu, avec sa broderie sur le dessus. Indiquez votre pointure dans la remarque de commande.",
    details: [["Matière", "Cuir"], ["Forme", "Bout pointu"], ["Pointure", "À préciser à la commande"]]
  });

  // Farajiya sous djellaba
  COLORS["farajiya-sous-djellaba"] = [["Blanc et doré","fa1.jpg","#c9a45a"],["Noir","fa2.jpg","#17171a"],["Crème et argenté","fa2.jpg","#e6dfc9"],["Lilas et argenté","fa2.jpg","#cfc6e0"]];
  PRODUCTS.unshift({
    id: "farajiya-sous-djellaba", name: "Farajiya sous Djellaba", cat: "jabador",
    pieces: "Farajiya", price: 230, badge: "Nouveau", tone: ["#efe7d6", "#b8955a"],
    cardMedia: { type: "image", src: "fa1.jpg" },
    gallery: ["fa1.jpg", "fa2.jpg"].map(s => ({ type: "image", src: s })),
    sizes: ["Taille en remarque"], soldOut: [],
    lead: "Une farajiya à porter sous la djellaba, avec col et plastron brodés. Indiquez votre taille en remarque.",
    details: [["Composition", "Farajiya seule"], ["Usage", "Sous la djellaba"], ["Finitions", "Col et plastron brodés"]]
  });

  // Qamis saoudien blanc (pas de couleurs : aucune entrée dans COLORS)
  PRODUCTS.unshift({
    id: "qamis-saoudien-blanc", name: "Qamis Saoudien Blanc", cat: "gandoura",
    pieces: "Qamis", price: 250, badge: "Nouveau", tone: ["#f6f1e6", "#b8955a"],
    cardMedia: { type: "image", src: "sa1.jpg" },
    gallery: ["sa1.jpg", "sa2.jpg"].map(s => ({ type: "image", src: s })),
    sizes: ["Taille en remarque"], soldOut: [],
    lead: "Un qamis saoudien blanc à col mao, avec boutons dorés et poche poitrine. Indiquez votre taille en remarque.",
    details: [["Composition", "Qamis seul"], ["Couleur", "Blanc"], ["Détails", "Boutons dorés, poche poitrine"]]
  });
  
// Djellaba Swidi Chaara d'été  (à coller dans extras.js, avant le bloc "Réparations du catalogue")
  COLORS["djellaba-swidi-chaara"] = [["Crème et bordeaux","sw1.jpg","#8a1f35"],["Crème et noir","sw2.jpg","#2a2a2d"],["Écru","sw3.jpg","#ece3c8"],["Blanc cassé et doré","sw4.jpg","#c9a45a"],["Blanc cassé, broderie dorée","sw5.jpg","#d8c08a"],["Vert sapin","sw6.jpg","#1f5a43"],["Bordeaux","sw7.jpg","#7e1f2f"],["Noir","sw8.jpg","#17171a"]];
  PRODUCTS.unshift({
    id: "djellaba-swidi-chaara", name: "Djellaba Swidi Chaara d’été", cat: "djellaba",
    pieces: "Djellaba", price: 400, badge: "Nouveau", tone: ["#efe7d6", "#b8955a"],
    cardMedia: { type: "image", src: "sw3.jpg" },
    gallery: COLORS["djellaba-swidi-chaara"].map(x => ({ type: "image", src: x[1] })),
    sizes: ["Taille en remarque"], soldOut: [],
    lead: "Une djellaba légère en swidi chaara, idéale pour l’été. Indiquez votre taille complète en remarque.",
    details: [["Composition", "Djellaba seule"], ["Tissu", "Swidi chaara"], ["Saison", "Été"]]
  });
  
  // Djellaba tissu Habba à rayures
  COLORS["djellaba-habba-rayee"] = [["Rayures noires","hb1.jpg","#1c1c1e"],["Rayures blanches","hb2.jpg","#e9e9e6"]];
  PRODUCTS.unshift({
    id: "djellaba-habba-rayee", name: "Djellaba Habba à Rayures", cat: "djellaba",
    pieces: "Djellaba", price: 320, badge: "Nouveau", tone: ["#efe7d6", "#b8955a"],
    cardMedia: { type: "image", src: "hb2.jpg" },
    gallery: [1, 3, 2, 4].map(n => ({ type: "image", src: "hb" + n + ".jpg" })),
    sizes: ["Taille standard"], soldOut: [],
    lead: "Une djellaba en tissu Habba à rayures, chaude et élégante.",
    details: [["Composition", "Djellaba seule"], ["Tissu", "Habba"], ["Motif", "Rayures"]]
  });

  // Djellaba Habba laine premium
  COLORS["djellaba-habba-laine"] = [["Marron","sf1.jpg","#3d2822"],["Gris clair et noir","sf2.jpg","#b9c0c0"],["Noir chiné","sf3.jpg","#333336"],["Doré","sf4.jpg","#c6a86b"],["Bleu marine","sf5.jpg","#24214a"]];
  PRODUCTS.unshift({
    id: "djellaba-habba-laine", name: "Djellaba Habba Laine Premium", cat: "djellaba",
    pieces: "Djellaba", price: 450, badge: "Nouveau", tone: ["#efe7d6", "#b8955a"],
    cardMedia: { type: "image", src: "sf5.jpg" },
    gallery: COLORS["djellaba-habba-laine"].map(x => ({ type: "image", src: x[1] })),
    sizes: ["L", "XL", "XXL", "3XL"], soldOut: [],
    lead: "Une djellaba en habba de laine, de qualité supérieure. Indiquez votre taille complète en remarque.",
    details: [["Composition", "Djellaba seule"], ["Tissu", "Habba de laine"], ["Qualité", "Premium"]]
  });

  // Djellaba Mlifa Tweed
  COLORS["djellaba-mlifa-tweed"] = [["Bleu canard","tw1.jpg","#64848b"],["Beige","tw2.jpg","#d3cabc"],["Noir","tw3.jpg","#141416"],["Vert olive","tw4.jpg","#8a7d55"],["Bleu jean","tw5.jpg","#56759c"],["Gris et marine","tw9.jpg","#8d8e93"]];
  PRODUCTS.unshift({
    id: "djellaba-mlifa-tweed", name: "Djellaba Mlifa Tweed Premium", cat: "djellaba",
    pieces: "Djellaba", price: 370, badge: "Nouveau", tone: ["#efe7d6", "#b8955a"],
    cardMedia: { type: "image", src: "tw1.jpg" },
    gallery: [1, 2, 6, 3, 10, 4, 7, 5, 8, 9].map(n => ({ type: "image", src: "tw" + n + ".jpg" })),
    sizes: ["L", "XL", "XXL", "3XL"], soldOut: [],
    lead: "Une djellaba en mlifa tweed de qualité supérieure. Indiquez votre taille complète en remarque.",
    details: [["Composition", "Djellaba seule"], ["Tissu", "Mlifa tweed"], ["Qualité", "Premium"]]
  });

  // Jabador à porter sous la djellaba
  COLORS["jabador-sous-djellaba"] = [["Blanc","jb1.jpeg","#f3f0e6"],["Noir","jb2.jpeg","#17181d"]];
  PRODUCTS.unshift({
    id: "jabador-sous-djellaba", name: "Jabador sous Djellaba", cat: "jabador",
    pieces: "Jabador", price: 230, badge: "Nouveau", tone: ["#efe7d6", "#b8955a"],
    cardMedia: { type: "image", src: "jb1.jpeg" },
    gallery: COLORS["jabador-sous-djellaba"].map(x => ({ type: "image", src: x[1] })),
    sizes: ["L", "XL", "XXL", "3XL"], soldOut: [],
    lead: "Un jabador léger et confortable, à porter sous la djellaba.",
    details: [["Composition", "Jabador"], ["Usage", "Sous la djellaba"]]
  });

  // Babouche (balgha) en cuir
  COLORS["balgha-cuir"] = [["Rouge","bz4.jpg","#c4323a"],["Noir","bz5.jpg","#1b1d20"],["Vert","bz6.jpg","#4c6152"],["Marron","bz7.jpg","#38241f"],["Jaune","bz8.jpg","#e6d437"],["Gris","bz9.jpg","#7f8b98"],["Beige","bz10.jpg","#ddc795"],["Blanc","bz11.jpg","#f1f1f1"]];
  PRODUCTS.unshift({
    id: "balgha-cuir", name: "Balgha en Cuir", cat: "accessoires",
    pieces: "Babouche", price: 130, badge: "Nouveau", tone: ["#efe7d6", "#b8955a"],
    cardMedia: { type: "image", src: "bz1.jpg" },
    gallery: [1,2,3,4,5,6,7,8,9,10,11].map(n => ({ type: "image", src: "bz" + n + ".jpg" })),
    sizes: ["Pointure en remarque"], soldOut: [],
    lead: "Une balgha en cuir, simple et élégante. Indiquez votre pointure dans la remarque de commande.",
    details: [["Matière", "Cuir"], ["Pointure", "À préciser à la commande"]]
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
