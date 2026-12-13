/* ==================================================================
   BELLA MODE — logique du site (JavaScript pur, sans compilation)
   ----------------------------------------------------------------
   Vous n'avez normalement PAS besoin de modifier ce fichier.
   Les réglages et les produits sont dans config.js.
   ================================================================== */

const CART_KEY = "bella-bag-v1"
const EMPTY_FORM = { name: "", phone: "", wilaya: "", address: "", notes: "" }

/* --------------------------- État -------------------------------- */

const state = {
  cart: loadCart(),
  cartOpen: false,
  stage: "bag", // bag | checkout | done
  category: "Tout",
  quickViewId: null,
  qv: { size: "", qty: 1 },
  form: { ...EMPTY_FORM },
  errors: {},
  lastOrder: null,
  menuOpen: false,
}

let toastTimer = null
let revealObserver = null

/* ------------------------ Éléments du DOM ----------------------- */

const bagCountEl = document.getElementById("bag-count")
const drawer = document.getElementById("cart-drawer")
const overlay = document.getElementById("cart-overlay")
const quickViewRoot = document.getElementById("quick-view-root")
const toastEl = document.getElementById("toast")
const toastText = document.getElementById("toast-text")
const filtersEl = document.getElementById("filters")
const gridEl = document.getElementById("product-grid")
const menuButton = document.getElementById("menu-button")
const menuIcon = document.getElementById("menu-icon")
const mobileNav = document.getElementById("mobile-nav")

/* ------------------------- Utilitaires -------------------------- */

function loadCart() {
  try {
    const raw = localStorage.getItem(CART_KEY)
    const parsed = raw ? JSON.parse(raw) : []
    return Array.isArray(parsed) ? parsed : []
  } catch {
    return []
  }
}

function saveCart() {
  try {
    localStorage.setItem(CART_KEY, JSON.stringify(state.cart))
  } catch {
    /* stockage indisponible : on continue sans persistance */
  }
}

function esc(value) {
  return String(value)
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
}

function productById(id) {
  return PRODUCTS.find((product) => product.id === id)
}

function whatsappLink(text) {
  return "https://wa.me/" + SHOP.phone + "?text=" + encodeURIComponent(text)
}

function lines() {
  return state.cart
    .map((line) => {
      const product = productById(line.id)
      if (!product) return null
      return { ...line, product, total: product.price * line.qty }
    })
    .filter(Boolean)
}

function totals() {
  const rows = lines()
  const count = rows.reduce((sum, line) => sum + line.qty, 0)
  const subtotal = rows.reduce((sum, line) => sum + line.total, 0)
  const shipping = subtotal === 0 ? 0 : subtotal >= SHOP.freeDeliveryFrom ? 0 : SHOP.deliveryFee
  return { rows, count, subtotal, shipping, total: subtotal + shipping }
}

function scrollToId(id) {
  closeMenu()
  const el = document.getElementById(id)
  if (el) el.scrollIntoView({ behavior: "smooth", block: "start" })
}

function showToast(message) {
  toastText.textContent = message
  toastEl.classList.add("is-visible")
  clearTimeout(toastTimer)
  toastTimer = setTimeout(() => toastEl.classList.remove("is-visible"), 2400)
}

/* --------------------- Textes et liens fixes -------------------- */

function applyShopInfo() {
  document.querySelectorAll('[data-shop="name"]').forEach((node) => {
    node.textContent = SHOP.name
  })
  document.querySelectorAll('[data-shop="tagline"]').forEach((node) => {
    node.textContent = SHOP.tagline
  })
  document.querySelectorAll('[data-shop="email"]').forEach((node) => {
    node.textContent = SHOP.email
  })

  const links = {
    "whatsapp-info": whatsappLink("Bonjour " + SHOP.name + ", je voudrais des informations."),
    "whatsapp-order": whatsappLink("Bonjour " + SHOP.name + ", j'ai une question sur ma commande."),
    "whatsapp-exchange": whatsappLink("Bonjour " + SHOP.name + ", je souhaite un échange."),
    instagram: "https://instagram.com/" + SHOP.instagram,
    mail: "mailto:" + SHOP.email,
  }

  document.querySelectorAll("[data-link]").forEach((node) => {
    const link = links[node.getAttribute("data-link")]
    if (link) node.setAttribute("href", link)
  })
}

