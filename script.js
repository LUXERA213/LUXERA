/**
 * =========================================================
 * LUXERA — SCRIPT
 * Boutique femme / commande par Web3Forms
 * =========================================================
 * Pour modifier la boutique, touchez surtout la section
 * "PRODUITS" juste en dessous.
 * =========================================================
 */

/* ---------------------------------------------------------
   RÉGLAGES
   --------------------------------------------------------- */
const WEB3FORMS_ACCESS_KEY = "f3287688-963c-47af-bd74-fd052d7ed028";
const WEB3FORMS_ENDPOINT = "https://api.web3forms.com/submit";
const SHOP_PHONE = "0780248016";
const SHOP_PHONE_TEL = "tel:0780248016";
const SHOP_WHATSAPP = "https://wa.me/213780248016";

/* ---------------------------------------------------------
   PRODUITS
   - code   : le nom / code affiché
   - photos : liste des images dans le dossier images/
   - colors : liste des couleurs (nom + valeur CSS)
   - sizes  : tailles disponibles pour CE vêtement
   - price  : prix en DA (laisser "" pour ne rien afficher)
   --------------------------------------------------------- */
const PRODUCTS = [
  {
    code: "HH008",
    photos: ["images/HH008/1-1.PNG", "images/HH008/1-2.PNG", "images/HH008/1-3.PNG", "images/HH008/1-4.PNG", "images/HH008/1-5.PNG"],
    colors: [
      { name: "Noir",  value: "#1c1c1c" },
      { name: "Blanc", value: "#f3eeea" },
      { name: "Bleu",  value: "#6f8fae" },
      { name: "Café",  value: "#7a5a42" }
    ],
    sizes: ["Taille unique"],
    price: ""
  },
  {
    code: "78257",
    photos: ["images/2.jpg"],
    colors: [
      { name: "Rayé noir et camel", value: "repeating-linear-gradient(135deg, #2b2b2b 0 7px, #c59a72 7px 14px)" },
      { name: "Rayé noir et blanc", value: "repeating-linear-gradient(135deg, #222222 0 7px, #f3eeea 7px 14px)" },
      { name: "Rose",   value: "#d8a7b6" },
      { name: "Vert",   value: "#7e9a7a" },
      { name: "Jaune",  value: "#e2c96a" },
      { name: "Violet", value: "#8a6a93" }
    ],
    sizes: ["S", "M", "L", "XL"],
    price: ""
  },
  {
    code: "K557",
    photos: ["images/K557/3-1.jpg", "images/K557/3-2.jpg", "images/K557/3-3.jpg", "images/K557/3-4.jpg", "images/K557/3-5.jpg"],
    colors: [
      { name: "Noir",        value: "#1c1c1c" },
      { name: "Abricot",     value: "#e8c7a8" },
      { name: "Café clair",  value: "#c8a88a" },
      { name: "Blanc cassé", value: "#f1e9df" }
    ],
    sizes: ["S", "M", "L", "XL"],
    price: ""
  },
  {
    code: "W8256",
    photos: ["images/W8256/4-1.jpg", "images/W8256/4-2.jpg", "images/W8256/4-3.jpg", "images/W8256/4-4.jpg", "images/W8256/4-5.jpg"],
    colors: [
      { name: "Noir et blanc", value: "linear-gradient(135deg, #1f1f1f 0 50%, #f3eeea 50% 100%)" },
      { name: "Rose",          value: "#d8a7b6" },
      { name: "Vert",          value: "#7e9a7a" },
      { name: "Beige",         value: "#d8c7ae" },
      { name: "Blanc",         value: "#f3eeea" },
      { name: "Violet",        value: "#8a6a93" }
    ],
    sizes: ["S", "M", "L", "XL"],
    price: ""
  },
  {
    code: "F3762",
    photos: ["images/5.jpg"],
    colors: [
      { name: "Beige",    value: "#d8c7ae" },
      { name: "Taupe",    value: "#9a8f86" },
      { name: "Bordeaux", value: "#6f2f3a" },
      { name: "Gris",     value: "#9a9a9a" },
      { name: "Noir",     value: "#1c1c1c" }
    ],
    sizes: ["S", "M", "L", "XL"],
    price: ""
  },
  {
    code: "MS-03",
    photos: ["images/MS-03/6-1.jpg", "images/MS-03/6-2.jpg", "images/MS-03/6-3.jpg", "images/MS-03/6-4.jpg", "images/MS-03/6-5.jpg", "images/MS-03/6-6.jpg", "images/MS-03/6-7.jpg"],
    colors: [
      { name: "Abricot", value: "#e8c7a8" },
      { name: "Rouge",   value: "#c44747" },
      { name: "Café",    value: "#7a5a42" },
      { name: "Noir",    value: "#1c1c1c" },
      { name: "Blanc",   value: "#f3eeea" }
    ],
    sizes: ["Taille unique"],
    price: ""
  },
  {
    code: "OSM016",
    photos: ["images/OSM016/7-1.jpg", "images/OSM016/7-2.jpg", "images/OSM016/7-3.jpg", "images/OSM016/7-4.jpg", "images/OSM016/7-5.jpg"],
    colors: [
      { name: "Bordeaux", value: "#6f2f3a" },
      { name: "Marron",   value: "#6b4a36" },
      { name: "Camel",    value: "#c79a67" },
      { name: "Noir",     value: "#1c1c1c" }
    ],
    sizes: ["S/M", "L/XL"],
    price: ""
  },
  {
    code: "F3761",
    photos: ["images/8.jpg"],
    colors: [
      { name: "Taupe",    value: "#9a8f86" },
      { name: "Beige",    value: "#d8c7ae" },
      { name: "Bordeaux", value: "#6f2f3a" },
      { name: "Gris",     value: "#9a9a9a" },
      { name: "Noir",     value: "#1c1c1c" }
    ],
    sizes: ["S", "M", "L", "XL"],
    price: ""
  },
  {
    code: "BR8045",
    photos: ["images/9.jpg"],
    colors: [
      { name: "Noir",    value: "#1c1c1c" },
      { name: "Café",    value: "#7a5a42" },
      { name: "Abricot", value: "#e8c7a8" },
      { name: "Violet",  value: "#8a6a93" },
      { name: "Vert",    value: "#7e9a7a" }
    ],
    sizes: ["Taille unique"],
    price: ""
  },
  {
    code: "DM303",
    photos: ["images/10.jpg"],
    colors: [
      { name: "Beige rosé",  value: "#dcbfb2" },
      { name: "Blanc cassé", value: "#f1e9df" },
      { name: "Kaki",        value: "#8a8a6a" },
      { name: "Marine",      value: "#2f415f" },
      { name: "Noir",        value: "#1c1c1c" }
    ],
    sizes: ["M", "L", "XL", "2XL", "3XL", "4XL"],
    price: ""
  },
  {
    code: "QF9026",
    photos: ["images/QF9026/11-1.jpg", "images/QF9026/11-2.jpg", "images/QF9026/11-3.jpg"],
    colors: [
      { name: "Blanc", value: "#f3eeea" },
      { name: "Beige", value: "#d8c7ae" },
      { name: "Noir",  value: "#1c1c1c" }
    ],
    sizes: ["Taille unique"],
    price: ""
  },
  {
    code: "F3765",
    photos: ["images/F3765/12-1.jpg", "images/F3765/12-2.jpg", "images/F3765/12-3.jpg", "images/F3765/12-4.jpg", "images/F3765/12-5.jpg", "images/F3765/12-6.jpg"],
    colors: [
      { name: "Beige",  value: "#d8c7ae" },
      { name: "Taupe",  value: "#9a8f86" },
      { name: "Marron", value: "#6b4a36" },
      { name: "Gris",   value: "#9a9a9a" },
      { name: "Noir",   value: "#1c1c1c" }
    ],
    sizes: ["S", "M", "L", "XL"],
    price: ""
  },
  {
    code: "TC1930",
    photos: ["images/13.jpg"],
    colors: [
      { name: "Noir",    value: "#1c1c1c" },
      { name: "Café",    value: "#7a5a42" },
      { name: "Abricot", value: "#e8c7a8" }
    ],
    sizes: ["S", "M", "L", "XL"],
    price: ""
  },
  {
    code: "P-0409",
    photos: ["images/P-0409/14-1.JPG", "images/P-0409/14-2.jpg", "images/P-0409/14-3.jpg", "images/P-0409/14-4.jpg"],
    colors: [
      { name: "Café",  value: "#7a5a42" },
      { name: "Blanc", value: "#f3eeea" }
    ],
    sizes: ["S", "M", "L", "XL"],
    price: ""
  },
  {
    code: "Robe camel col montant",
    photos: ["images/15.jpg"],
    colors: [
      { name: "Camel", value: "#c79a67" }
    ],
    sizes: ["S", "M", "L", "XL"],
    price: ""
  },
  {
    code: "TC2131",
    photos: ["images/TC2131/16-1.jpg", "images/TC2131/16-2.jpg", "images/TC2131/16-3.jpg", "images/TC2131/16-4.jpg", "images/TC2131/16-5.jpg"],
    colors: [
      { name: "Noir",    value: "#1c1c1c" },
      { name: "Abricot", value: "#e8c7a8" },
      { name: "Café",    value: "#7a5a42" },
      { name: "Violet",  value: "#8a6a93" }
    ],
    sizes: ["S", "M", "L", "XL"],
    price: ""
  },
  {
    code: "W8260",
    photos: ["images/17.jpg"],
    colors: [
      { name: "Noir et blanc", value: "linear-gradient(135deg, #1f1f1f 0 50%, #f3eeea 50% 100%)" },
      { name: "Rose",          value: "#d8a7b6" },
      { name: "Vert",          value: "#7e9a7a" },
      { name: "Beige",         value: "#d8c7ae" },
      { name: "Blanc",         value: "#f3eeea" },
      { name: "Violet",        value: "#8a6a93" }
    ],
    sizes: ["S", "M", "L", "XL"],
    price: ""
  },
  {
    code: "F3775",
    photos: ["images/18.jpg"],
    colors: [
      { name: "Beige",  value: "#d8c7ae" },
      { name: "Taupe",  value: "#9a8f86" },
      { name: "Marron", value: "#6b4a36" },
      { name: "Gris",   value: "#9a9a9a" },
      { name: "Noir",   value: "#1c1c1c" }
    ],
    sizes: ["S", "M", "L", "XL"],
    price: ""
  },
  {
    code: "F3776",
    photos: ["images/F3776/19-1.jpg", "images/F3776/19-2.jpg", "images/F3776/19-3.jpg", "images/F3776/19-4.jpg", "images/F3776/19-5.jpg"],
    colors: [
      { name: "Taupe",       value: "#9a8f86" },
      { name: "Blanc cassé", value: "#f1e9df" },
      { name: "Marron",      value: "#6b4a36" },
      { name: "Gris",        value: "#9a9a9a" },
      { name: "Noir",        value: "#1c1c1c" }
    ],
    sizes: ["S", "M", "L", "XL"],
    price: ""
  }
];

