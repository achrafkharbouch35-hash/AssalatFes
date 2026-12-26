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
    "ensemble-mlifa-atlanta": c("jell", ".jpeg", [[1,"Moutarde","#b79a5c"],[2,"Camel clair","#b08d70"],[3,"Vieux rose","#bd97a2"],[4,"Violet nuit","#39305f"],[5,"Bleu nuit","#2e3550"],[6,"Vert d’eau","#69a89b"],[7,"Bordeaux","#80334a"],[8,"Marron","#a27649"]]),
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

  // ====================== PRODUITS AJOUTÉS (photos de la boutique) ======================

  // Caftan Mlifa Tweed chaud — enfant (250 DH)
  COLORS["caftan-mlifa-tweed-enfant"] = [["Bleu marine","caftan-mlifa-tweed-enfant-1.jpg","#243055"],["Camel","caftan-mlifa-tweed-enfant-2.jpg","#b08a63"],["Gris taupe","caftan-mlifa-tweed-enfant-3.jpg","#9c9288"],["Vieux rose","caftan-mlifa-tweed-enfant-4.jpg","#a8838a"],["Bleu gris","caftan-mlifa-tweed-enfant-5.jpg","#9db2c4"],["Beige rosé","caftan-mlifa-tweed-enfant-6.jpg","#c9b4aa"],["Marron foncé","caftan-mlifa-tweed-enfant-7.jpg","#3a2a2a"]];
  PRODUCTS.unshift({
    id: "caftan-mlifa-tweed-enfant", name: "Caftan Mlifa Tweed Chaud Enfant", cat: "caftan",
    pieces: "Caftan", price: 250, badge: "Nouveau", tone: ["#efe7d6", "#b8955a"],
    cardMedia: { type: "image", src: "caftan-mlifa-tweed-enfant-1.jpg" },
    gallery: COLORS["caftan-mlifa-tweed-enfant"].map(x => ({ type: "image", src: x[1] })),
    sizes: ["4", "6", "8", "10", "12", "14", "16"], soldOut: [],
    lead: "Un caftan enfant en mlifa tweed, chaud et confortable pour l'hiver.",
    details: [["Composition", "Caftan seul"], ["Tissu", "Mlifa tweed"], ["Saison", "Hiver"]]
  });

  // Djellaba Mlifa Extra — enfant
  COLORS["djellaba-mlifa-extra-enfant"] = [["Crème et doré","djellaba-mlifa-extra-enfant-1.jpg","#e8dcc0"],["Bleu marine","djellaba-mlifa-extra-enfant-2.jpg","#1f2a52"],["Bleu ciel","djellaba-mlifa-extra-enfant-3.jpg","#7f9fd6"],["Bordeaux","djellaba-mlifa-extra-enfant-4.jpg","#6e1f2c"],["Noir","djellaba-mlifa-extra-enfant-5.jpg","#1c1c1e"]];
  PRODUCTS.unshift({
    id: "djellaba-mlifa-extra-enfant", name: "Djellaba Mlifa Extra Enfant", cat: "djellaba",
    pieces: "Djellaba", price: 250, badge: "Nouveau", tone: ["#efe7d6", "#b8955a"],
    cardMedia: { type: "image", src: "djellaba-mlifa-extra-enfant-1.jpg" },
    gallery: COLORS["djellaba-mlifa-extra-enfant"].map(x => ({ type: "image", src: x[1] })),
    sizes: ["4", "6", "8", "10", "12", "14", "16"], soldOut: [],
    lead: "Une djellaba enfant à capuche en mlifa extra.",
    details: [["Composition", "Djellaba seule"], ["Tissu", "Mlifa extra"]]
  });

  // Djellaba Mlifa Extra — adulte
  COLORS["djellaba-mlifa-extra"] = [["Marron","djellaba-mlifa-extra-1.jpg","#4a3430"],["Bleu marine","djellaba-mlifa-extra-2.jpg","#243a66"],["Beige doré","djellaba-mlifa-extra-3.jpg","#cdbfae"],["Gris chiné","djellaba-mlifa-extra-4.jpg","#7b7e84"],["Taupe marron","djellaba-mlifa-extra-5.jpg","#8a7064"],["Bleu jean","djellaba-mlifa-extra-6.jpg","#5f84a8"],["Camel","djellaba-mlifa-extra-7.jpg","#b8823a"]];
  PRODUCTS.unshift({
    id: "djellaba-mlifa-extra", name: "Djellaba Mlifa Extra", cat: "djellaba",
    pieces: "Djellaba", price: 250, badge: "Nouveau", tone: ["#efe7d6", "#b8955a"],
    cardMedia: { type: "image", src: "djellaba-mlifa-extra-1.jpg" },
    gallery: COLORS["djellaba-mlifa-extra"].map(x => ({ type: "image", src: x[1] })),
    sizes: ["L", "XL", "XXL", "3XL"], soldOut: [],
    lead: "Une djellaba à capuche en mlifa extra. Indiquez votre taille complète en remarque.",
    details: [["Composition", "Djellaba seule"], ["Tissu", "Mlifa extra"]]
  });

  // ===== DJELLABA MLIFA TWEED — nouvelles photos (370 DH) =====
  COLORS["djellaba-mlifa-tweed"] = [["Bleu jean","djellaba-mlifa-tweed-1.jpg","#5f7fa6"],["Vert olive","djellaba-mlifa-tweed-2.jpg","#7a6f4c"],["Noir","djellaba-mlifa-tweed-3.jpg","#151517"],["Gris clair","djellaba-mlifa-tweed-4.jpg","#b9bcbf"],["Bleu pétrole","djellaba-mlifa-tweed-5.jpg","#5f8190"]];
  PRODUCTS.unshift({
    id: "djellaba-mlifa-tweed", name: "Djellaba Mlifa Tweed Premium", cat: "djellaba",
    pieces: "Djellaba", price: 370, badge: "Nouveau", tone: ["#efe7d6", "#b8955a"],
    cardMedia: { type: "image", src: "djellaba-mlifa-tweed-1.jpg" },
    gallery: COLORS["djellaba-mlifa-tweed"].map(x => ({ type: "image", src: x[1] })),
    sizes: ["L", "XL", "XXL", "3XL"], soldOut: [],
    lead: "Une djellaba en mlifa tweed de qualité supérieure. Indiquez votre taille complète en remarque.",
    details: [["Composition", "Djellaba seule"], ["Tissu", "Mlifa tweed"], ["Qualité", "Premium"]]
  });

  COLORS["djellaba-atlanta-seule"] = [["Marron","djellaba-atlanta-1.jpg","#a8764a"],["Aubergine","djellaba-atlanta-2.jpg","#4a2a3a"],["Vert sauge","djellaba-atlanta-3.jpg","#8fa89a"],["Bleu jean","djellaba-atlanta-4.jpg","#5f84a8"],["Noir","djellaba-atlanta-5.jpg","#151517"],["Sable","djellaba-atlanta-6.jpg","#c4a46a"],["Bordeaux","djellaba-atlanta-7.jpg","#7a2a3a"],["Moutarde","djellaba-atlanta-8.jpg","#b8924a"]];
  PRODUCTS.unshift({
    id: "djellaba-atlanta-seule", name: "Djellaba Mlifa Atlanta", cat: "djellaba",
    pieces: "Djellaba", price: 500, badge: "Nouveau", tone: ["#efe7d6", "#b8955a"],
    cardMedia: { type: "image", src: "djellaba-atlanta-1.jpg" },
    gallery: COLORS["djellaba-atlanta-seule"].map(x => ({ type: "image", src: x[1] })),
    sizes: ["L", "XL", "XXL", "3XL"], soldOut: [],
    lead: "Une djellaba à capuche en mlifa Atlanta. Indiquez votre taille complète en remarque.",
    details: [["Composition", "Djellaba seule"], ["Tissu", "Mlifa Atlanta"]]
  });

  // ===== CAFTAN MLIFA TWEED (adulte) — 400 DH =====
  COLORS["caftan-mlifa-tweed"] = [["Prune","caftan-mlifa-tweed-1.jpg","#6e5058"],["Gris chiné","caftan-mlifa-tweed-2.jpg","#7d7f85"],["Bleu jean","caftan-mlifa-tweed-3.jpg","#6f91b3"],["Beige taupe","caftan-mlifa-tweed-4.jpg","#b49e88"],["Noir","caftan-mlifa-tweed-5.jpg","#1c1c1e"],["Anthracite","caftan-mlifa-tweed-6.jpg","#3a3a3c"],["Lilas","caftan-mlifa-tweed-7.jpg","#b9a7b5"]];
  PRODUCTS.unshift({
    id: "caftan-mlifa-tweed", name: "Caftan Mlifa Tweed", cat: "caftan",
    pieces: "Caftan", price: 400, badge: "Nouveau", tone: ["#efe7d6", "#b8955a"],
    cardMedia: { type: "image", src: "caftan-mlifa-tweed-1.jpg" },
    gallery: COLORS["caftan-mlifa-tweed"].map(x => ({ type: "image", src: x[1] })),
    sizes: ["L", "XL", "XXL", "3XL"], soldOut: [],
    lead: "Un caftan en mlifa tweed, chaud et élégant. Indiquez votre taille complète en remarque.",
    details: [["Composition", "Caftan seul"], ["Tissu", "Mlifa tweed"]]
  });

  // ===== SELHAM MLIFA CACHEMIRE (330 DH) + DJELLABA MLIFA CARREAUX (450 DH) =====

  // Selham Mlifa Cachemire cousu main
  COLORS["selham-mlifa-cachemire"] = [["Bleu marine","selham-mlifa-cachemire-1.jpg","#1f2a52"],["Gris lavande","selham-mlifa-cachemire-3.jpg","#8a85a0"],["Marron","selham-mlifa-cachemire-4.jpg","#5a3a28"],["Vert olive","selham-mlifa-cachemire-5.jpg","#5d5a3e"],["Noir","selham-mlifa-cachemire-6.jpg","#1a1a1c"],["Camel","selham-mlifa-cachemire-7.jpg","#b99768"]];
  PRODUCTS.unshift({
    id: "selham-mlifa-cachemire", name: "Selham Mlifa Cachemire", cat: "accessoires",
    pieces: "Cape", price: 330, badge: "Nouveau", tone: ["#efe7d6", "#b8955a"],
    cardMedia: { type: "image", src: "selham-mlifa-cachemire-1.jpg" },
    gallery: ["selham-mlifa-cachemire-1.jpg","selham-mlifa-cachemire-2.jpg","selham-mlifa-cachemire-3.jpg","selham-mlifa-cachemire-4.jpg","selham-mlifa-cachemire-5.jpg","selham-mlifa-cachemire-6.jpg","selham-mlifa-cachemire-7.jpg"].map(s => ({ type: "image", src: s })),
    sizes: ["Taille unique"], soldOut: [],
    lead: "Un selham en mlifa cachemire, entièrement cousu à la main.",
    details: [["Composition", "Selham"], ["Tissu", "Mlifa cachemire"], ["Confection", "Cousu à la main"], ["Taille", "Taille unique"]]
  });

  // Djellaba Mlifa Carreaux
  COLORS["djellaba-mlifa-carreaux"] = [["Bleu","djellaba-mlifa-carreaux-1.jpg","#3a4a8a"],["Vert","djellaba-mlifa-carreaux-2.jpg","#4f625a"],["Beige et noir","djellaba-mlifa-carreaux-3.jpg","#b89a78"]];
  PRODUCTS.unshift({
    id: "djellaba-mlifa-carreaux", name: "Djellaba Mlifa Carreaux", cat: "djellaba",
    pieces: "Djellaba", price: 450, badge: "Nouveau", tone: ["#efe7d6", "#b8955a"],
    cardMedia: { type: "image", src: "djellaba-mlifa-carreaux-1.jpg" },
    gallery: COLORS["djellaba-mlifa-carreaux"].map(x => ({ type: "image", src: x[1] })),
    sizes: ["L", "XL", "XXL", "3XL"], soldOut: [],
    lead: "Une djellaba à capuche en mlifa à carreaux. Indiquez votre taille complète en remarque.",
    details: [["Composition", "Djellaba seule"], ["Tissu", "Mlifa à carreaux"]]
  });

  COLORS["djellaba-swidi"] = [["Rayures noires","djellaba-swidi-1.jpg","#1c1c1e"],["Rayures bordeaux","djellaba-swidi-2.jpg","#7a2a3a"],["Rayures bleu ciel","djellaba-swidi-3.jpg","#8fb0dc"],["Crème et bordeaux","djellaba-swidi-6.jpg","#7a1f2f"],["Blanc cassé, broderie dorée","djellaba-swidi-7.jpg","#d9c28a"],["Noir","djellaba-swidi-8.jpg","#2a2a2d"],["Écru","djellaba-swidi-9.jpg","#ece3c8"],["Blanc cassé et doré","djellaba-swidi-10.jpg","#c9a45a"],["Noir rayé","djellaba-swidi-11.jpg","#101012"]];
  PRODUCTS.unshift({
    id: "djellaba-swidi", name: "Djellaba Swidi", cat: "djellaba",
    pieces: "Djellaba", price: 400, badge: "Nouveau", tone: ["#efe7d6", "#b8955a"],
    cardMedia: { type: "image", src: "djellaba-swidi-2.jpg" },
    gallery: ["djellaba-swidi-2.jpg","djellaba-swidi-1.jpg","djellaba-swidi-5.jpg","djellaba-swidi-3.jpg","djellaba-swidi-4.jpg","djellaba-swidi-6.jpg","djellaba-swidi-7.jpg","djellaba-swidi-10.jpg","djellaba-swidi-9.jpg","djellaba-swidi-8.jpg","djellaba-swidi-11.jpg"].map(s => ({ type: "image", src: s })),
    sizes: ["L", "XL", "XXL", "3XL"], soldOut: [],
    lead: "Une djellaba à capuche en swidi. Indiquez votre taille complète en remarque.",
    details: [["Composition", "Djellaba seule"], ["Tissu", "Swidi"]]
  });

  // Djellaba Chaara
  COLORS["djellaba-chaara"] = [["Bordeaux","djellaba-chaara-1.jpg","#8a2a3a"],["Vert sapin","djellaba-chaara-2.jpg","#1f5a43"]];
  PRODUCTS.unshift({
    id: "djellaba-chaara", name: "Djellaba Chaara", cat: "djellaba",
    pieces: "Djellaba", price: 400, badge: "Nouveau", tone: ["#efe7d6", "#b8955a"],
    cardMedia: { type: "image", src: "djellaba-chaara-1.jpg" },
    gallery: COLORS["djellaba-chaara"].map(x => ({ type: "image", src: x[1] })),
    sizes: ["L", "XL", "XXL", "3XL"], soldOut: [],
    lead: "Une djellaba légère à capuche en chaara. Indiquez votre taille complète en remarque.",
    details: [["Composition", "Djellaba seule"], ["Tissu", "Chaara"], ["Saison", "Été"]]
  });

  // Sécurité : ignore toute ligne de détail mal écrite
  PRODUCTS.forEach(p => { p.details = p.details.filter(Array.isArray); });

  document.addEventListener("DOMContentLoaded", () => {
    const sizes = document.getElementById("sizes");
    if (!sizes) return;
    const p = PRODUCTS.find(x => x.id === new URLSearchParams(location.search).get("id"));
    if (!p) return;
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