/* --------------------------- Produits --------------------------- */

function renderFilters() {
  filtersEl.innerHTML = CATEGORIES.map(
    (category) => `
      <button
        class="filter-btn ${state.category === category ? "is-active" : ""}"
        data-action="filter"
        data-category="${esc(category)}"
        aria-pressed="${state.category === category}"
      >${esc(category)}</button>
    `,
  ).join("")
}

function renderProducts() {
  const list =
    state.category === "Tout"
      ? PRODUCTS
      : PRODUCTS.filter((product) => product.category === state.category)

  gridEl.innerHTML = list
    .map((product) => {
      const sizes = product.sizes
        .slice(0, 4)
        .map((size) => `<span class="size-chip">${esc(size)}</span>`)
        .join("")
      const more =
        product.sizes.length > 4
          ? `<span class="size-chip">+${product.sizes.length - 4}</span>`
          : ""

      return `
        <article class="product-card">
          <button class="card-media" data-action="open-product" data-id="${esc(product.id)}"
                  aria-label="Voir ${esc(product.name)}">
            <img src="${esc(product.image)}" alt="${esc(product.name)}" loading="lazy" />
          </button>
          ${product.badge ? `<span class="badge">${esc(product.badge)}</span>` : ""}
          <div class="card-body">
            <p class="card-cat">${esc(product.category)}</p>
            <button class="card-name" data-action="open-product" data-id="${esc(product.id)}">
              ${esc(product.name)}
            </button>
            <div class="card-price">
              <span class="price-now">${formatPrice(product.price)}</span>
              ${product.oldPrice ? `<span class="price-old">${formatPrice(product.oldPrice)}</span>` : ""}
            </div>
            <div class="card-foot">
              <div class="card-sizes" aria-hidden="true">${sizes}${more}</div>
              <button class="card-add" data-action="quick-add" data-id="${esc(product.id)}"
                      aria-label="Ajouter ${esc(product.name)} au panier">
                <svg class="icon"><use href="#i-plus"></use></svg>
              </button>
            </div>
          </div>
        </article>
      `
    })
    .join("")

  observeReveals()
}

function renderFiltersAndProducts() {
  renderFilters()
  renderProducts()
}

/* ----------------------------- Panier --------------------------- */

function renderBadge() {
  bagCountEl.textContent = String(totals().count)
}

function cartHeadHtml() {
  const { count } = totals()
  const eyebrow =
    state.stage === "done" ? "Commande" : state.stage === "checkout" ? "Livraison" : "Votre panier"
  const title =
    state.stage === "done"
      ? "C'est prêt !"
      : state.stage === "checkout"
        ? "Vos coordonnées"
        : `${count} article${count > 1 ? "s" : ""}`

  return `
    <div class="cart-head">
      <div>
        <p class="eyebrow">${eyebrow}</p>
        <h2 class="cart-title">${title}</h2>
      </div>
      <button class="icon-button" data-action="close-cart" aria-label="Fermer le panier">
        <svg class="icon"><use href="#i-close"></use></svg>
      </button>
    </div>
  `
}

