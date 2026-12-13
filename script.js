/* ============================================================
   BELLA MODE — RÉGLAGES
   Modifiez seulement cette partie du fichier.
   ============================================================ */

// 1) Votre numéro WhatsApp, au format international :
//    213 + le numéro sans le 0.
//    0551 54 03 73  ->  213551540373
const WHATSAPP = '213551540373';

// 2) Livraison (en DA). Mettez 0 pour ne pas facturer la livraison.
const LIVRAISON = 500;

// Livraison offerte à partir de ce montant (0 pour désactiver).
const LIVRAISON_OFFERTE_DES = 8000;

// 3) Vos produits. Pour en ajouter, copiez un bloc { ... } et changez les valeurs.
//    - cat        : 'femme', 'homme' ou 'accessoires'
//    - image      : "" (aucune photo) ou "images/ma-photo.jpg"
//    - badge      : texte optionnel ("Nouveau", "Best-seller"...)
const PRODUCTS = [
  {id:1, nom:'Robe longue élégante', cat:'femme', prix:5900, tailles:['S','M','L','XL'], couleur:'#b08a4a', image:'', badge:'Nouveau'},
  {id:2, nom:'Abaya brodée', cat:'femme', prix:7500, tailles:['M','L','XL'], couleur:'#3b3a36', image:''},
  {id:3, nom:'Veste femme beige', cat:'femme', prix:6800, tailles:['S','M','L'], couleur:'#a38b6a', image:''},
  {id:4, nom:'Chemise homme blanche', cat:'homme', prix:3900, tailles:['M','L','XL','XXL'], couleur:'#6b7a8f', image:''},
  {id:5, nom:'Jean homme slim', cat:'homme', prix:4800, tailles:['38','40','42','44'], couleur:'#3f5873', image:''},
  {id:6, nom:'Veste en jean', cat:'homme', prix:6500, tailles:['M','L','XL'], couleur:'#4a6a8a', image:''},
  {id:7, nom:'Sac à main cuir', cat:'accessoires', prix:4500, tailles:['Unique'], couleur:'#7a4e2d', image:'', badge:'Best-seller'},
  {id:8, nom:'Foulard en soie', cat:'accessoires', prix:1800, tailles:['Unique'], couleur:'#8a5a7a', image:''}
];

// 4) Les 58 wilayas (rien à modifier).
const WILAYAS = `Adrar,Chlef,Laghouat,Oum El Bouaghi,Batna,Béjaïa,Biskra,Béchar,Blida,Bouira,Tamanrasset,Tébessa,Tlemcen,Tiaret,Tizi Ouzou,Alger,Djelfa,Jijel,Sétif,Saïda,Skikda,Sidi Bel Abbès,Annaba,Guelma,Constantine,Médéa,Mostaganem,M'Sila,Mascara,Ouargla,Oran,El Bayadh,Illizi,Bordj Bou Arréridj,Boumerdès,El Tarf,Tindouf,Tissemsilt,El Oued,Khenchela,Souk Ahras,Tipaza,Mila,Aïn Defla,Naâma,Aïn Témouchent,Ghardaïa,Relizane,Timimoun,Bordj Badji Mokhtar,Ouled Djellal,Béni Abbès,In Salah,In Guezzam,Touggourt,Djanet,El M'Ghair,El Meniaa`.split(',');

/* ============================================================
   À partir d'ici, c'est le fonctionnement du site.
   Vous n'avez normalement pas besoin d'y toucher.
   ============================================================ */

const $ = (sel) => document.querySelector(sel);
const CLE_PANIER = 'bella-panier-v1';

const esc = (v) =>
  String(v).replace(/[&<>"']/g, (c) => ({
    '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;'
  }[c]));

const fmt = (n) => Math.round(n).toLocaleString('fr-FR') + ' DA';
const prefSmooth = () =>
  window.matchMedia('(prefers-reduced-motion: reduce)').matches ? 'auto' : 'smooth';

