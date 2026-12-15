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
    id: "caftan-vert-or",
    name: "Caftan Vert & Or",
    cat: "caftan",
    pieces: "3 pièces",
    price: 1390,
    badge: "Film",
    tone: ["#1d5444", "#d9c08e"],
    cardMedia: { type: "video", src: "assets/caftan-vert-or.mp4" },
    gallery: [
      { type: "video", src: "assets/caftan-vert-or.mp4" },
      { type: "image", src: "assets/caftan-vert-or-1.jpg" },
      { type: "image", src: "assets/caftan-vert-or-2.jpg" },
      { type: "image", src: "assets/caftan-vert-or-detail.jpg" }
    ],
    sizes: SIZES_STD,
    soldOut: ["S"],
    lead: "Le vert du henné rehaussé de broderies dorées. Une pièce de cérémonie qui se remarque sans rien forcer.",
    details: [
      ["Composition", "Caftan + pantalon + cape"],
      ["Tissu", "Gabardine premium"],
      ["Broderie", "Fil doré, passementerie à la main"],
      ["Couleur", "Vert profond et or"],
      ["Occasion", "Henné, fiançailles, mariage"]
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
    id: "selham-burnous",
    name: "Selham (Burnous)",
    cat: "accessoires",
    pieces: "Cape",
    price: 450,
    badge: "Film",
    tone: ["#f3ecdd", "#12392f"],
    cardMedia: { type: "video", src: "assets/selham.mp4" },
    gallery: [
      { type: "video", src: "assets/selham.mp4" },
      { type: "image", src: "assets/selham-1.jpg" },
      { type: "image", src: "assets/selham-2.jpg" }
    ],
    sizes: ["Taille unique"],
    soldOut: [],
    lead: "Posé sur les épaules du marié, le selham complète le jabador avec élégance.",
    details: [
      ["Composition", "Cape à capuche"],
      ["Tissu", "Laine légère"],
      ["Couleur", "Blanc"],
      ["Taille", "Taille unique"]
    ]
  },
  {
    id: "djellaba-bleu-nuit",
    name: "Djellaba Bleu Nuit",
    cat: "djellaba",
    pieces: "Djellaba",
    price: 950,
    badge: "",
    tone: ["#1b2748", "#d9c08e"],
    cardMedia: { type: "image", src: "assets/djellaba-bleu-1.jpg" },
    gallery: [
      { type: "image", src: "assets/djellaba-bleu-1.jpg" },
      { type: "image", src: "assets/djellaba-bleu-2.jpg" },
      { type: "image", src: "assets/djellaba-bleu-3.jpg" },
      { type: "image", src: "assets/djellaba-bleu-detail.jpg" }
    ],
    sizes: SIZES_STD,
    soldOut: [],
    lead: "La djellaba à capuche, coupe droite, pour la prière du vendredi comme pour les fêtes.",
    details: [
      ["Composition", "Djellaba à capuche"],
      ["Tissu", "Laine fine"],
      ["Couleur", "Bleu nuit"],
      ["Finition", "Boutons et passementerie assortis"]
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
