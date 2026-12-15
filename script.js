/* ============================================================
   BELLA MODE — RÉGLAGES (modifiez seulement cette partie)
   ============================================================ */

// Clé Web3Forms : les commandes et les avis arrivent dans votre e-mail.
const WEB3FORMS_KEY = '16f6b4f7-b8b3-4dc9-8028-e27d20d6f326';

// Livraison (en DA). Mettez 0 pour ne pas facturer la livraison.
const LIVRAISON = 500;
const LIVRAISON_OFFERTE_DES = 8000;

// Produits. Pour en ajouter, copiez un bloc { ... } et changez les valeurs.
// image : "" (aucune photo) ou "images/ma-photo.jpg"
const PRODUCTS = [
  {id:1, nom:'Robe longue élégante', prix:5900, tailles:['S','M','L','XL'], couleur:'#b08a4a', image:'', badge:'Nouveau', desc:'Robe longue fluide, coupe élégante. Idéale pour les soirées et les occasions.'},
  {id:2, nom:'Abaya brodée', prix:7500, tailles:['M','L','XL'], couleur:'#3b3a36', image:'', desc:'Abaya avec broderies fines, tissu léger et confortable.'},
  {id:3, nom:'Veste femme beige', prix:6800, tailles:['S','M','L'], couleur:'#a38b6a', image:'', desc:'Veste beige structurée, parfaite pour la mi-saison.'},
  {id:4, nom:'Robe d\'été fleurie', prix:4900, tailles:['S','M','L'], couleur:'#8a5a7a', image:'', desc:'Robe légère à motifs fleuris, confortable au quotidien.'}
];

const WILAYAS = `Adrar,Chlef,Laghouat,Oum El Bouaghi,Batna,Béjaïa,Biskra,Béchar,Blida,Bouira,Tamanrasset,Tébessa,Tlemcen,Tiaret,Tizi Ouzou,Alger,Djelfa,Jijel,Sétif,Saïda,Skikda,Sidi Bel Abbès,Annaba,Guelma,Constantine,Médéa,Mostaganem,M'Sila,Mascara,Ouargla,Oran,El Bayadh,Illizi,Bordj Bou Arréridj,Boumerdès,El Tarf,Tindouf,Tissemsilt,El Oued,Khenchela,Souk Ahras,Tipaza,Mila,Aïn Defla,Naâma,Aïn Témouchent,Ghardaïa,Relizane,Timimoun,Bordj Badji Mokhtar,Ouled Djellal,Béni Abbès,In Salah,In Guezzam,Touggourt,Djanet,El M'Ghair,El Meniaa`.split(',');

/* ============================================================
   Fonctionnement du site (normalement, rien à modifier)
   ============================================================ */