function bagBodyHtml() {
  const { rows, count, subtotal, shipping, total } = totals()

  if (rows.length === 0) {
    return `
      <div class="cart-body">
        <div class="cart-empty">
          <span class="cart-empty-icon">
            <svg class="icon"><use href="#i-bag"></use></svg>
          </span>
          <p>Votre panier est vide.</p>
          <button class="btn btn-primary" data-action="continue-shopping">Voir la boutique</button>
        </div>
      </div>
    `
  }

  const freeRemaining = Math.max(0, SHOP.freeDeliveryFrom - subtotal)
  const freeProgress = Math.min(100, (subtotal / SHOP.freeDeliveryFrom) * 100)

  const items = rows
    .map((line) => {
      const key = line.id + "::" + line.size
      return `
        <div class="cart-item">
          <img src="${esc(line.product.image)}" alt="${esc(line.product.name)}" />
          <div class="cart-item-info">
            <div class="cart-item-top">
              <div>
                <span class="cart-item-cat">${esc(line.product.category)}</span>
                <h3>${esc(line.product.name)}</h3>
                <span class="cart-item-size">Taille : ${esc(line.size)}</span>
              </div>
              <button class="cart-remove" data-action="remove-line" data-key="${esc(key)}"
                      aria-label="Retirer ${esc(line.product.name)}">
                <svg class="icon"><use href="#i-close"></use></svg>
              </button>
            </div>
            <div class="cart-item-bottom">
              <div class="qty">
                <button data-action="qty" data-key="${esc(key)}" data-delta="-1"
                        aria-label="Diminuer la quantité">
                  <svg class="icon"><use href="#i-minus"></use></svg>
                </button>
                <span>${line.qty}</span>
                <button data-action="qty" data-key="${esc(key)}" data-delta="1"
                        aria-label="Augmenter la quantité">
                  <svg class="icon"><use href="#i-plus"></use></svg>
                </button>
              </div>
              <strong class="cart-item-price">${formatPrice(line.total)}</strong>
            </div>
          </div>
        </div>
      `
    })
    .join("")

  return `
    <div class="cart-body">
      <div class="free-ship">
        <p>${
          freeRemaining === 0
            ? "Livraison offerte 🎉"
            : "Plus que " + formatPrice(freeRemaining) + " pour la livraison offerte"
        }</p>
        <div class="free-ship-track">
          <div class="free-ship-bar" style="width: ${freeProgress}%"></div>
        </div>
      </div>

      <div class="cart-items">${items}</div>

      <div class="cart-summary">
        <div class="summary-row">
          <span>Sous-total</span>
          <span>${formatPrice(subtotal)}</span>
        </div>
        <div class="summary-row">
          <span>Livraison</span>
          <span>${shipping === 0 ? "Offerte" : formatPrice(shipping)}</span>
        </div>
        <div class="summary-row summary-total">
          <span>Total</span>
          <strong>${formatPrice(total)}</strong>
        </div>
      </div>

      <div class="cart-actions">
        <button class="btn btn-primary btn-block" data-action="go-checkout">
          Commander
          <svg class="icon"><use href="#i-arrow"></use></svg>
        </button>
        <p class="pay-note">
          <svg class="icon"><use href="#i-shield"></use></svg>
          Aucun paiement en ligne. Vous payez à la livraison.
        </p>
      </div>
    </div>
  `
}