/* ---------------------------------------------------------
   WILAYAS D'ALGÉRIE (69)
   --------------------------------------------------------- */
const WILAYAS = [
  "01 - Adrar",
  "02 - Chlef",
  "03 - Laghouat",
  "04 - Oum El Bouaghi",
  "05 - Batna",
  "06 - Béjaïa",
  "07 - Biskra",
  "08 - Béchar",
  "09 - Blida",
  "10 - Bouira",
  "11 - Tamanrasset",
  "12 - Tébessa",
  "13 - Tlemcen",
  "14 - Tiaret",
  "15 - Tizi Ouzou",
  "16 - Alger",
  "17 - Djelfa",
  "18 - Jijel",
  "19 - Sétif",
  "20 - Saïda",
  "21 - Skikda",
  "22 - Sidi Bel Abbès",
  "23 - Annaba",
  "24 - Guelma",
  "25 - Constantine",
  "26 - Médéa",
  "27 - Mostaganem",
  "28 - M'Sila",
  "29 - Mascara",
  "30 - Ouargla",
  "31 - Oran",
  "32 - El Bayadh",
  "33 - Illizi",
  "34 - Bordj Bou Arreridj",
  "35 - Boumerdès",
  "36 - El Tarf",
  "37 - Tindouf",
  "38 - Tissemsilt",
  "39 - El Oued",
  "40 - Khenchela",
  "41 - Souk Ahras",
  "42 - Tipaza",
  "43 - Mila",
  "44 - Aïn Defla",
  "45 - Naâma",
  "46 - Aïn Témouchent",
  "47 - Ghardaïa",
  "48 - Relizane",
  "49 - Timimoun",
  "50 - Bordj Badji Mokhtar",
  "51 - Ouled Djellal",
  "52 - Béni Abbès",
  "53 - In Salah",
  "54 - In Guezzam",
  "55 - Touggourt",
  "56 - Djanet",
  "57 - El M'Ghair",
  "58 - El Meniaa",
  "59 - Aflou",
  "60 - Barika",
  "61 - Ksar Chellala",
  "62 - Messaad",
  "63 - Aïn Oussera",
  "64 - Bou Saâda",
  "65 - El Abiodh Sidi Cheikh",
  "66 - El Kantara",
  "67 - Bir El Ater",
  "68 - Ksar El Boukhari",
  "69 - El Aricha"
];

