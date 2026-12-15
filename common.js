/* ============ Fonctions partagées ============ */
const fmt = (n) => new Intl.NumberFormat("fr-FR").format(n) + " " + CONFIG.CURRENCY;

/* Visuel de remplacement élégant (si une photo/vidéo manque) */
function placeholder(p, label) {
  const [a, b] = p.tone || ["#efe7d6", "#b8955a"];
  const svg = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 600 800">
  <defs><linearGradient id="g" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="${a}"/><stop offset="1" stop-color="${b}"/></linearGradient></defs>
  <rect width="600" height="800" fill="url(#g)"/>
  <path d="M225 170 L300 140 L375 170 L480 255 L446 335 L404 302 L412 650 L188 650 L196 302 L154 335 L120 255 Z" fill="rgba(255,255,255,.2)" stroke="rgba(255,255,255,.55)" stroke-width="3"/>
  <path d="M300 140 L300 650" stroke="rgba(255,255,255,.45)" stroke-width="3" stroke-dasharray="6 8"/>
  <text x="300" y="720" text-anchor="middle" font-family="Georgia,serif" font-size="30" fill="rgba(255,255,255,.95)">${p.name.replace(/&/g, "&amp;")}</text>
  <text x="300" y="758" text-anchor="middle" font-family="Arial,sans-serif" font-size="16" letter-spacing="6" fill="rgba(255,255,255,.75)">${(label || "ASSALATFES").toUpperCase()}</text>
</svg>`;
  return "data:image/svg+xml;charset=utf-8," + encodeURIComponent(svg);
}

/* Crée un élément image ou vidéo (avec repli si fichier absent) */
function mediaEl(item, p, opts = {}) {
  if (item.type === "video") {
    const v = document.createElement("video");
    v.src = item.src;
    v.muted = true;
    v.loop = true;
    v.playsInline = true;
    v.setAttribute("playsinline", "");
    v.preload = opts.thumb ? "metadata" : "auto";
    if (opts.controls) v.controls = true;
    if (opts.autoplay) v.autoplay = true;
    v.addEventListener("error", () => {
      const img = document.createElement("img");
      img.src = placeholder(p, "Film");
      img.alt = p.name;
      v.replaceWith(img);
    }, { once: true });
    return v;
  }
  const img = document.createElement("img");
  img.src = item.src;
  img.alt = p.name;
  img.loading = opts.eager ? "eager" : "lazy";
  img.decoding = "async";
  img.addEventListener("error", () => { img.src = placeholder(p); }, { once: true });
  return img;
}

/* Joue les vidéos uniquement quand elles sont visibles (économise la batterie/données) */
function autoplayWhenVisible(root = document) {
  const vids = root.querySelectorAll("video[data-auto]");
  if (!("IntersectionObserver" in window)) { vids.forEach(v => v.play().catch(() => {})); return; }
  const io = new IntersectionObserver((entries) => {
    entries.forEach(e => {
      const v = e.target;
      if (e.isIntersecting) v.play().catch(() => {});
      else v.pause();
    });
  }, { threshold: 0.25 });
  vids.forEach(v => io.observe(v));
}

/* Menu mobile + année */
document.addEventListener("DOMContentLoaded", () => {
  const b = document.querySelector(".burger"), n = document.querySelector(".nav");
  if (b && n) b.addEventListener("click", () => n.classList.toggle("open"));
  document.querySelectorAll("[data-year]").forEach(el => el.textContent = new Date().getFullYear());
  document.querySelectorAll("[data-wa]").forEach(a => {
    a.href = "https://wa.me/" + CONFIG.WHATSAPP + "?text=" + encodeURIComponent("Bonjour " + CONFIG.STORE_NAME + ", j'ai une question.");
  });
});