function checkoutBodyHtml() {
  const { rows, total } = totals()
  const form = state.form
  const errors = state.errors

  const summary = rows
    .map(
      (line) => `
        <div class="confirm-line">
          <span>
            ${esc(line.product.name)} <em>× ${line.qty}</em>${
              line.size !== "Unique" ? " · " + esc(line.size) : ""
            }
          </span>
          <span>${formatPrice(line.total)}</span>
        </div>
      `,
    )
    .join("")

  const wilayaOptions = WILAYAS.map(
    (wilaya) =>
      `<option value="${esc(wilaya)}" ${form.wilaya === wilaya ? "selected" : ""}>${esc(wilaya)}</option>`,
  ).join("")

  return `
    <form class="cart-body checkout" id="checkout-form" novalidate>
      <button type="button" class="back-link" data-action="back-to-bag">
        <svg class="icon"><use href="#i-chevron-left"></use></svg>
        Retour au panier
      </button>

      <div class="confirm-summary">
        ${summary}
        <div class="confirm-line confirm-total">
          <span>Total à payer</span>
          <strong>${formatPrice(total)}</strong>
        </div>
      </div>

      <div class="form-field">
        <label for="name">Nom complet *</label>
        <input id="name" name="name" value="${esc(form.name)}" placeholder="Ex. Amina Belkacem"
               autocomplete="name" />
        ${errors.name ? `<span class="field-error">${esc(errors.name)}</span>` : ""}
      </div>

      <div class="form-field">
        <label for="phone">Téléphone *</label>
        <input id="phone" name="phone" type="tel" value="${esc(form.phone)}"
               placeholder="0555 12 34 56" autocomplete="tel" inputmode="tel" />
        ${errors.phone ? `<span class="field-error">${esc(errors.phone)}</span>` : ""}
      </div>

      <div class="form-field">
        <label for="wilaya">Wilaya *</label>
        <select id="wilaya" name="wilaya">
          <option value="">Choisir une wilaya…</option>
          ${wilayaOptions}
        </select>
        ${errors.wilaya ? `<span class="field-error">${esc(errors.wilaya)}</span>` : ""}
      </div>

      <div class="form-field">
        <label for="address">Adresse complète *</label>
        <textarea id="address" name="address" rows="2"
                  placeholder="Cité, rue, numéro, commune…"
                  autocomplete="street-address">${esc(form.address)}</textarea>
        ${errors.address ? `<span class="field-error">${esc(errors.address)}</span>` : ""}
      </div>

      <div class="form-field">
        <label for="notes">Note (facultatif)</label>
        <textarea id="notes" name="notes" rows="2"
                  placeholder="Une précision pour la livraison ?">${esc(form.notes)}</textarea>
      </div>

      <div class="cart-actions">
        <button type="submit" class="btn btn-primary btn-block">
          <svg class="icon icon-fill"><use href="#i-whatsapp"></use></svg>
          Envoyer la commande sur WhatsApp
        </button>
        <p class="pay-note">
          <svg class="icon"><use href="#i-shield"></use></svg>
          Pas de paiement en ligne. La commande s'ouvre dans WhatsApp, vous payez à la réception.
        </p>
      </div>
    </form>
  `
}

function doneBodyHtml() {
  const order = state.lastOrder
  if (!order) return ""

  return `
    <div class="cart-body order-done">
      <span class="done-icon">
        <svg class="icon"><use href="#i-check"></use></svg>
      </span>
      <h3>Commande prête à envoyer</h3>
      <p>
        WhatsApp s'est ouvert avec le récapitulatif. Envoyez le message pour confirmer
        votre commande — nous vous répondons pour organiser la livraison.
      </p>
      <pre class="order-preview">${esc(order.message)}</pre>
      <div class="cart-actions">
        <a class="btn btn-primary btn-block" href="${esc(order.link)}" target="_blank" rel="noreferrer">
          <svg class="icon icon-fill"><use href="#i-whatsapp"></use></svg>
          Rouvrir WhatsApp
        </a>
        <button class="btn btn-ghost btn-block" data-action="continue-shopping">
          Continuer mes achats
        </button>
      </div>
    </div>
  `
}

function renderCart() {
  const body =
    state.stage === "checkout"
      ? checkoutBodyHtml()
      : state.stage === "done"
        ? doneBodyHtml()
        : bagBodyHtml()

  drawer.innerHTML = cartHeadHtml() + body
  overlay.classList.toggle("is-open", state.cartOpen)
  drawer.classList.toggle("is-open", state.cartOpen)
  syncBodyLock()
}

function openCart() {
  state.stage = "bag"
  state.errors = {}
  closeMenu()
  state.cartOpen = true
  renderCart()
}

function closeCart() {
  state.cartOpen = false
  renderCart()
}

/* --------------------------- Fiche produit ---------------------- */