/* ---------------------------------------------------------
   ÉTAT
   --------------------------------------------------------- */
let currentProduct = null;
let currentPhotoIndex = 0;
let selectedSize = "";
let selectedColor = "";
let isSubmitting = false;
let lastFocusedElement = null;

/* ---------------------------------------------------------
   UTILITAIRES
   --------------------------------------------------------- */
function escapeHtml(value) {
  return String(value)
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#39;");
}

function formatPrice(price) {
  const raw = String(price).trim();
  if (!raw) return "";
  const num = Number(raw.replace(/\s/g, "").replace(",", "."));
  if (Number.isFinite(num) && num > 0) {
    return num.toLocaleString("fr-DZ") + " DA";
  }
  // Si ce n'est pas un nombre, on affiche tel quel avec DA.
  return raw + " DA";
}

function isLightColor(value) {
  const v = String(value).toLowerCase().trim();

  // Dégradés / motifs : on se base sur les couleurs claires connues.
  if (v.includes("gradient")) {
    const lightTokens = ["#f3eeea", "#f1e9df", "#ffffff", "#d8c7ae", "#e8c7a8", "#dcbfb2", "#e2c96a"];
    return lightTokens.some(token => v.includes(token));
  }

  const hex = v.replace("#", "");
  const full = hex.length === 3
    ? hex.split("").map(ch => ch + ch).join("")
    : hex;

  if (!/^[0-9a-f]{6}$/.test(full)) return false;

  const r = parseInt(full.slice(0, 2), 16);
  const g = parseInt(full.slice(2, 4), 16);
  const b = parseInt(full.slice(4, 6), 16);
  const luminance = (0.299 * r + 0.587 * g + 0.114 * b) / 255;

  return luminance > 0.78;
}