// Accepte « 0551 54 03 73 », « +213 551 54 03 73 », « 00213… », etc.
function normaliserTel(valeur) {
  let chiffres = String(valeur).replace(/[^\d+]/g, '');
  if (chiffres.startsWith('+')) chiffres = chiffres.slice(1);
  if (chiffres.startsWith('00')) chiffres = chiffres.slice(2);
  if (chiffres.startsWith('213')) chiffres = '0' + chiffres.slice(3);
  return chiffres;
}

function telValide(tel) {
  return /^0\d{8,9}$/.test(tel);
}

function lienWA(texte) {
  return 'https://wa.me/' + WHATSAPP + (texte ? '?text=' + encodeURIComponent(texte) : '');
}

let filtre = 'tous';
let choix = {};
let panier = chargerPanier();

/* ----------------------------- Panier ---------------------------- */

function chargerPanier() {
  try {
    const data = JSON.parse(localStorage.getItem(CLE_PANIER) || '[]');
    if (!Array.isArray(data)) return [];
    return data
      .filter((l) => l && PRODUCTS.some((p) => p.id === Number(l.id)))
      .map((l) => ({
        id: Number(l.id),
        taille: String(l.taille || ''),
        qty: Math.min(99, Math.max(1, Math.floor(Number(l.qty) || 1)))
      }));
  } catch (err) {
    return [];
  }
}

function sauverPanier() {
  try {
    localStorage.setItem(CLE_PANIER, JSON.stringify(panier));
  } catch (err) {
    /* stockage indisponible : le panier reste utilisable */
  }
}

function produitParId(id) {
  return PRODUCTS.find((p) => p.id === Number(id));
}

function lignesPanier() {
  return panier
    .map((l, index) => {
      const produit = produitParId(l.id);
      return produit ? { ...l, index, produit } : null;
    })
    .filter(Boolean);
}

function calculs() {
  const lignes = lignesPanier();
  const count = lignes.reduce((s, l) => s + l.qty, 0);
  const sousTotal = lignes.reduce((s, l) => s + l.qty * l.produit.prix, 0);
  const livraison = !lignes.length
    ? 0
    : LIVRAISON_OFFERTE_DES > 0 && sousTotal >= LIVRAISON_OFFERTE_DES
      ? 0
      : LIVRAISON;
  const total = sousTotal + livraison;
  const reste = LIVRAISON_OFFERTE_DES > 0 ? Math.max(0, LIVRAISON_OFFERTE_DES - sousTotal) : 0;
  return { lignes, count, sousTotal, livraison, total, reste };
}

/* ----------------------------- Produits -------------------------- */

function visuelProduit(p, tailleInitiale) {
  const initial = `<span class="initial" aria-hidden="true">${esc(p.nom.trim().charAt(0).toUpperCase())}</span>`;
  if (!p.image) return initial;
  return `${initial}<img src="${esc(p.image)}" alt="${esc(p.nom)}" loading="lazy" onerror="this.remove()">`;
}

function carteProduit(p) {
  const tailles = p.tailles
    .map(
      (t) => `<button type="button" class="size" data-id="${p.id}" data-t="${esc(t)}"
        aria-pressed="${choix[p.id] === t}"
        aria-label="Taille ${esc(t)} — ${esc(p.nom)}">${esc(t)}</button>`
    )
    .join('');

  return `<article class="product" id="${esc(p.cat)}-${p.id}">
    <div class="product-img" style="background:${esc(p.couleur)}">
      ${p.badge ? `<span class="badge">${esc(p.badge)}</span>` : ''}
      ${visuelProduit(p)}
    </div>
    <div class="product-body">
      <span class="cat">${esc(p.cat)}</span>
      <h3>${esc(p.nom)}</h3>
      <div class="price">${fmt(p.prix)}</div>
      <div class="sizes" role="group" aria-label="Tailles disponibles pour ${esc(p.nom)}">${tailles}</div>
      <button type="button" class="add" data-add="${p.id}"
        aria-label="Ajouter au panier — ${esc(p.nom)}">Ajouter au panier</button>
    </div>
  </article>`;
}