const $ = (s) => document.querySelector(s);
const CLE_PANIER = 'bella-panier-v2';
const esc = (v) => String(v).replace(/[&<>"']/g, (c) => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const fmt = (n) => Math.round(n).toLocaleString('fr-FR') + ' DA';

function normaliserTel(v) {
  let c = String(v).replace(/[^\d+]/g, '');
  if (c.startsWith('+')) c = c.slice(1);
  if (c.startsWith('00')) c = c.slice(2);
  if (c.startsWith('213')) c = '0' + c.slice(3);
  return c;
}
const telValide = (t) => /^0\d{8,9}$/.test(t);

let panier = chargerPanier();
let produitOuvert = null;
let tailleChoisie = '';

/* ---- Envoi vers votre e-mail (Web3Forms) ---- */
async function envoyerEmail(sujet, champs) {
  const reponse = await fetch('https://api.web3forms.com/submit', {
    method: 'POST',
    headers: {'Content-Type': 'application/json', 'Accept': 'application/json'},
    body: JSON.stringify({ access_key: WEB3FORMS_KEY, subject: sujet, from_name: 'Bella Mode', ...champs })
  });
  const data = await reponse.json();
  if (!data.success) throw new Error(data.message || 'Erreur');
  return data;
}

/* ---- Panier ---- */
function chargerPanier() {
  try {
    const d = JSON.parse(localStorage.getItem(CLE_PANIER) || '[]');
    if (!Array.isArray(d)) return [];
    return d.filter((l) => l && PRODUCTS.some((p) => p.id === Number(l.id)))
      .map((l) => ({id:Number(l.id), taille:String(l.taille || ''), qty:Math.min(99, Math.max(1, Math.floor(Number(l.qty) || 1)))}));
  } catch (e) { return []; }
}
function sauverPanier() { try { localStorage.setItem(CLE_PANIER, JSON.stringify(panier)); } catch (e) {} }
const produitParId = (id) => PRODUCTS.find((p) => p.id === Number(id));

function lignesPanier() {
  return panier.map((l, index) => { const produit = produitParId(l.id); return produit ? {...l, index, produit} : null; }).filter(Boolean);
}
function calculs() {
  const lignes = lignesPanier();
  const count = lignes.reduce((s, l) => s + l.qty, 0);
  const sousTotal = lignes.reduce((s, l) => s + l.qty * l.produit.prix, 0);
  const livraison = !lignes.length ? 0 : (LIVRAISON_OFFERTE_DES > 0 && sousTotal >= LIVRAISON_OFFERTE_DES ? 0 : LIVRAISON);
  const reste = LIVRAISON_OFFERTE_DES > 0 ? Math.max(0, LIVRAISON_OFFERTE_DES - sousTotal) : 0;
  return {lignes, count, sousTotal, livraison, total: sousTotal + livraison, reste};
}

/* ---- Produits ---- */
function visuel(p) {
  const initiale = `<span aria-hidden="true">${esc(p.nom.trim().charAt(0).toUpperCase())}</span>`;
  return p.image ? `${initiale}<img src="${esc(p.image)}" alt="${esc(p.nom)}" loading="lazy" onerror="this.remove()">` : initiale;
}
function afficherProduits() {
  $('#products').innerHTML = PRODUCTS.map((p) => `<button type="button" class="product" data-open="${p.id}" aria-label="Voir ${esc(p.nom)}">
    <div class="product-img" style="background:${esc(p.couleur)}">${p.badge ? `<span class="badge">${esc(p.badge)}</span>` : ''}${visuel(p)}</div>
    <div class="product-body"><span class="cat">Femme</span><h3>${esc(p.nom)}</h3><div class="price">${fmt(p.prix)}</div><span class="see">Voir les détails →</span></div>
  </button>`).join('');
}

/* ---- Fiche produit ---- */
const modal = $('#modal');
function ouvrirFiche(id) {
  const p = produitParId(id); if (!p) return;
  produitOuvert = p; tailleChoisie = '';
  $('#m-img').style.background = p.couleur;
  $('#m-img').innerHTML = visuel(p);
  $('#m-cat').textContent = 'Femme';
  $('#m-nom').textContent = p.nom;
  $('#m-prix').textContent = fmt(p.prix);
  $('#m-desc').textContent = p.desc || '';
  $('#m-tailles').innerHTML = p.tailles.map((t) => `<button type="button" class="size" data-t="${esc(t)}" aria-pressed="false">${esc(t)}</button>`).join('');
  modal.hidden = false; $('#overlay').classList.add('show'); document.body.classList.add('no-scroll');
  $('#close-modal').focus();
}
function fermerFiche() {
  modal.hidden = true;
  if (!$('#cart').classList.contains('open')) { $('#overlay').classList.remove('show'); document.body.classList.remove('no-scroll'); }
}
$('#products').addEventListener('click', (e) => { const b = e.target.closest('[data-open]'); if (b) ouvrirFiche(b.dataset.open); });
$('#close-modal').addEventListener('click', fermerFiche);
modal.addEventListener('click', (e) => { if (e.target === modal) fermerFiche(); });
$('#m-tailles').addEventListener('click', (e) => {
  const b = e.target.closest('.size'); if (!b) return;
  tailleChoisie = b.dataset.t;
  document.querySelectorAll('#m-tailles .size').forEach((x) => x.setAttribute('aria-pressed', String(x === b)));
});
$('#m-add').addEventListener('click', () => {
  if (!tailleChoisie) { toast('Choisissez une taille avant d\'ajouter au panier.'); return; }
  const ex = panier.find((l) => l.id === produitOuvert.id && l.taille === tailleChoisie);
  if (ex) ex.qty = Math.min(99, ex.qty + 1); else panier.push({id: produitOuvert.id, taille: tailleChoisie, qty: 1});
  fermerFiche(); majPanier(); ouvrirPanier();
  toast(produitOuvert.nom + ' ajouté au panier.');
});

/* ---- Affichage du panier ---- */
function ligneHTML(l) {
  const p = l.produit;
  return `<div class="cart-line"><div class="cart-thumb" style="background:${esc(p.couleur)}">${visuel(p)}</div>
    <div class="cart-info"><h4>${esc(p.nom)}</h4><small>Taille ${esc(l.taille)} · ${fmt(p.prix)}</small>
      <div class="cart-line-foot"><div class="qty">
        <button type="button" data-action="minus" data-index="${l.index}" aria-label="Diminuer">−</button><span>${l.qty}</span>
        <button type="button" data-action="plus" data-index="${l.index}" aria-label="Augmenter">+</button></div>
        <strong class="line-price">${fmt(p.prix * l.qty)}</strong></div>
      <button type="button" class="remove" data-action="del" data-index="${l.index}">Retirer</button></div></div>`;
}
function majPanier() {
  const {lignes, count, sousTotal, livraison, total, reste} = calculs();
  $('#cart-count').textContent = count;
  $('#cart-items').innerHTML = lignes.length ? lignes.map(ligneHTML).join('')
    : `<div class="empty"><p>Votre panier est vide.</p><button type="button" class="btn btn-dark" data-action="browse">Voir la boutique</button></div>`;
  const hint = $('#ship-hint');
  if (lignes.length && LIVRAISON_OFFERTE_DES > 0 && livraison > 0 && reste > 0) { hint.hidden = false; hint.innerHTML = `Plus que <strong>${fmt(reste)}</strong> pour la livraison offerte.`; }
  else if (lignes.length && LIVRAISON > 0 && livraison === 0) { hint.hidden = false; hint.textContent = 'Livraison offerte !'; }
  else { hint.hidden = true; }
  $('#cart-summary').innerHTML = lignes.length
    ? `<div class="row"><span>Sous-total</span><span>${fmt(sousTotal)}</span></div>
       <div class="row"><span>Livraison</span><span class="${livraison === 0 ? 'free' : ''}">${livraison === 0 ? 'Offerte' : fmt(livraison)}</span></div>
       <div class="row total"><span>Total</span><strong>${fmt(total)}</strong></div>` : '';
  $('#order-form').hidden = !lignes.length;
  sauverPanier();
}

const cartEl = $('#cart'), overlayEl = $('#overlay'), openBtn = $('#open-cart'), closeBtn = $('#close-cart');
let dernierFocus = null;
cartEl.inert = true;
function ouvrirPanier() {
  dernierFocus = document.activeElement;
  cartEl.classList.add('open'); overlayEl.classList.add('show'); cartEl.inert = false;
  cartEl.setAttribute('aria-hidden', 'false'); openBtn.setAttribute('aria-expanded', 'true');
  document.body.classList.add('no-scroll'); closeBtn.focus();
}
function fermerPanier() {
  if (!cartEl.classList.contains('open')) return;
  cartEl.classList.remove('open'); overlayEl.classList.remove('show'); cartEl.inert = true;
  cartEl.setAttribute('aria-hidden', 'true'); openBtn.setAttribute('aria-expanded', 'false');
  document.body.classList.remove('no-scroll');
  if (dernierFocus && dernierFocus.focus) dernierFocus.focus();
}
openBtn.addEventListener('click', ouvrirPanier);
closeBtn.addEventListener('click', fermerPanier);
overlayEl.addEventListener('click', () => { fermerPanier(); fermerFiche(); });
document.addEventListener('keydown', (e) => { if (e.key === 'Escape') { fermerPanier(); fermerFiche(); } });

$('#cart-items').addEventListener('click', (e) => {
  if (e.target.closest('[data-action="browse"]')) { fermerPanier(); $('#boutique').scrollIntoView({behavior:'smooth'}); return; }
  const b = e.target.closest('[data-action]'); if (!b) return;
  const i = Number(b.dataset.index); if (Number.isNaN(i) || !panier[i]) return;
  if (b.dataset.action === 'plus') panier[i].qty = Math.min(99, panier[i].qty + 1);
  else if (b.dataset.action === 'minus') { panier[i].qty -= 1; if (panier[i].qty <= 0) panier.splice(i, 1); }
  else if (b.dataset.action === 'del') panier.splice(i, 1);
  majPanier();
});

let toastTimer;
function toast(m) {
  const el = $('#toast'); el.textContent = m; el.classList.add('show');
  clearTimeout(toastTimer); toastTimer = setTimeout(() => el.classList.remove('show'), 3000);
}

/* ---- Wilayas ---- */
WILAYAS.forEach((w, i) => {
  const o = document.createElement('option');
  o.value = `${i + 1} - ${w}`; o.textContent = `${i + 1} - ${w}`;
  $('#f-wilaya').appendChild(o);
});

/* ---- Commande : le client clique, vous recevez un e-mail ---- */
$('#order-form').addEventListener('submit', async (e) => {
  e.preventDefault();
  if ($('#f-piege').value) return; // anti-spam
  const {lignes, sousTotal, livraison, total} = calculs();
  if (!lignes.length) { toast('Votre panier est vide.'); return; }
  const nom = $('#f-nom').value.trim();
  const tel = normaliserTel($('#f-tel').value);
  const wilaya = $('#f-wilaya').value;
  const adresse = $('#f-adresse').value.trim();
  if (!nom || !tel || !wilaya || !adresse) { toast('Merci de compléter vos coordonnées.'); return; }
  if (!telValide(tel)) { toast('Numéro invalide. Exemple : 0551 54 03 73.'); $('#f-tel').focus(); return; }

  const articles = lignes.map((l) => `- ${l.produit.nom} (taille ${l.taille}) x${l.qty} = ${fmt(l.produit.prix * l.qty)}`).join('\n');
  const btn = $('#order-btn');
  btn.disabled = true; btn.textContent = 'Envoi en cours...';
  try {
    await envoyerEmail('Nouvelle commande Bella Mode - ' + nom, {
      Nom: nom, Telephone: tel, Wilaya: wilaya, Adresse: adresse,
      Articles: articles, 'Sous-total': fmt(sousTotal),
      Livraison: livraison === 0 ? 'offerte' : fmt(livraison),
      Total: fmt(total) + ' (paiement à la livraison)'
    });
    $('#cart-items').innerHTML = `<div class="order-success"><span class="ok" aria-hidden="true">✓</span><h4>Commande reçue !</h4>
      <p>Merci ${esc(nom)}. Nous vous appelons très vite pour confirmer votre commande de <strong>${fmt(total)}</strong>. Vous payez à la livraison.</p>
      <button type="button" class="btn btn-dark" data-action="browse">Continuer mes achats</button></div>`;
    $('#cart-summary').innerHTML = ''; $('#ship-hint').hidden = true; $('#order-form').hidden = true;
    panier = []; sauverPanier(); $('#cart-count').textContent = '0'; $('#order-form').reset();
  } catch (err) {
    toast('Envoi impossible. Vérifiez votre connexion et réessayez.');
  } finally {
    btn.disabled = false; btn.textContent = 'Confirmer la commande';
  }
});

/* ---- Avis clientes : reçus par e-mail, publiés après vérification ---- */
$('#review-form').addEventListener('submit', async (e) => {
  e.preventDefault();
  if ($('#r-piege').value) return;
  const btn = e.target.querySelector('button[type="submit"]');
  btn.disabled = true;
  try {
    await envoyerEmail('Nouvel avis client Bella Mode', {
      Prenom: $('#r-nom').value.trim(), Ville: $('#r-ville').value.trim(),
      Note: $('#r-note').value + '/5', Avis: $('#r-texte').value.trim()
    });
    e.target.reset();
    toast('Merci ! Votre avis a bien été envoyé.');
  } catch (err) {
    toast('Envoi impossible. Réessayez plus tard.');
  } finally { btn.disabled = false; }
});

/* ---- Avis publiés (à ajouter ici quand vous les avez vérifiés) ---- */
const AVIS = [
  // {nom:'Prénom', ville:'Ville', note:5, texte:'Le texte de l\'avis.'}
];
if (AVIS.length) {
  $('#reviews-list').innerHTML = AVIS.map((a) =>
    `<blockquote>${'★'.repeat(a.note)}<p>${esc(a.texte)}</p><cite>${esc(a.nom)} · ${esc(a.ville)}</cite></blockquote>`).join('');
}

afficherProduits();
majPanier();