function getProductByCode(code) {
  return PRODUCTS.find(product => product.code === code) || null;
}

function normalizePhone(value) {
  return String(value).replace(/\D/g, "");
}

function isValidAlgerianPhone(value) {
  return /^0\d{9}$/.test(normalizePhone(value));
}

/* ---------------------------------------------------------
   WILAYAS
   --------------------------------------------------------- */
function renderWilayas() {
  const select = document.getElementById("order-wilaya");
  if (!select) return;

  const options = ['<option value="">Choisir votre wilaya</option>'];
  WILAYAS.forEach(wilaya => {
    options.push(`<option value="${escapeHtml(wilaya)}">${escapeHtml(wilaya)}</option>`);
  });

  select.innerHTML = options.join("");
}

/* ---------------------------------------------------------
   GRILLE PRODUITS
   --------------------------------------------------------- */
function buildColorDots(colors) {
  return colors.map(color => {
    const lightClass = isLightColor(color.value) ? " light" : "";
    return (
      `<span class="color-dot${lightClass}" ` +
      `style="background:${escapeHtml(color.value)}" ` +
      `title="${escapeHtml(color.name)}" ` +
      `aria-label="${escapeHtml(color.name)}"></span>`
    );
  }).join("");
}

function buildProductCard(product, index) {
  const priceHtml = formatPrice(product.price);
  const image = product.photos[0];
  const colorCount = product.colors.length;
  const colorLabel = colorCount > 1 ? `${colorCount} couleurs` : "1 couleur";
  const sizes = Array.isArray(product.sizes) ? product.sizes : [];
  const sizesLabel = sizes.length ? sizes.join(" · ") : "—";

  return `
    <article class="product-card">
      <button
        class="product-media"
        type="button"
        data-product-index="${index}"
        aria-label="Voir le modèle ${escapeHtml(product.code)}"
      >
        <img
          src="${escapeHtml(image)}"
          alt="Modèle ${escapeHtml(product.code)}"
          loading="lazy"
          onerror="this.style.display='none'; this.parentElement.style.background='#e8e0d6';"
        >
        <span class="product-media-overlay" aria-hidden="true"></span>
        <span class="product-view">Voir le modèle</span>
      </button>
      <div class="product-info">
        <h3 class="product-code">${escapeHtml(product.code)}</h3>
        <div class="product-colors" aria-label="${escapeHtml(colorLabel)}">
          ${buildColorDots(product.colors)}
        </div>
        <p class="product-sizes" aria-label="Tailles disponibles">
          <span class="product-sizes-label">Tailles</span>
          <span class="product-sizes-value">${escapeHtml(sizesLabel)}</span>
        </p>
        <p class="product-price">${priceHtml ? escapeHtml(priceHtml) : ""}</p>
      </div>
    </article>
  `;
}

function renderProducts() {
  const grid = document.getElementById("products-grid");
  if (!grid) return;

  grid.innerHTML = PRODUCTS.map((product, index) => buildProductCard(product, index)).join("");
}

/* ---------------------------------------------------------
   MODALE PRODUIT
   --------------------------------------------------------- */