function openProduct(id) {
  const product = productById(id)
  if (!product) return

  state.quickViewId = id
  state.qv = { size: product.sizes[0], qty: 1 }
  renderQuickView()
}

function closeProduct() {
  state.quickViewId = null
  renderQuickView()
}

function renderQuickView() {
  const product = state.quickViewId ? productById(state.quickViewId) : null

  if (!product) {
    quickViewRoot.innerHTML = ""
    syncBodyLock()
    return
  }

  const sizes = product.sizes
    .map(
      (size) => `
        <button type="button" class="size-option ${state.qv.size === size ? "is-active" : ""}"
                data-action="qv-size" data-size="${esc(size)}"
                aria-pressed="${state.qv.size === size}">${esc(size)}</button>
      `,
    )
    .join("")

  const colors =
    product.colors && product.colors.length
      ? `
        <div class="qv-block">
          <span class="qv-label">Couleurs</span>
          <div class="color-row">
            ${product.colors.map((color) => `<span class="color-pill">${esc(color)}</span>`).join("")}
          </div>
        </div>
      `
      : ""

  quickViewRoot.innerHTML = `
    <div class="modal-overlay is-open" data-action="close-product">
      <div class="quick-view" data-action="noop" role="dialog" aria-modal="true"
           aria-label="${esc(product.name)}">
        <button class="qv-close" data-action="close-product" aria-label="Fermer">
          <svg class="icon"><use href="#i-close"></use></svg>
        </button>

        <div class="qv-media">
          <img src="${esc(product.image)}" alt="${esc(product.name)}" />
          ${product.badge ? `<span class="badge">${esc(product.badge)}</span>` : ""}
        </div>

        <div class="qv-body">
          <p class="card-cat">${esc(product.category)}</p>
          <h2>${esc(product.name)}</h2>
          <div class="qv-price">
            <span class="price-now">${formatPrice(product.price)}</span>
            ${product.oldPrice ? `<span class="price-old">${formatPrice(product.oldPrice)}</span>` : ""}
          </div>
          <p class="qv-desc">${esc(product.description)}</p>

          ${colors}

          <div class="qv-block">
            <span class="qv-label">Taille</span>
            <div class="size-options">${sizes}</div>
          </div>

          <div class="qv-buy">
            <div class="qty qty-lg">
              <button data-action="qv-minus" aria-label="Diminuer la quantité">
                <svg class="icon"><use href="#i-minus"></use></svg>
              </button>
              <span>${state.qv.qty}</span>
              <button data-action="qv-plus" aria-label="Augmenter la quantité">
                <svg class="icon"><use href="#i-plus"></use></svg>
              </button>
            </div>
            <button class="btn btn-primary qv-add" data-action="qv-add">Ajouter au panier</button>
          </div>

          <ul class="qv-perks">
            <li><svg class="icon"><use href="#i-truck"></use></svg> Livraison dans les 58 wilayas</li>
            <li><svg class="icon"><use href="#i-shield"></use></svg> Paiement à la livraison</li>
            <li><svg class="icon"><use href="#i-refresh"></use></svg> Échange sous 7 jours</li>
          </ul>
        </div>
      </div>
    </div>
  `

  syncBodyLock()
}

/* ---------------------------- Panier ---------------------------- */

function addToCart(id, size, qty) {
  const index = state.cart.findIndex((line) => line.id === id && line.size === size)
  if (index >= 0) {
    state.cart[index] = { ...state.cart[index], qty: state.cart[index].qty + qty }
  } else {
    state.cart.push({ id, size, qty })
  }
  saveCart()
  renderBadge()
  showToast("Ajouté à votre panier")
}

function updateQty(key, delta) {
  state.cart = state.cart
    .map((line) => {
      if (line.id + "::" + line.size !== key) return line
      return { ...line, qty: Math.max(0, line.qty + delta) }
    })
    .filter((line) => line.qty > 0)

  saveCart()
  renderBadge()
  renderCart()
}