function afficherProduits() {
  const liste = PRODUCTS.filter((p) => filtre === 'tous' || p.cat === filtre);
  const grille = $('#products');

  grille.innerHTML = liste.length
    ? liste.map(carteProduit).join('')
    : `<p class="empty">Aucun produit dans cette catégorie pour le moment.</p>`;

  const n = liste.length;
  $('#products-count').textContent = n
    ? `${n} produit${n > 1 ? 's' : ''} affiché${n > 1 ? 's' : ''}.`
    : 'Aucun produit affiché.';
}

function setFiltre(cat) {
  filtre = cat;
  document.querySelectorAll('.filter').forEach((f) => {
    const actif = f.dataset.cat === cat;
    f.classList.toggle('active', actif);
    f.setAttribute('aria-pressed', String(actif));
  });
  afficherProduits();
}

/* ----------------------------- Panier (suite) -------------------- */

function ligneHTML(l) {
  const p = l.produit;
  const img = p.image
    ? `<img src="${esc(p.image)}" alt="" loading="lazy" onerror="this.remove()">`
    : '';

  return `<div class="cart-line">
    <div class="cart-thumb" style="background:${esc(p.couleur)}">
      <span aria-hidden="true">${esc(p.nom.trim().charAt(0).toUpperCase())}</span>${img}
    </div>
    <div class="cart-info">
      <h4>${esc(p.nom)}</h4>
      <small>Taille ${esc(l.taille)} · ${fmt(p.prix)}</small>
      <div class="cart-line-foot">
        <div class="qty">
          <button type="button" data-action="minus" data-index="${l.index}"
            aria-label="Diminuer la quantité de ${esc(p.nom)}">−</button>
          <span aria-live="polite">${l.qty}</span>
          <button type="button" data-action="plus" data-index="${l.index}"
            aria-label="Augmenter la quantité de ${esc(p.nom)}">+</button>
        </div>
        <strong class="line-price">${fmt(p.prix * l.qty)}</strong>
      </div>
      <button type="button" class="remove" data-action="del" data-index="${l.index}">Retirer</button>
    </div>
  </div>`;
}

function majPanier(focusCible) {
  const { lignes, count, sousTotal, livraison, total, reste } = calculs();

  $('#cart-count').textContent = count;

  $('#cart-items').innerHTML = lignes.length
    ? lignes.map(ligneHTML).join('')
    : `<div class="empty">
         <p>Votre panier est vide.</p>
         <button type="button" class="btn btn-dark" data-action="browse">Voir la boutique</button>
       </div>`;

  const hint = $('#ship-hint');
  if (lignes.length && LIVRAISON_OFFERTE_DES > 0 && livraison > 0 && reste > 0) {
    hint.hidden = false;
    hint.innerHTML = `Plus que <strong>${fmt(reste)}</strong> pour la livraison offerte.`;
  } else if (lignes.length && LIVRAISON > 0 && livraison === 0) {
    hint.hidden = false;
    hint.textContent = 'Livraison offerte !';
  } else {
    hint.hidden = true;
    hint.textContent = '';
  }

  $('#cart-summary').innerHTML = lignes.length
    ? `<div class="row"><span>Sous-total</span><span>${fmt(sousTotal)}</span></div>
       <div class="row"><span>Livraison</span><span class="${livraison === 0 ? 'free' : ''}">${livraison === 0 ? 'Offerte' : fmt(livraison)}</span></div>
       <div class="row total"><span>Total</span><strong>${fmt(total)}</strong></div>`
    : '';

  $('#order-form').hidden = !lignes.length;
  sauverPanier();

  // Garde le focus sur le bouton utilisé quand la liste est reconstruite.
  if (focusCible) {
    const cible = document.querySelector(
      `[data-action="${focusCible.action}"][data-index="${focusCible.index}"]`
    );
    if (cible) cible.focus();
    else closeBtn.focus();
  }
}

/* ----------------------------- Ouverture / fermeture ------------- */

const cartEl = $('#cart');
const overlayEl = $('#overlay');
const openBtn = $('#open-cart');
const closeBtn = $('#close-cart');
let dernierFocus = null;

cartEl.inert = true;