function openProductModal(productIndex) {
  const product = PRODUCTS[productIndex];
  if (!product) return;

  currentProduct = product;
  currentPhotoIndex = 0;
  selectedSize = "";
  selectedColor = product.colors.length === 1 ? product.colors[0].name : "";

  lastFocusedElement = document.activeElement;

  renderModalProduct();
  resetOrderForm();
  showOrderForm();

  const modal = document.getElementById("product-modal");
  modal.classList.add("is-open");
  modal.setAttribute("aria-hidden", "false");
  document.body.classList.add("modal-open");

  // Focus sur le bouton fermer pour l'accessibilité.
  window.requestAnimationFrame(() => {
    const closeBtn = document.getElementById("modal-close");
    if (closeBtn) closeBtn.focus({ preventScroll: true });
  });
}

function closeProductModal() {
  const modal = document.getElementById("product-modal");
  const lightbox = document.getElementById("lightbox");

  if (lightbox.classList.contains("is-open")) {
    closeLightbox();
  }

  modal.classList.remove("is-open");
  modal.setAttribute("aria-hidden", "true");
  document.body.classList.remove("modal-open");

  currentProduct = null;
  currentPhotoIndex = 0;
  selectedSize = "";
  selectedColor = "";
  isSubmitting = false;
  setSubmitLoading(false);
  clearFormError();

  // Rendre le focus à l'élément qui a ouvert la modale.
  if (lastFocusedElement && typeof lastFocusedElement.focus === "function") {
    lastFocusedElement.focus({ preventScroll: true });
  }
}

function renderModalProduct() {
  if (!currentProduct) return;

  const codeEl = document.getElementById("modal-product-code");
  const priceEl = document.getElementById("modal-product-price");

  codeEl.textContent = currentProduct.code;

  const price = formatPrice(currentProduct.price);
  priceEl.textContent = price;
  priceEl.style.display = price ? "block" : "none";

  renderGallery();
  renderColors();
  renderSizes();
}

/* ---------------------------------------------------------
   GALERIE
   --------------------------------------------------------- */
function renderGallery() {
  if (!currentProduct) return;

  const photos = currentProduct.photos;
  const mainImg = document.getElementById("gallery-main-img");
  const thumbs = document.getElementById("gallery-thumbs");
  const prevBtn = document.getElementById("gallery-prev");
  const nextBtn = document.getElementById("gallery-next");

  const safeIndex = Math.max(0, Math.min(currentPhotoIndex, photos.length - 1));
  currentPhotoIndex = safeIndex;

  const src = photos[safeIndex];
  mainImg.src = src;
  mainImg.alt = `Modèle ${currentProduct.code} - photo ${safeIndex + 1}`;

  const showNav = photos.length > 1;
  prevBtn.hidden = !showNav;
  nextBtn.hidden = !showNav;

  thumbs.innerHTML = photos.map((photo, index) => {
    const activeClass = index === safeIndex ? " is-active" : "";
    return `
      <button
        class="gallery-thumb${activeClass}"
        type="button"
        data-photo-index="${index}"
        aria-label="Voir la photo ${index + 1}"
        aria-pressed="${index === safeIndex ? "true" : "false"}"
      >
        <img
          src="${escapeHtml(photo)}"
          alt="Miniature ${index + 1} - ${escapeHtml(currentProduct.code)}"
          loading="lazy"
          onerror="this.parentElement.style.display='none';"
        >
      </button>
    `;
  }).join("");

  // Cacher la bande de miniatures s'il n'y a qu'une photo.
  thumbs.style.display = photos.length > 1 ? "flex" : "none";
}

function changePhoto(newIndex) {
  if (!currentProduct) return;
  const total = currentProduct.photos.length;
  if (total === 0) return;

  // Boucle infinie.
  currentPhotoIndex = (newIndex + total) % total;
  renderGallery();

  // Garder la miniature active visible.
  const activeThumb = document.querySelector(".gallery-thumb.is-active");
  if (activeThumb) {
    activeThumb.scrollIntoView({ block: "nearest", inline: "nearest", behavior: "smooth" });
  }
}

/* ---------------------------------------------------------
   COULEURS
   --------------------------------------------------------- */
function renderColors() {
  if (!currentProduct) return;

  const container = document.getElementById("modal-colors");
  const colors = currentProduct.colors;

  container.innerHTML = colors.map((color, index) => {
    const isSelected = selectedColor === color.name;
    const selectedClass = isSelected ? " is-selected" : "";
    const lightClass = isLightColor(color.value) ? " light" : "";

    return `
      <button
        class="color-btn${selectedClass}"
        type="button"
        data-color-index="${index}"
        aria-pressed="${isSelected ? "true" : "false"}"
        aria-label="Couleur ${escapeHtml(color.name)}"
        title="${escapeHtml(color.name)}"
      >
        <span class="color-swatch${lightClass}" style="background:${escapeHtml(color.value)}"></span>
        <span class="color-name">${escapeHtml(color.name)}</span>
      </button>
    `;
  }).join("");
}

