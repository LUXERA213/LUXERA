// === 1. TON NUMERO WHATSAPP (format international, sans + ni 0) ===
const WHATSAPP = '213XXXXXXXXX';

// === 2. TES PRODUITS (exemples : change les noms et les prix) ===
const PRODUCTS = [
  {id:1, nom:'Robe longue élégante', cat:'femme', prix:5900, tailles:['S','M','L','XL'], couleur:'#b08a4a'},
  {id:2, nom:'Abaya brodée', cat:'femme', prix:7500, tailles:['M','L','XL'], couleur:'#3b3a36'},
  {id:3, nom:'Veste femme beige', cat:'femme', prix:6800, tailles:['S','M','L'], couleur:'#a38b6a'},
  {id:4, nom:'Chemise homme blanche', cat:'homme', prix:3900, tailles:['M','L','XL','XXL'], couleur:'#6b7a8f'},
  {id:5, nom:'Jean homme slim', cat:'homme', prix:4800, tailles:['38','40','42','44'], couleur:'#3f5873'},
  {id:6, nom:'Veste en jean', cat:'homme', prix:6500, tailles:['M','L','XL'], couleur:'#4a6a8a'},
  {id:7, nom:'Sac à main cuir', cat:'accessoires', prix:4500, tailles:['Unique'], couleur:'#7a4e2d'},
  {id:8, nom:'Foulard en soie', cat:'accessoires', prix:1800, tailles:['Unique'], couleur:'#8a5a7a'}
];

const WILAYAS = `Adrar,Chlef,Laghouat,Oum El Bouaghi,Batna,Béjaïa,Biskra,Béchar,Blida,Bouira,Tamanrasset,Tébessa,Tlemcen,Tiaret,Tizi Ouzou,Alger,Djelfa,Jijel,Sétif,Saïda,Skikda,Sidi Bel Abbès,Annaba,Guelma,Constantine,Médéa,Mostaganem,M'Sila,Mascara,Ouargla,Oran,El Bayadh,Illizi,Bordj Bou Arréridj,Boumerdès,El Tarf,Tindouf,Tissemsilt,El Oued,Khenchela,Souk Ahras,Tipaza,Mila,Aïn Defla,Naâma,Aïn Témouchent,Ghardaïa,Relizane,Timimoun,Bordj Badji Mokhtar,Ouled Djellal,Béni Abbès,In Salah,In Guezzam,Touggourt,Djanet,El M'Ghair,El Meniaa`.split(',');

let filtre = 'tous';
let panier = [];
const choix = {}; // taille choisie par produit

const $ = (s) => document.querySelector(s);
const fmt = (n) => n.toLocaleString('fr-FR') + ' DA';

// --- Liens WhatsApp ---
function lienWA(texte) {
  return 'https://wa.me/' + WHATSAPP + (texte ? '?text=' + encodeURIComponent(texte) : '');
}
const salut = 'Bonjour Bella Mode, je voudrais commander.';
document.querySelectorAll('.wa-link').forEach((a) => (a.href = lienWA(salut)));
$('#whatsapp-top').href = lienWA(salut);

// --- Produits ---
function afficherProduits() {
  const liste = PRODUCTS.filter((p) => filtre === 'tous' || p.cat === filtre);
  $('#products').innerHTML = liste.map((p) => {
    const tailles = p.tailles.map((t) =>
      `<button type='button' class='size${choix[p.id] === t ? ' selected' : ''}' data-id='${p.id}' data-t='${t}'>${t}</button>`
    ).join('');
    return `<article class='product' id='${p.cat}-${p.id}'>
      <div class='product-img' style='background:${p.couleur}'>${p.nom.charAt(0)}</div>
      <div class='product-body'>
        <span class='cat'>${p.cat}</span>
        <h3>${p.nom}</h3>
        <div class='price'>${fmt(p.prix)}</div>
        <div class='sizes'>${tailles}</div>
        <button type='button' class='add' data-add='${p.id}'>Ajouter au panier</button>
      </div>
    </article>`;
  }).join('');
}

