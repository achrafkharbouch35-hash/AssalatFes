/* ============ Catalogue AssalatFes ============
   - Mettez vos photos et vidéos dans le dossier  assets/
   - type "image" = photo, type "video" = film cinématique (mp4, de préférence 9:16 ou 3:4, < 15 Mo)
   - cardMedia = ce qui s'affiche dans la grille d'accueil
   - gallery   = tous les médias affichés sur la page produit
   - Si un fichier est introuvable, un visuel élégant de remplacement s'affiche automatiquement.
   - Les prix ci-dessous sont des exemples : modifiez-les.
*/
const CATEGORIES = [
  { id: "all", label: "Tout" },
  { id: "jabador", label: "Jabador" },
  { id: "caftan", label: "Caftan" },
  { id: "djellaba", label: "Djellaba" },
  { id: "gandoura", label: "Gandoura" },
  { id: "accessoires", label: "Accessoires" }
];

const SIZES_STD = ["S", "M", "L", "XL", "XXL", "3XL"];

const PRODUCTS = [
  {
    id: "jabador-mariage",
    name: "Jabador Mariage",
    cat: "jabador",
    pieces: "2 pièces",
    price: 690,
    badge: "Nouveau",
    tone: ["#efe7d6", "#b8955a"],
    cardMedia: { type: "image", src: "assets/jabador-mariage-1.jpg" },
    gallery: [
      { type: "image", src: "assets/jabador-mariage-1.jpg" },
      { type: "image", src: "assets/jabador-mariage-2.jpg" },
      { type: "image", src: "assets/jabador-mariage-3.jpg" },
      { type: "image", src: "assets/jabador-mariage-detail.jpg" }
    ],
    sizes: SIZES_STD,
    soldOut: [],
    lead: "La tenue du marié, sobre et raffinée : tunique à col mao et pantalon assortis, finitions cousues main.",
    details: [
      ["Composition", "Tunique + pantalon"],
      ["Tissu", "Gabardine de qualité"],
      ["Col", "Col mao, sfifa et aakads"],
      ["Couleur", "Blanc cassé"],
      ["Confection", "Atelier de Fès"]
    ]
  },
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
    cardMedia: { type: "image", src: "assets/caftan-enfant-1.jpg" },
    gallery: [
      { type: "image", src: "caa1.jpg" },
      { type: "image", src: "caa2.jpg" },
       { type: "image", src: "caa3.jpg" },
       { type: "image", src: "caa4.jpg" },
       { type: "image", src: "caa5.jpg" },
       { type: "image", src: "caa6.jpg" },
       { type: "image", src: "caa7.jpg" },
       { type: "image", src: "caa8.jpg" },
    ],
    sizes: ["4", "6", "8"],
    soldOut: [],
    lead: "Un caftan enfant en flanelle, avec fermeture éclair et broderie sur la poitrine.",
    details: [
      ["Composition", "Caftan seul"],
      ["Tissu", "Flanelle"],
      ["10", "12", "14", "16" , "230DH"]
      ["Fermeture", "Fermeture éclair"],
      ["Broderie", "Sur la poitrine"],
      ["Non inclus", "Babouches"]
    ]
  },
  {
    id: "jabador-royal",
    name: "Jabador Royal",
    cat: "jabador",
    pieces: "3 pièces",
    price: 1150,
    badge: "Film",
    tone: ["#e8dfcc", "#8a6d3b"],
    cardMedia: { type: "video", src: "assets/jabador-royal.mp4" },
    gallery: [
      { type: "video", src: "assets/jabador-royal.mp4" },
      { type: "image", src: "assets/jabador-royal-1.jpg" },
      { type: "image", src: "assets/jabador-royal-2.jpg" },
      { type: "image", src: "assets/jabador-royal-3.jpg" }
    ],
    sizes: SIZES_STD,
    soldOut: [],
    lead: "Tunique jusqu'aux genoux, pantalon et cape assortis : l'allure complète du marié marocain.",
    details: [
      ["Composition", "Tunique + pantalon + cape"],
      ["Tissu", "Gabardine, cape en mousseline"],
      ["Longueur tunique", "Jusqu'aux genoux"],
      ["Couleur", "Ivoire et or"],
      ["Confection", "Atelier de Fès"]
    ]
  },
  {
    id: "tunique-velours-vert",
    name: "Tunique Velours Vert",
    cat: "jabador",
    pieces: "Tunique",
    price: 590,
    badge: "",
    tone: ["#12392f", "#b8955a"],
    cardMedia: { type: "image", src: "assets/velours-vert-1.jpg" },
    gallery: [
      { type: "image", src: "assets/velours-vert-1.jpg" },
      { type: "image", src: "assets/velours-vert-2.jpg" },
      { type: "image", src: "assets/velours-vert-detail.jpg" }
    ],
    sizes: SIZES_STD,
    soldOut: ["3XL"],
    lead: "Un velours profond, idéal pour les cérémonies d'hiver. Se porte seule avec un jean ou un chino.",
    details: [
      ["Composition", "Tunique seule"],
      ["Tissu", "Velours"],
      ["Couleur", "Vert sapin"],
      ["Entretien", "Nettoyage à sec conseillé"]
    ]
  },
 {
    id: "selham-cachemire",
    name: "Selham Cachemire",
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
        { type: "image", src: "sel6.jpeg" },
       { type: "image", src: "sel7.jpeg" }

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
    cat: "djellaba",
    pieces: "Ensemble",
    price: 530,
    badge: "Nouveau",
    tone: ["#efe7d6", "#b8955a"],
    cardMedia: { type: "image", src: "jol1.jpeg" },
    gallery: [
      { type: "image", src: "jol1.jpeg" },
     { type: "image", src: "jol2.jpeg" },
       { type: "image", src: "jol3.jpeg" },
       { type: "image", src: "jol3.jpeg" }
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
    cat: "djellaba",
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
    cat: "djellaba",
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
    cat: "djellaba",
    pieces: "Ensemble",
    price: 540,
    badge: "Nouveau",
    tone: ["#efe7d6", "#b8955a"],
    cardMedia: { type: "image", src: "jell1.jpeg" },
    gallery: [
      { type: "image", src: "jell1.jpeg" },
      { type: "image", src: "jell2.jpeg" },
       { type: "image", src: "jell3.jpeg" },
       { type: "image", src: "jell.jpeg" },
       { type: "image", src: "jell.jpeg" },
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
    name: "Djellaba Mlifa Atlanta",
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
  },
  {
    id: "gandoura-blanche",
    name: "Gandoura Blanche",
    cat: "gandoura",
    pieces: "Gandoura",
    price: 480,
    badge: "Promo",
    oldPrice: 560,
    tone: ["#f6f1e6", "#b8955a"],
    cardMedia: { type: "image", src: "assets/gandoura-1.jpg" },
    gallery: [
      { type: "image", src: "assets/gandoura-1.jpg" },
      { type: "image", src: "assets/gandoura-2.jpg" },
      { type: "image", src: "assets/gandoura-detail.jpg" }
    ],
    sizes: SIZES_STD,
    soldOut: [],
    lead: "Légère et respirante, la gandoura blanche est la tenue du quotidien et des jours de fête.",
    details: [
      ["Composition", "Gandoura"],
      ["Tissu", "Coton léger"],
      ["Couleur", "Blanc"],
      ["Entretien", "Lavage délicat à 30 °C"]
    ]
  },
  {
    id: "caftan-blanc-or",
    name: "Caftan Blanc & Or",
    cat: "caftan",
    pieces: "3 pièces",
    price: 1390,
    badge: "Film",
    tone: ["#f3ecdd", "#b8955a"],
    cardMedia: { type: "video", src: "assets/caftan-blanc-or.mp4" },
    gallery: [
      { type: "video", src: "assets/caftan-blanc-or.mp4" },
      { type: "image", src: "assets/caftan-blanc-or-1.jpg" },
      { type: "image", src: "assets/caftan-blanc-or-2.jpg" },
      { type: "image", src: "assets/caftan-blanc-or-detail.jpg" }
    ],
    sizes: SIZES_STD,
    soldOut: [],
    lead: "Le caftan des grands jours : blanc lumineux, broderies dorées sur le buste et les manches.",
    details: [
      ["Composition", "Caftan + pantalon + cape"],
      ["Tissu", "Gabardine premium"],
      ["Broderie", "Fil doré"],
      ["Couleur", "Blanc et or"]
    ]
  }
];