function selectColor(colorName) {
  selectedColor = colorName;
  renderColors();
}

/* ---------------------------------------------------------
   TAILLES
   --------------------------------------------------------- */
function renderSizes() {
  if (!currentProduct) return;

  const container = document.getElementById("modal-sizes");
  const sizes = currentProduct.sizes;

  container.innerHTML = sizes.map((size, index) => {
    const isSelected = selectedSize === size;
    const selectedClass = isSelected ? " is-selected" : "";

    return `
      <button
        class="size-btn${selectedClass}"
        type="button"
        data-size-index="${index}"
        aria-pressed="${isSelected ? "true" : "false"}"
      >
        ${escapeHtml(size)}
      </button>
    `;
  }).join("");

  // Si le vêtement n'a qu'une seule taille, on peut la présélectionner
  // pour faciliter la commande.
  if (sizes.length === 1 && !selectedSize) {
    selectedSize = sizes[0];
    renderSizes();
  }
}

function selectSize(size) {
  selectedSize = size;
  renderSizes();
  hideSizeHint();
  clearFormError();
}

/* ---------------------------------------------------------
   LIGHTBOX (PLEIN ÉCRAN)
   --------------------------------------------------------- */
function openLightbox() {
  if (!currentProduct) return;

  const lightbox = document.getElementById("lightbox");
  updateLightboxImage();

  lightbox.classList.add("is-open");
  lightbox.setAttribute("aria-hidden", "false");

  // Le body est déjà en modal-open.
  window.requestAnimationFrame(() => {
    document.getElementById("lightbox-close").focus({ preventScroll: true });
  });
}

function closeLightbox() {
  const lightbox = document.getElementById("lightbox");
  lightbox.classList.remove("is-open");
  lightbox.setAttribute("aria-hidden", "true");

  // Revenir au focus sur l'image principale.
  const mainBtn = document.getElementById("gallery-main-btn");
  if (mainBtn && document.getElementById("product-modal").classList.contains("is-open")) {
    mainBtn.focus({ preventScroll: true });
  }
}

function updateLightboxImage() {
  if (!currentProduct) return;

  const photos = currentProduct.photos;
  const img = document.getElementById("lightbox-img");
  const counter = document.getElementById("lightbox-counter");
  const prevBtn = document.getElementById("lightbox-prev");
  const nextBtn = document.getElementById("lightbox-next");

  const safeIndex = Math.max(0, Math.min(currentPhotoIndex, photos.length - 1));
  currentPhotoIndex = safeIndex;

  img.src = photos[safeIndex];
  img.alt = `Modèle ${currentProduct.code} - photo ${safeIndex + 1} sur ${photos.length}`;
  counter.textContent = photos.length > 1 ? `${safeIndex + 1} / ${photos.length}` : "";

  const showNav = photos.length > 1;
  prevBtn.hidden = !showNav;
  nextBtn.hidden = !showNav;
}

function lightboxChangePhoto(newIndex) {
  if (!currentProduct) return;
  const total = currentProduct.photos.length;
  if (total === 0) return;

  currentPhotoIndex = (newIndex + total) % total;
  renderGallery();
  updateLightboxImage();
}

/* ---------------------------------------------------------
   FORMULAIRE
   --------------------------------------------------------- */
function resetOrderForm() {
  const form = document.getElementById("order-form");
  if (form) form.reset();

  clearFormError();
  hideSizeHint();
  clearFieldErrors();
}

function clearFieldErrors() {
  const fields = document.querySelectorAll(".field-input");
  fields.forEach(field => field.classList.remove("has-error"));
}

function showFormError(message) {
  const box = document.getElementById("form-error");
  box.textContent = message;
  box.classList.add("is-visible");
}

function clearFormError() {
  const box = document.getElementById("form-error");
  box.textContent = "";
  box.classList.remove("is-visible");
}

function showSizeHint() {
  const hint = document.getElementById("size-hint");
  hint.classList.add("is-visible");
}

function hideSizeHint() {
  const hint = document.getElementById("size-hint");
  hint.classList.remove("is-visible");
}

function showOrderForm() {
  document.getElementById("order-form").classList.remove("is-hidden");
  document.getElementById("order-success").classList.remove("is-visible");
}

function showOrderSuccess() {
  document.getElementById("order-form").classList.add("is-hidden");
  document.getElementById("order-success").classList.add("is-visible");
}

function setSubmitLoading(loading) {
  const btn = document.getElementById("buy-btn");
  if (!btn) return;

  isSubmitting = loading;
  btn.disabled = loading;
  btn.classList.toggle("is-loading", loading);
}

function getFormData() {
  return {
    name: document.getElementById("order-name").value.trim(),
    phone: document.getElementById("order-phone").value.trim(),
    wilaya: document.getElementById("order-wilaya").value.trim()
  };
}

