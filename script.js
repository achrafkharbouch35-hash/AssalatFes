
// ==========================================
// DAR GANDOURA - BOUTIQUE E-COMMERCE
// ==========================================

// 1. CONFIGURATION GOOGLE SHEETS
// Remplace cette adresse après avoir déployé Apps Script.
const GOOGLE_SCRIPT_URL = "COLLE_ICI_URL_DE_TON_GOOGLE_APPS_SCRIPT";

// 2. CATALOGUE DES PRODUITS
// Modifie les noms, prix et images selon tes vrais produits.

const products = [
  {
    id: 1,
    name: "Gandoura Royale Beige",
    category: "Gandoura",
    price: 249,
    image: "https://images.unsplash.com/photo-1617137968427-85924c800a22?auto=format&fit=crop&w=700&q=85"
  },
  {
    id: 2,
    name: "Gandoura Élégance Noire",
    category: "Gandoura",
    price: 279,
    image: "https://images.unsplash.com/photo-1598033129183-c4f50c736f10?auto=format&fit=crop&w=700&q=85"
  },
  {
    id: 3,
    name: "Jabador Traditionnel",
    category: "Jabador",
    price: 399,
    image: "https://images.unsplash.com/photo-1618354691373-d851c5c3a990?auto=format&fit=crop&w=700&q=85"
  },
  {
    id: 4,
    name: "Gandoura Premium",
    category: "Gandoura",
    price: 299,
    image: "https://images.unsplash.com/photo-1617137968427-85924c800a22?auto=format&fit=crop&w=700&q=85"
  },
  {
    id: 5,
    name: "Djellaba Classique",
    category: "Djellaba",
    price: 349,
    image: "https://images.unsplash.com/photo-1598033129183-c4f50c736f10?auto=format&fit=crop&w=700&q=85"
  },
  {
    id: 6,
    name: "Jabador Prestige",
    category: "Jabador",
    price: 449,
    image: "https://images.unsplash.com/photo-1618354691373-d851c5c3a990?auto=format&fit=crop&w=700&q=85"
  },
  {
    id: 7,
    name: "Gandoura Moderne",
    category: "Gandoura",
    price: 229,
    image: "https://images.unsplash.com/photo-1617137968427-85924c800a22?auto=format&fit=crop&w=700&q=85"
  },
  {
    id: 8,
    name: "Djellaba Premium",
    category: "Djellaba",
    price: 379,
    image: "https://images.unsplash.com/photo-1598033129183-c4f50c736f10?auto=format&fit=crop&w=700&q=85"
  }
];

// 3. VARIABLES
let cart = [];

const productGrid = document.getElementById("productGrid");
const cartDrawer = document.getElementById("cartDrawer");
const overlay = document.getElementById("overlay");
const orderModal = document.getElementById("orderModal");
const cartItems = document.getElementById("cartItems");
const cartCount = document.getElementById("cartCount");
const cartTotal = document.getElementById("cartTotal");
const formTotal = document.getElementById("formTotal");

// 4. AFFICHAGE DES PRODUITS
function displayProducts(list = products) {
  productGrid.innerHTML = "";

  document.getElementById("productTotal").textContent =
    list.length + " produit(s)";

  if (!list.length) {
    productGrid.innerHTML =
      '<div class="no-products">Aucun produit trouvé.</div>';
    return;
  }

  list.forEach(product => {
    const card = document.createElement("article");
    card.className = "product-card";

    const image = document.createElement("div");
    image.className = "product-image";

    const img = document.createElement("img");
    img.src = product.image;
    img.alt = product.name;
    img.loading = "lazy";

    image.appendChild(img);

    const category = document.createElement("p");
    category.className = "product-category";
    category.textContent = product.category;

    const name = document.createElement("h3");
    name.textContent = product.name;

    const price = document.createElement("p");
    price.className = "product-price";
    price.textContent = product.price + " DH";

    const button = document.createElement("button");
    button.className = "add-btn";
    button.textContent = "AJOUTER AU PANIER";
    button.addEventListener("click", () => addToCart(product.id));

    card.append(image, category, name, price, button);
    productGrid.appendChild(card);
  });
}