function removeLine(key) {
  state.cart = state.cart.filter((line) => line.id + "::" + line.size !== key)
  saveCart()
  renderBadge()
  renderCart()
}

/* -------------------------- Commande ---------------------------- */

function validateForm() {
  const next = {}
  if (state.form.name.trim().length < 3) next.name = "Entrez votre nom complet."

  const phone = state.form.phone.replace(/[\s.\-()]/g, "")
  if (!/^(?:\+?213|0)?[5-7]\d{8}$/.test(phone)) {
    next.phone = "Numéro invalide (ex. 0555 12 34 56)."
  }
  if (!state.form.wilaya) next.wilaya = "Choisissez votre wilaya."
  if (state.form.address.trim().length < 8) next.address = "Entrez une adresse complète."
  return next
}

function buildOrderMessage({ rows, subtotal, shipping, total, form }) {
  const items = rows
    .map((line) => {
      const size = line.size && line.size !== "Unique" ? ` (${line.size})` : ""
      return `• ${line.product.name}${size} × ${line.qty} — ${formatPrice(line.total)}`
    })
    .join("\n")

  return [
    `Bonjour ${SHOP.name} ! Je souhaite passer commande :`,
    "",
    items,
    "",
    `Sous-total : ${formatPrice(subtotal)}`,
    `Livraison : ${shipping === 0 ? "Offerte" : formatPrice(shipping)}`,
    `Total à payer à la livraison : ${formatPrice(total)}`,
    "",
    `Nom : ${form.name}`,
    `Téléphone : ${form.phone}`,
    `Wilaya : ${form.wilaya}`,
    `Adresse : ${form.address}`,
    form.notes ? `Note : ${form.notes}` : null,
    "",
    "Merci !",
  ]
    .filter((row) => row !== null)
    .join("\n")
}

function submitOrder(event) {
  event.preventDefault()

  const errors = validateForm()
  state.errors = errors

  if (Object.keys(errors).length > 0) {
    renderCart()
    return
  }

  const data = totals()
  const message = buildOrderMessage({ ...data, form: state.form })
  const link = whatsappLink(message)

  state.lastOrder = { message, link }
  state.cart = []
  saveCart()
  renderBadge()
  state.stage = "done"
  state.form = { ...EMPTY_FORM }
  state.errors = {}
  renderCart()

  window.open(link, "_blank", "noopener,noreferrer")
}

/* --------------------------- Newsletter ------------------------- */

function renderNewsletter() {
  const slot = document.getElementById("newsletter-slot")
  if (!slot) return

  slot.innerHTML = `
    <div class="newsletter-success" role="status">
      <svg class="icon"><use href="#i-check"></use></svg>
      <div>
        <strong>Merci !</strong>
        <span>Vous êtes inscrit(e) à la newsletter.</span>
      </div>
    </div>
  `
}

/* ----------------------------- Menu ----------------------------- */

function toggleMenu() {
  state.menuOpen = !state.menuOpen
  mobileNav.classList.toggle("is-open", state.menuOpen)
  menuButton.setAttribute("aria-expanded", String(state.menuOpen))
  menuButton.setAttribute("aria-label", state.menuOpen ? "Fermer le menu" : "Ouvrir le menu")
  menuIcon.innerHTML = `<use href="${state.menuOpen ? "#i-close" : "#i-menu"}"></use>`
}

function closeMenu() {
  if (!state.menuOpen) return
  state.menuOpen = false
  mobileNav.classList.remove("is-open")
  menuButton.setAttribute("aria-expanded", "false")
  menuButton.setAttribute("aria-label", "Ouvrir le menu")
  menuIcon.innerHTML = '<use href="#i-menu"></use>'
}

/* ------------------------ Corps de page ------------------------- */

function syncBodyLock() {
  const locked = state.cartOpen || Boolean(state.quickViewId)
  document.body.style.overflow = locked ? "hidden" : ""
}