function validateOrder() {
  const { name, phone, wilaya } = getFormData();
  const nameInput = document.getElementById("order-name");
  const phoneInput = document.getElementById("order-phone");
  const wilayaInput = document.getElementById("order-wilaya");

  clearFieldErrors();
  clearFormError();
  hideSizeHint();

  if (!selectedSize) {
    showSizeHint();
    showFormError("Veuillez choisir une taille avant de commander.");
    const firstSize = document.querySelector(".size-btn");
    if (firstSize) firstSize.focus({ preventScroll: false });
    return false;
  }

  if (name.length < 2) {
    nameInput.classList.add("has-error");
    showFormError("Veuillez entrer votre nom complet.");
    nameInput.focus();
    return false;
  }

  const normalizedPhone = normalizePhone(phone);
  if (!isValidAlgerianPhone(normalizedPhone)) {
    phoneInput.classList.add("has-error");
    showFormError("Veuillez entrer un numéro de téléphone algérien valide : 10 chiffres, qui commence par 0.");
    phoneInput.focus();
    return false;
  }

  if (!wilaya) {
    wilayaInput.classList.add("has-error");
    showFormError("Veuillez choisir votre wilaya.");
    wilayaInput.focus();
    return false;
  }

  return true;
}

/* ---------------------------------------------------------
   ENVOI COMMANDE (Web3Forms)
   --------------------------------------------------------- */
async function submitOrder(event) {
  event.preventDefault();

  if (isSubmitting) return;
  if (!currentProduct) return;
  if (!validateOrder()) return;

  const { name, phone, wilaya } = getFormData();
  const normalizedPhone = normalizePhone(phone);

  const payload = {
    access_key: WEB3FORMS_ACCESS_KEY,
    subject: "Nouvelle commande LUXERA - " + currentProduct.code,
    from_name: "LUXERA Boutique",
    botcheck: "",
    "Code du vêtement": currentProduct.code,
    "Couleur choisie": selectedColor || "Non précisée",
    "Taille": selectedSize,
    "Nom complet": name,
    "Téléphone": normalizedPhone,
    "Wilaya": wilaya,
    "Note": "Prix et livraison à confirmer par téléphone",
    message:
      "Nouvelle commande LUXERA\n\n" +
      "Code du vêtement : " + currentProduct.code + "\n" +
      "Couleur choisie : " + (selectedColor || "Non précisée") + "\n" +
      "Taille : " + selectedSize + "\n" +
      "Nom complet : " + name + "\n" +
      "Téléphone : " + normalizedPhone + "\n" +
      "Wilaya : " + wilaya + "\n" +
      "Note : Prix et livraison à confirmer par téléphone"
  };

  setSubmitLoading(true);
  clearFormError();

  try {
    const response = await fetch(WEB3FORMS_ENDPOINT, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        "Accept": "application/json"
      },
      body: JSON.stringify(payload)
    });

    const result = await response.json().catch(() => null);

    if (response.ok && result && result.success) {
      showOrderSuccess();
      document.getElementById("order-form").reset();
    } else {
      const apiMessage = (result && (result.message || result.error)) ? String(result.message || result.error) : "";
      showFormError(
        "L'envoi n'a pas abouti. Veuillez réessayer ou nous appeler au " + SHOP_PHONE + ". " +
        (apiMessage ? "(" + apiMessage + ")" : "")
      );
    }
  } catch (error) {
    showFormError(
      "Impossible d'envoyer la commande pour le moment. Vérifiez votre connexion, puis réessayez. " +
      "Vous pouvez aussi nous appeler au " + SHOP_PHONE + "."
    );
  } finally {
    setSubmitLoading(false);
  }
}

/* ---------------------------------------------------------
   ÉVÉNEMENTS
   --------------------------------------------------------- */