// 5. RECHERCHE ET FILTRES
function filterProducts() {
  const search = document.getElementById("searchInput")
    .value.toLowerCase().trim();

  const category = document.getElementById("categoryFilter").value;
  const sort = document.getElementById("sortFilter").value;

  let filtered = products.filter(product => {
    const matchesSearch =
      product.name.toLowerCase().includes(search) ||
      product.category.toLowerCase().includes(search);

    const matchesCategory =
      category === "Tous" || product.category === category;

    return matchesSearch && matchesCategory;
  });

  if (sort === "low") {
    filtered.sort((a, b) => a.price - b.price);
  }

  if (sort === "high") {
    filtered.sort((a, b) => b.price - a.price);
  }

  displayProducts(filtered);
}

document.getElementById("searchInput")
  .addEventListener("input", filterProducts);

document.getElementById("categoryFilter")
  .addEventListener("change", filterProducts);

document.getElementById("sortFilter")
  .addEventListener("change", filterProducts);

// 6. FILTRES DES COLLECTIONS
document.querySelectorAll(".category-card").forEach(card => {
  card.addEventListener("click", () => {
    document.getElementById("categoryFilter").value =
      card.dataset.category;

    filterProducts();
  });
});

// 7. PANIER
function addToCart(id) {
  const product = products.find(p => p.id === id);
  if (!product) return;

  const existing = cart.find(item => item.id === id);

  if (existing) {
    existing.quantity++;
  } else {
    cart.push({ ...product, quantity: 1 });
  }

  updateCart();
  showToast("Produit ajouté au panier !");
}

function updateCart() {
  cartItems.innerHTML = "";

  const totalQuantity = cart.reduce(
    (sum, item) => sum + item.quantity, 0
  );

  const total = cart.reduce(
    (sum, item) => sum + item.price * item.quantity, 0
  );

  cartCount.textContent = totalQuantity;
  cartTotal.textContent = total + " DH";
  formTotal.textContent = total + " DH";

  if (cart.length === 0) {
    cartItems.innerHTML =
      '<p class="empty-cart">Votre panier est vide.</p>';
    return;
  }

  cart.forEach(item => {
    const div = document.createElement("div");
    div.className = "cart-item";

    const img = document.createElement("img");
    img.src = item.image;
    img.alt = item.name;

    const info = document.createElement("div");
    info.className = "cart-item-info";

    const name = document.createElement("h3");
    name.textContent = item.name;

    const price = document.createElement("p");
    price.textContent = item.price + " DH";

    const controls = document.createElement("div");
    controls.className = "quantity-controls";

    const minus = document.createElement("button");
    minus.textContent = "−";
    minus.setAttribute("aria-label", "Diminuer la quantité");
    minus.addEventListener("click", () => changeQuantity(item.id, -1));

    const quantity = document.createElement("span");
    quantity.textContent = item.quantity;

    const plus = document.createElement("button");
    plus.textContent = "+";
    plus.setAttribute("aria-label", "Augmenter la quantité");
    plus.addEventListener("click", () => changeQuantity(item.id, 1));

    controls.append(minus, quantity, plus);

    const remove = document.createElement("button");
    remove.className = "remove-item";
    remove.textContent = "Supprimer";
    remove.addEventListener("click", () => removeFromCart(item.id));

    info.append(name, price, controls, remove);
    div.append(img, info);

    cartItems.appendChild(div);
  });
}

function changeQuantity(id, change) {
  const item = cart.find(p => p.id === id);
  if (!item) return;

  item.quantity += change;

  if (item.quantity <= 0) {
    cart = cart.filter(p => p.id !== id);
  }

  updateCart();
}

function removeFromCart(id) {
  cart = cart.filter(p => p.id !== id);
  updateCart();
}

function openCart() {
  cartDrawer.classList.add("active");
  overlay.classList.add("active");
}

function closeCart() {
  cartDrawer.classList.remove("active");
  overlay.classList.remove("active");
}