function ouvrirPanier() {
  dernierFocus = document.activeElement;
  cartEl.classList.add('open');
  overlayEl.classList.add('show');
  cartEl.inert = false;
  cartEl.setAttribute('aria-hidden', 'false');
  openBtn.setAttribute('aria-expanded', 'true');
  document.body.classList.add('no-scroll');
  closeBtn.focus();
}

function fermerPanier() {
  if (!cartEl.classList.contains('open')) return;
  cartEl.classList.remove('open');
  overlayEl.classList.remove('show');
  cartEl.inert = true;
  cartEl.setAttribute('aria-hidden', 'true');
  openBtn.setAttribute('aria-expanded', 'false');
  document.body.classList.remove('no-scroll');
  if (dernierFocus && typeof dernierFocus.focus === 'function') dernierFocus.focus();
}

/* ----------------------------- Toast ----------------------------- */

let toastTimer;
function toast(message) {
  const el = $('#toast');
  el.textContent = message;
  el.classList.add('show');
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => el.classList.remove('show'), 2600);
}

/* ----------------------------- Confirmation ---------------------- */

function afficherConfirmation(url, total) {
  $('#cart-items').innerHTML = `<div class="order-success">
    <span class="ok" aria-hidden="true">✓</span>
    <h4>Commande prête !</h4>
    <p>Votre commande de <strong>${fmt(total)}</strong> est préparée dans WhatsApp.
       Envoyez le message pour la confirmer.</p>
    <a class="btn btn-wa" href="${esc(url)}" target="_blank" rel="noopener">Rouvrir WhatsApp</a>
    <button type="button" class="btn btn-dark" data-action="browse">Continuer mes achats</button>
  </div>`;
  $('#cart-summary').innerHTML = '';
  $('#ship-hint').hidden = true;
  $('#order-form').hidden = true;
}

/* ----------------------------- Liens WhatsApp -------------------- */

const messageInfo = 'Bonjour Bella Mode, je voudrais passer commande.';
document.querySelectorAll('.wa-link').forEach((a) => (a.href = lienWA(messageInfo)));
const topWhatsApp = $('#whatsapp-top');
if (topWhatsApp) topWhatsApp.href = lienWA(messageInfo);

/* ----------------------------- Produits : actions ---------------- */

$('#products').addEventListener('click', (e) => {
  const boutonTaille = e.target.closest('.size');
  if (boutonTaille) {
    const id = boutonTaille.dataset.id;
    const taille = boutonTaille.dataset.t;
    choix[id] = taille;
    afficherProduits();
    const nouvelle = document.querySelector(
      `.size[data-id="${CSS.escape(id)}"][data-t="${CSS.escape(taille)}"]`
    );
    if (nouvelle) nouvelle.focus();
    return;
  }

  const boutonAjout = e.target.closest('.add');
  if (!boutonAjout) return;

  const p = produitParId(boutonAjout.dataset.add);
  if (!p) return;

  const taille = choix[p.id];
  if (!taille) {
    toast('Choisissez une taille avant d’ajouter au panier.');
    const carte = boutonAjout.closest('.product');
    const premiere = carte && carte.querySelector('.size');
    if (premiere) premiere.focus();
    return;
  }

  const existante = panier.find((l) => l.id === p.id && l.taille === taille);
  if (existante) existante.qty = Math.min(99, existante.qty + 1);
  else panier.push({ id: p.id, taille, qty: 1 });

  majPanier();
  ouvrirPanier();
  toast(`${p.nom} ajouté au panier.`);
});

/* ----------------------------- Filtres --------------------------- */

document.querySelectorAll('.filter').forEach((f) => {
  f.addEventListener('click', () => setFiltre(f.dataset.cat));
});

document
  .querySelectorAll('a[href="#femme"],a[href="#homme"],a[href="#accessoires"],a[href="#tous"]')
  .forEach((a) => {
    a.addEventListener('click', (e) => {
      e.preventDefault();
      const cat = a.getAttribute('href').slice(1);
      setFiltre(cat);
      $('#boutique').scrollIntoView({ behavior: prefSmooth(), block: 'start' });
    });
  });