function bindEvents() {
  const grid = document.getElementById("products-grid");
  const modal = document.getElementById("product-modal");
  const closeBtn = document.getElementById("modal-close");
  const orderForm = document.getElementById("order-form");
  const successCloseBtn = document.getElementById("success-close-btn");

  // Ouvrir un produit (délégation).
  grid.addEventListener("click", function (event) {
    const button = event.target.closest("[data-product-index]");
    if (!button) return;

    const index = Number(button.getAttribute("data-product-index"));
    if (Number.isNaN(index)) return;

    openProductModal(index);
  });

  // Fermer la modale.
  closeBtn.addEventListener("click", closeProductModal);

  // Fermer en cliquant en dehors.
  modal.addEventListener("click", function (event) {
    if (event.target === modal) {
      closeProductModal();
    }
  });

  // Bouton "Continuer mes achats".
  successCloseBtn.addEventListener("click", closeProductModal);

  // Galerie : miniatures.
  document.getElementById("gallery-thumbs").addEventListener("click", function (event) {
    const thumb = event.target.closest("[data-photo-index]");
    if (!thumb) return;

    const index = Number(thumb.getAttribute("data-photo-index"));
    if (Number.isNaN(index)) return;

    changePhoto(index);
  });

  // Galerie : précédent / suivant.
  document.getElementById("gallery-prev").addEventListener("click", function () {
    changePhoto(currentPhotoIndex - 1);
  });

  document.getElementById("gallery-next").addEventListener("click", function () {
    changePhoto(currentPhotoIndex + 1);
  });

  // Ouvrir la lightbox.
  document.getElementById("gallery-main-btn").addEventListener("click", openLightbox);

  // Lightbox.
  document.getElementById("lightbox-close").addEventListener("click", closeLightbox);
  document.getElementById("lightbox-prev").addEventListener("click", function () {
    lightboxChangePhoto(currentPhotoIndex - 1);
  });
  document.getElementById("lightbox-next").addEventListener("click", function () {
    lightboxChangePhoto(currentPhotoIndex + 1);
  });

  // Fermer la lightbox en cliquant sur le fond.
  document.getElementById("lightbox").addEventListener("click", function (event) {
    const lightbox = document.getElementById("lightbox");
    if (event.target === lightbox) {
      closeLightbox();
    }
  });

  // Couleurs (délégation).
  document.getElementById("modal-colors").addEventListener("click", function (event) {
    const btn = event.target.closest("[data-color-index]");
    if (!btn || !currentProduct) return;

    const index = Number(btn.getAttribute("data-color-index"));
    const color = currentProduct.colors[index];
    if (!color) return;

    selectColor(color.name);
  });

  // Tailles (délégation).
  document.getElementById("modal-sizes").addEventListener("click", function (event) {
    const btn = event.target.closest("[data-size-index]");
    if (!btn || !currentProduct) return;

    const index = Number(btn.getAttribute("data-size-index"));
    const size = currentProduct.sizes[index];
    if (!size) return;

    selectSize(size);
  });

  // Soumission du formulaire.
  orderForm.addEventListener("submit", submitOrder);

  // Nettoyer l'erreur quand l'utilisateur corrige.
  document.getElementById("order-name").addEventListener("input", function () {
    this.classList.remove("has-error");
    clearFormError();
  });

  document.getElementById("order-phone").addEventListener("input", function () {
    this.value = this.value.replace(/[^\d\s+]/g, "");
    this.classList.remove("has-error");
    clearFormError();
  });

  document.getElementById("order-wilaya").addEventListener("change", function () {
    this.classList.remove("has-error");
    clearFormError();
  });

  // Clavier : Échap + flèches.
  document.addEventListener("keydown", handleKeydown);
}

function handleKeydown(event) {
  const modalOpen = document.getElementById("product-modal").classList.contains("is-open");
  const lightboxOpen = document.getElementById("lightbox").classList.contains("is-open");

  if (!modalOpen && !lightboxOpen) return;

  if (event.key === "Escape") {
    event.preventDefault();
    if (lightboxOpen) {
      closeLightbox();
    } else {
      closeProductModal();
    }
    return;
  }

  if (event.key === "ArrowLeft") {
    if (lightboxOpen) {
      event.preventDefault();
      lightboxChangePhoto(currentPhotoIndex - 1);
    } else if (modalOpen && currentProduct && currentProduct.photos.length > 1) {
      // On évite de voler les flèches dans les champs du formulaire.
      const tag = (document.activeElement && document.activeElement.tagName) || "";
      if (tag !== "INPUT" && tag !== "SELECT" && tag !== "TEXTAREA") {
        event.preventDefault();
        changePhoto(currentPhotoIndex - 1);
      }
    }
    return;
  }

  if (event.key === "ArrowRight") {
    if (lightboxOpen) {
      event.preventDefault();
      lightboxChangePhoto(currentPhotoIndex + 1);
    } else if (modalOpen && currentProduct && currentProduct.photos.length > 1) {
      const tag = (document.activeElement && document.activeElement.tagName) || "";
      if (tag !== "INPUT" && tag !== "SELECT" && tag !== "TEXTAREA") {
        event.preventDefault();
        changePhoto(currentPhotoIndex + 1);
      }
    }
  }
}

/* ---------------------------------------------------------
   DÉMARRAGE
   --------------------------------------------------------- */
function init() {
  renderWilayas();
  renderProducts();
  bindEvents();
}

if (document.readyState === "loading") {
  document.addEventListener("DOMContentLoaded", init);
} else {
  init();
}