$('#products').addEventListener('click', (e) => {
  const t = e.target.closest('.size');
  if (t) {
    choix[t.dataset.id] = t.dataset.t;
    afficherProduits();
    return;
  }
  const b = e.target.closest('.add');
  if (b) {
    const p = PRODUCTS.find((x) => x.id == b.dataset.add);
    const taille = choix[p.id];
    if (!taille) { alert('Choisissez une taille avant d\'ajouter au panier.'); return; }
    const ex = panier.find((x) => x.id === p.id && x.taille === taille);
    if (ex) ex.qty++; else panier.push({id:p.id, nom:p.nom, taille:taille, prix:p.prix, qty:1});
    majPanier();
    ouvrirPanier();
  }
});

// --- Filtres et navigation ---
function setFiltre(cat) {
  filtre = cat;
  document.querySelectorAll('.filter').forEach((f) => f.classList.toggle('active', f.dataset.cat === cat));
  afficherProduits();
}
document.querySelectorAll('.filter').forEach((f) => f.addEventListener('click', () => setFiltre(f.dataset.cat)));
document.querySelectorAll('a[href="#femme"],a[href="#homme"],a[href="#accessoires"]').forEach((a) => {
  a.addEventListener('click', (e) => {
    e.preventDefault();
    setFiltre(a.getAttribute('href').slice(1));
    $('#boutique').scrollIntoView({behavior:'smooth'});
  });
});

// --- Panier ---
function majPanier() {
  const n = panier.reduce((s, x) => s + x.qty, 0);
  const total = panier.reduce((s, x) => s + x.qty * x.prix, 0);
  $('#cart-count').textContent = n;
  $('#cart-total').textContent = fmt(total);
  $('#cart-items').innerHTML = panier.length
    ? panier.map((x, i) => `<div class='cart-item'><div>${x.nom}<small>Taille ${x.taille} · ${x.qty} × ${fmt(x.prix)}</small></div><div>${fmt(x.qty * x.prix)}<br><button type='button' data-del='${i}'>Retirer</button></div></div>`).join('')
    : `<p class='empty'>Votre panier est vide.</p>`;
}
$('#cart-items').addEventListener('click', (e) => {
  const b = e.target.closest('[data-del]');
  if (b) { panier.splice(+b.dataset.del, 1); majPanier(); }
});
function ouvrirPanier() { $('#cart').classList.add('open'); $('#overlay').classList.add('show'); }
function fermerPanier() { $('#cart').classList.remove('open'); $('#overlay').classList.remove('show'); }
$('#open-cart').addEventListener('click', ouvrirPanier);
$('#close-cart').addEventListener('click', fermerPanier);
$('#overlay').addEventListener('click', fermerPanier);

// --- Wilayas ---
WILAYAS.forEach((w, i) => {
  const o = document.createElement('option');
  o.value = (i + 1) + ' - ' + w;
  o.textContent = (i + 1) + ' - ' + w;
  $('#f-wilaya').appendChild(o);
});

// --- Envoi de la commande sur WhatsApp ---
$('#order-form').addEventListener('submit', (e) => {
  e.preventDefault();
  if (!panier.length) { alert('Votre panier est vide.'); return; }
  const total = panier.reduce((s, x) => s + x.qty * x.prix, 0);
  const lignes = [
    'Nouvelle commande Bella Mode',
    '',
    ...panier.map((x) => '- ' + x.nom + ' (taille ' + x.taille + ') x' + x.qty + ' = ' + fmt(x.qty * x.prix)),
    '',
    'Total : ' + fmt(total) + ' (paiement à la livraison)',
    '',
    'Nom : ' + $('#f-nom').value,
    'Téléphone : ' + $('#f-tel').value,
    'Wilaya : ' + $('#f-wilaya').value,
    'Adresse : ' + $('#f-adresse').value
  ];
  window.open(lienWA(lignes.join('\n')), '_blank');
});

afficherProduits();
majPanier();