/* ----------------------------- Panier : actions ------------------ */

$('#cart-items').addEventListener('click', (e) => {
  const retourBoutique = e.target.closest('[data-action="browse"]');
  if (retourBoutique) {
    fermerPanier();
    $('#boutique').scrollIntoView({ behavior: prefSmooth(), block: 'start' });
    return;
  }

  const bouton = e.target.closest('[data-action]');
  if (!bouton) return;

  const index = Number(bouton.dataset.index);
  if (Number.isNaN(index) || !panier[index]) return;

  const action = bouton.dataset.action;
  if (action === 'plus') {
    panier[index].qty = Math.min(99, panier[index].qty + 1);
  } else if (action === 'minus') {
    panier[index].qty -= 1;
    if (panier[index].qty <= 0) panier.splice(index, 1);
  } else if (action === 'del') {
    panier.splice(index, 1);
  } else {
    return;
  }

  majPanier({ action, index });
});

openBtn.addEventListener('click', ouvrirPanier);
closeBtn.addEventListener('click', fermerPanier);
overlayEl.addEventListener('click', fermerPanier);

document.addEventListener('keydown', (e) => {
  if (e.key === 'Escape' && cartEl.classList.contains('open')) fermerPanier();
});

// Garde le focus à l'intérieur du panier quand il est ouvert.
cartEl.addEventListener('keydown', (e) => {
  if (e.key !== 'Tab') return;
  const focusables = [...cartEl.querySelectorAll('button:not([disabled]), input:not([disabled]), select:not([disabled]), a[href]')]
    .filter((el) => el.offsetParent !== null);
  if (!focusables.length) return;
  const premier = focusables[0];
  const dernier = focusables[focusables.length - 1];
  if (e.shiftKey && document.activeElement === premier) {
    e.preventDefault();
    dernier.focus();
  } else if (!e.shiftKey && document.activeElement === dernier) {
    e.preventDefault();
    premier.focus();
  }
});

/* ----------------------------- Wilayas --------------------------- */

WILAYAS.forEach((w, i) => {
  const option = document.createElement('option');
  option.value = `${i + 1} - ${w}`;
  option.textContent = `${i + 1} - ${w}`;
  $('#f-wilaya').appendChild(option);
});

/* ----------------------------- Commande -------------------------- */

$('#order-form').addEventListener('submit', (e) => {
  e.preventDefault();

  const { lignes, sousTotal, livraison, total } = calculs();
  if (!lignes.length) {
    toast('Votre panier est vide.');
    return;
  }

  const nom = $('#f-nom').value.trim();
  const tel = normaliserTel($('#f-tel').value);
  const wilaya = $('#f-wilaya').value;
  const adresse = $('#f-adresse').value.trim();

  if (!nom || !tel || !wilaya || !adresse) {
    toast('Merci de compléter vos coordonnées.');
    return;
  }

  if (!telValide(tel)) {
    toast('Numéro de téléphone invalide. Exemple : 0551 54 03 73.');
    $('#f-tel').focus();
    return;
  }

  const message = [
    'Nouvelle commande — Bella Mode',
    '',
    ...lignes.map(
      (l) => `• ${l.produit.nom} (taille ${l.taille}) × ${l.qty} = ${fmt(l.produit.prix * l.qty)}`
    ),
    '',
    `Sous-total : ${fmt(sousTotal)}`,
    `Livraison : ${livraison === 0 ? 'offerte' : fmt(livraison)}`,
    `Total : ${fmt(total)} (paiement à la livraison)`,
    '',
    `Nom : ${nom}`,
    `Téléphone : ${tel}`,
    `Wilaya : ${wilaya}`,
    `Adresse : ${adresse}`
  ].join('\n');

  const url = lienWA(message);
  window.open(url, '_blank', 'noopener');

  afficherConfirmation(url, total);

  panier = [];
  sauverPanier();
  $('#cart-count').textContent = '0';
  $('#order-form').reset();
});

/* ----------------------------- Démarrage ------------------------- */

afficherProduits();
majPanier();
