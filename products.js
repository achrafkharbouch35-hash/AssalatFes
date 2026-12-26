/* ============ Catalogue AssalatFes ============
   - Mettez vos photos et vidéos dans le dossier  assets/
   - type "image" = photo, type "video" = film cinématique (mp4, de préférence 9:16 ou 3:4, < 15 Mo)
   - cardMedia = ce qui s'affiche dans la grille d'accueil
   - gallery   = tous les médias affichés sur la page produit
   - Si un fichier est introuvable, un visuel élégant de remplacement s'affiche automatiquement.
   - Les produits ajoutés plus récemment sont déclarés dans extras.js (avec leurs couleurs).
*/
const CATEGORIES = [
  { id: "all", label: "Tout" },
  { id: "jabador", label: "Jabador" },
  { id: "caftan", label: "Caftan" },
  { id: "djellaba", label: "Djellaba" },
  { id: "ensembles", label: "Ensembles" },
  { id: "gandoura", label: "Gandoura" },
  { id: "accessoires", label: "Accessoires" }
];

const SIZES_STD = ["S", "M", "L", "XL", "XXL", "3XL"];

const PRODUCTS = [

  {
    id: "caftan-flanelle",
    name: "Caftan Flanelle à Manches",
    cat: "caftan",
    pieces: "Caftan",
    price: 350,
    badge: "Nouveau",
    tone: ["#efe7d6", "#b8955a"],
    cardMedia: { type: "image", src: "ca1.jpeg" },
    gallery: [
      { type: "image", src: "ca1.jpeg" },
      { type: "image", src: "ca2.jpeg" },
      { type: "image", src: "ca3.jpeg" },
      { type: "image", src: "ca4.jpeg" },
      { type: "image", src: "ca5.jpeg" },
      { type: "image", src: "ca6.jpeg" },
      { type: "image", src: "ca7.jpeg" },
      { type: "image", src: "ca8.jpeg" },
      { type: "image", src: "ca9.jpeg" }
    ],
    sizes: ["170 à 187 cm"],
    soldOut: [],
    lead: "Un caftan en flanelle entièrement travaillé à la main. Il est encore plus beau en vrai qu'en photo.",
    details: [
      ["Composition", "Caftan seul"],
      ["Tissu", "Flanelle"],
      ["Finitions", "Entièrement faites main, avec mrema"],
      ["Taille", "De 170 à 187 cm"],
      ["Non inclus", "Babouches"]
    ]
  },
  {
    id: "caftan-flanelle-enfant-4-8",
    name: "Caftan Flanelle Enfant (4 à 8)",
    cat: "caftan",
    pieces: "Caftan",
    price: 200,
    badge: "Nouveau",
    tone: ["#efe7d6", "#b8955a"],
    cardMedia: { type: "image", src: "caa1.jpeg" },
    gallery: [
      { type: "image", src: "caa1.jpeg" },
      { type: "image", src: "caa2.jpeg" },
      { type: "image", src: "caa3.jpeg" },
      { type: "image", src: "caa4.jpeg" },
      { type: "image", src: "caa5.jpeg" },
      { type: "image", src: "caa6.jpeg" },
      { type: "image", src: "caa7.jpeg" },
      { type: "image", src: "caa8.jpeg" }
    ],
    sizes: ["4", "6", "8"],
    soldOut: [],
    lead: "Un caftan enfant en flanelle, avec fermeture éclair et broderie sur la poitrine.",
    details: [
      ["Composition", "Caftan seul"],
      ["Tissu", "Flanelle"],
      ["Fermeture", "Fermeture éclair"],
      ["Broderie", "Sur la poitrine"],
      ["Non inclus", "Babouches"]
    ]
  },
  {
    id: "caftan-flanelle-enfant-10-16",
    name: "Caftan Flanelle Enfant (10 à 16)",
    cat: "caftan",
    pieces: "Caftan",
    price: 230,
    badge: "Nouveau",
    tone: ["#efe7d6", "#b8955a"],
    cardMedia: { type: "image", src: "caa1.jpeg" },
    gallery: [
      { type: "image", src: "caa1.jpeg" },
      { type: "image", src: "caa2.jpeg" },
      { type: "image", src: "caa3.jpeg" },
      { type: "image", src: "caa4.jpeg" },
      { type: "image", src: "caa5.jpeg" },
      { type: "image", src: "caa6.jpeg" },
      { type: "image", src: "caa7.jpeg" },
      { type: "image", src: "caa8.jpeg" }
    ],
    sizes: ["10", "12", "14", "16"],
    soldOut: [],
    lead: "Un caftan enfant en flanelle, avec fermeture éclair et broderie sur la poitrine.",
    details: [
      ["Composition", "Caftan seul"],
      ["Tissu", "Flanelle"],
      ["Fermeture", "Fermeture éclair"],
      ["Broderie", "Sur la poitrine"],
      ["Non inclus", "Babouches"]
    ]
  },
  {
    id: "selham-cachemire",
    name: "Selham Cachemire royal",
    cat: "accessoires",
    pieces: "Cape",
    price: 280,
    badge: "Nouveau",
    tone: ["#efe7d6", "#b8955a"],
    cardMedia: { type: "image", src: "sel1.jpg" },
    gallery: [
      { type: "image", src: "sel1.jpg" },
      { type: "image", src: "sel2.jpg" },
      { type: "image", src: "sel3.jpeg" },
      { type: "image", src: "sel4.jpeg" },
      { type: "image", src: "sel5.jpeg" },
      { type: "image", src: "sel6.jpeg" }
    ],
    sizes: ["Taille unique"],
    soldOut: [],
    lead: "Un superbe selham en tissu cachemire, travaillé à la main. La couleur est encore plus belle en vrai qu'en photo.",
    details: [
      ["Composition", "Selham"],
      ["Tissu", "Cachemire"],
      ["Confection", "Fait main"],
      ["Taille", "Taille unique"]
    ]
  },
  {
    id: "ensemble-wazzania",
    name: "Ensemble Djellaba El Hebba El Wazzania",
    cat: "ensembles",
    pieces: "Ensemble",
    price: 530,
    badge: "Nouveau",
    tone: ["#efe7d6", "#b8955a"],
    cardMedia: { type: "image", src: "jol1.jpeg" },
    gallery: [
      { type: "image", src: "jol1.jpeg" },
      { type: "image", src: "jol2.jpeg" },
      { type: "image", src: "jol3.jpeg" },
      { type: "image", src: "jol4.jpeg" }
    ],
    sizes: ["Jabador · 165 à 187 cm", "Farajiya longue · 165 à 187 cm"],
    soldOut: [],
    lead: "Une djellaba élégante et de belle tenue en hebba wazzania, avec au choix un jabador 2 pièces ou une farajiya longue.",
    details: [
      ["Composition", "Djellaba + jabador 2 pièces ou farajiya longue, au choix"],
      ["Tissu", "Hebba wazzania"],
      ["Finitions", "Travail tersane, faites main avec mrema"],
      ["Taille", "De 165 à 187 cm"],
      ["Djellaba seule", "380 DH"],
      ["Non inclus", "Babouches"]
    ]
  },
  {
    id: "ensemble-flanelle",
    name: "Ensemble Djellaba Flanelle",
    cat: "ensembles",
    pieces: "Ensemble",
    price: 480,
    badge: "Nouveau",
    tone: ["#efe7d6", "#b8955a"],
    cardMedia: { type: "image", src: "jall1.jpeg" },
    gallery: [
      { type: "image", src: "jall1.jpeg" },
      { type: "image", src: "jall2.jpeg" },
      { type: "image", src: "jall3.jpeg" },
      { type: "image", src: "jall4.jpeg" },
      { type: "image", src: "jall5.jpeg" },
      { type: "image", src: "jall6.jpeg" },
      { type: "image", src: "jall7.jpeg" }
    ],
    sizes: ["Jabador · 165 à 187 cm", "Farajiya longue · 165 à 187 cm"],
    soldOut: [],
    lead: "Une djellaba en flanelle aux finitions faites main, avec au choix un jabador 2 pièces ou une farajiya longue.",
    details: [
      ["Composition", "Djellaba + jabador 2 pièces ou farajiya longue, au choix"],
      ["Tissu", "Flanelle"],
      ["Finitions", "Faites main avec mrema"],
      ["Taille", "De 165 à 187 cm"],
      ["Djellaba seule", "350 DH"],
      ["Non inclus", "Babouches"]
    ]
  },
  {
    id: "ensemble-djellaba-carreaux",
    name: "Ensemble Djellaba & Jabador à Carreaux",
    cat: "ensembles",
    pieces: "3 pièces",
    price: 480,
    badge: "Nouveau",
    tone: ["#efe7d6", "#b8955a"],
    cardMedia: { type: "image", src: "jal1.jpeg" },
    gallery: [
      { type: "image", src: "jal1.jpeg" },
      { type: "image", src: "jal2.jpeg" },
      { type: "image", src: "jal3.jpeg" },
      { type: "video", src: "jal.mp4" }
    ],
    sizes: ["165 à 187 cm"],
    soldOut: [],
    lead: "Une djellaba chaude et douce avec son jabador 2 pièces, aux couleurs harmonieuses et aux finitions faites main.",
    details: [
      ["Composition", "Djellaba + jabador 2 pièces"],
      ["Tissu", "Tissu à carreaux, chaud et doux"],
      ["Finitions", "Faites main, travail mrema et berchman"],
      ["Taille", "De 165 à 187 cm"],
      ["Non inclus", "Babouches"]
    ]
  },
  {
    id: "ensemble-mlifa-atlanta",
    name: "Ensemble Djellaba Mlifa Atlanta",
    cat: "ensembles",
    pieces: "Ensemble",
    price: 540,
    badge: "Nouveau",
    tone: ["#efe7d6", "#b8955a"],
    cardMedia: { type: "image", src: "jell1.jpeg" },
    gallery: [
      { type: "image", src: "jell1.jpeg" },
      { type: "image", src: "jell2.jpeg" },
      { type: "image", src: "jell3.jpeg" },
      { type: "image", src: "jell4.jpeg" },
      { type: "image", src: "jell5.jpeg" },
      { type: "image", src: "jell6.jpeg" },
      { type: "image", src: "jell7.jpeg" },
      { type: "image", src: "jell8.jpeg" }
    ],
    sizes: ["Jabador · 165 à 187 cm", "Farajiya longue · 165 à 187 cm"],
    soldOut: [],
    lead: "La djellaba en mlifa Atlanta avec, au choix, un jabador 2 pièces ou une farajiya longue.",
    details: [
      ["Composition", "Djellaba + jabador 2 pièces ou farajiya longue, au choix"],
      ["Tissu", "Mlifa Atlanta, première qualité"],
      ["Finitions", "Sfifa faite à la main, pas à la machine"],
      ["Taille", "De 165 à 187 cm"],
      ["Non inclus", "Babouches"]
    ]
  },
  {
    id: "djellaba-mlifa-atlanta",
    name: "Djellaba Mlifa Atlanta (2 pièces)",
    cat: "djellaba",
    pieces: "2 pièces",
    price: 640,
    badge: "Nouveau",
    tone: ["#efe7d6", "#b8955a"],
    cardMedia: { type: "image", src: "jel1.jpeg" },
    gallery: [
      { type: "image", src: "jel1.jpeg" },
      { type: "image", src: "jel2.jpeg" },
      { type: "image", src: "jel3.jpeg" },
      { type: "image", src: "jel4.jpeg" },
      { type: "image", src: "jel5.jpeg" },
      { type: "image", src: "jel6.jpeg" },
      { type: "image", src: "jel7.jpeg" },
      { type: "image", src: "jel8.jpeg" },
      { type: "video", src: "jel.mp4" }
    ],
    sizes: ["165 à 187 cm"],
    soldOut: [],
    lead: "Une djellaba 2 pièces en mlifa Atlanta de première qualité, avec une sfifa cousue à la main.",
    details: [
      ["Composition", "Djellaba 2 pièces"],
      ["Tissu", "Mlifa Atlanta, première qualité"],
      ["Finitions", "Sfifa faite à la main, pas à la machine"],
      ["Taille", "De 165 à 187 cm"],
      ["Non inclus", "Babouches"]
    ]
  }
];