document.getElementById("cartBtn").addEventListener("click", openCart);
document.getElementById("closeCart").addEventListener("click", closeCart);
overlay.addEventListener("click", closeCart);

// 8. OUVERTURE DU FORMULAIRE
document.getElementById("checkoutBtn").addEventListener("click", () => {
  if (cart.length === 0) {
    showToast("Votre panier est vide !");
    return;
  }

  closeCart();
  orderModal.classList.add("active");
  formTotal.textContent = getTotal() + " DH";
});

document.getElementById("closeModal").addEventListener("click", () => {
  orderModal.classList.remove("active");
});

orderModal.addEventListener("click", event => {
  if (event.target === orderModal) {
    orderModal.classList.remove("active");
  }
});

function getTotal() {
  return cart.reduce(
    (sum, item) => sum + item.price * item.quantity, 0
  );
}

// 9. ENVOI DE LA COMMANDE VERS GOOGLE SHEETS
document.getElementById("orderForm")
  .addEventListener("submit", async function(event) {

    event.preventDefault();

    const message = document.getElementById("formMessage");
    const submitButton = document.getElementById("submitOrder");

    message.textContent = "";
    message.className = "form-message";

    if (cart.length === 0) {
      message.textContent = "Votre panier est vide.";
      message.classList.add("error");
      return;
    }

    if (
      !GOOGLE_SCRIPT_URL.startsWith("https://script.google.com/")
    ) {
      message.textContent =
        "Veuillez configurer l'adresse Google Apps Script.";
      message.classList.add("error");
      return;
    }

    const form = event.target;

    if (!form.reportValidity()) return;

    const order = {
      orderId: "DG-" + Date.now(),
      date: new Date().toLocaleString("fr-MA"),
      name: form.elements.name.value.trim(),
      phone: form.elements.phone.value.trim(),
      city: form.elements.city.value.trim(),
      address: form.elements.address.value.trim(),
      note: form.elements.note.value.trim(),
      payment: "Paiement à la livraison",
      products: cart.map(item => ({
        id: item.id,
        name: item.name,
        price: item.price,
        quantity: item.quantity
      })),
      total: getTotal()
    };

    submitButton.disabled = true;
    submitButton.textContent = "Envoi en cours...";

    try {
      // Envoi sans pré-vérification CORS.
      // La réponse Google Apps Script sera opaque côté navigateur.
      const payload = new URLSearchParams();
      payload.append("payload", JSON.stringify(order));

      await fetch(GOOGLE_SCRIPT_URL, {
        method: "POST",
        mode: "no-cors",
        body: payload
      });

      message.textContent =
        "Votre demande a été transmise. Merci ! Notre équipe vérifiera votre commande.";
      message.classList.add("success");

      showToast("Demande de commande transmise !");

      form.reset();
      cart = [];
      updateCart();

      submitButton.textContent = "Demande transmise";

      setTimeout(() => {
        orderModal.classList.remove("active");
        submitButton.disabled = false;
        submitButton.textContent = "Confirmer ma commande";
        message.textContent = "";
      }, 3500);

    } catch (error) {
      console.error("Erreur d'envoi :", error);

      message.textContent =
        "Impossible de transmettre la demande. Vérifiez votre connexion et réessayez.";
      message.classList.add("error");

      submitButton.disabled = false;
      submitButton.textContent = "Réessayer";
    }
  });

// 10. MENU MOBILE
document.getElementById("menuBtn").addEventListener("click", () => {
  document.getElementById("navigation").classList.toggle("open");
});

document.querySelectorAll("#navigation a").forEach(link => {
  link.addEventListener("click", () => {
    document.getElementById("navigation").classList.remove("open");
  });
});

// 11. NOTIFICATION
let toastTimer;

function showToast(text) {
  const toast = document.getElementById("toast");

  toast.textContent = text;
  toast.classList.add("active");

  clearTimeout(toastTimer);

  toastTimer = setTimeout(() => {
    toast.classList.remove("active");
  }, 2500);
}

// 12. INITIALISATION
displayProducts();
updateCart();

