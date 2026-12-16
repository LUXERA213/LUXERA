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
    photos: ["images/1-1.PNG", "images/1-2.PNG", "images/1-3.PNG", "images/1-4.PNG", "images/1-5.PNG"],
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
    photos: ["images/3-1.jpg", "images/3-2.jpg", "images/3-3.jpg", "images/3-4.jpg", "images/3-5.jpg"],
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
    photos: ["images/4-1.JPEG", "images/4-2.JPEG", "images/4-3.JPEG", "images/4-4.JPEG", "images/4-5.JPEG"],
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
    photos: ["images/6-1.JPG", "images/6-2.jpg", "images/6-3.jpg", "images/6-4.jpg", "images/6-5.jpg", "images/6-6.jpg", "images/6-7.jpg"],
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
    photos: ["images/7-1.JPG", "images/7-2.JPG", "images/7-3.JPG", "images/7-4.JPG", "images/7-5.JPG"],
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