function observeReveals() {
  const targets = document.querySelectorAll("[data-reveal]:not(.is-visible)")
  if (!("IntersectionObserver" in window)) {
    targets.forEach((el) => el.classList.add("is-visible"))
    return
  }

  if (!revealObserver) {
    revealObserver = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("is-visible")
            revealObserver.unobserve(entry.target)
          }
        })
      },
      { threshold: 0.14 },
    )
  }

  targets.forEach((el) => revealObserver.observe(el))
}

/* --------------------------- Actions ---------------------------- */

const actions = {
  "toggle-menu": () => toggleMenu(),
  "open-cart": () => openCart(),
  "close-cart": () => closeCart(),
  "go-checkout": () => {
    state.stage = "checkout"
    state.errors = {}
    renderCart()
  },
  "back-to-bag": () => {
    state.stage = "bag"
    state.errors = {}
    renderCart()
  },
  "continue-shopping": () => {
    closeCart()
    scrollToId("boutique")
  },
  scroll: (el) => scrollToId(el.getAttribute("data-target")),
  category: (el) => {
    state.category = el.getAttribute("data-category")
    renderFiltersAndProducts()
    scrollToId("boutique")
  },
  filter: (el) => {
    state.category = el.getAttribute("data-category")
    renderFiltersAndProducts()
  },
  "open-product": (el) => openProduct(el.getAttribute("data-id")),
  "quick-add": (el) => {
    const product = productById(el.getAttribute("data-id"))
    if (!product) return
    if (product.sizes.length === 1) {
      addToCart(product.id, product.sizes[0], 1)
    } else {
      openProduct(product.id)
    }
  },
  "close-product": () => closeProduct(),
  noop: () => {},
  "qv-size": (el) => {
    state.qv.size = el.getAttribute("data-size")
    renderQuickView()
  },
  "qv-minus": () => {
    state.qv.qty = Math.max(1, state.qv.qty - 1)
    renderQuickView()
  },
  "qv-plus": () => {
    state.qv.qty += 1
    renderQuickView()
  },
  "qv-add": () => {
    const id = state.quickViewId
    if (!id) return
    addToCart(id, state.qv.size, state.qv.qty)
    closeProduct()
    openCart()
  },
  qty: (el) => updateQty(el.getAttribute("data-key"), Number(el.getAttribute("data-delta"))),
  "remove-line": (el) => removeLine(el.getAttribute("data-key")),
}

document.addEventListener("click", (event) => {
  const el = event.target.closest("[data-action]")
  if (!el) return
  const action = actions[el.getAttribute("data-action")]
  if (action) action(el)
})

/* ------------------------ Saisie formulaire --------------------- */

function syncField(target) {
  if (!target || !target.name) return
  if (target.form && target.form.id !== "checkout-form") return
  if (!(target.name in state.form)) return
  state.form[target.name] = target.value
}

document.addEventListener("input", (event) => syncField(event.target))
document.addEventListener("change", (event) => syncField(event.target))

document.addEventListener("submit", (event) => {
  if (event.target.id === "checkout-form") {
    submitOrder(event)
    return
  }

  if (event.target.id === "newsletter-form") {
    event.preventDefault()
    const input = document.getElementById("newsletter-email")
    if (!input || !input.value || !input.checkValidity()) {
      if (input) input.reportValidity()
      return
    }
    renderNewsletter()
  }
})

/* --------------------------- Clavier ---------------------------- */

document.addEventListener("keydown", (event) => {
  if (event.key !== "Escape") return

  if (state.quickViewId) {
    closeProduct()
  } else if (state.cartOpen) {
    closeCart()
  } else {
    closeMenu()
  }
})

/* -------------------------- Démarrage --------------------------- */

applyShopInfo()
renderFiltersAndProducts()
renderBadge()
renderCart()
observeReveals()

