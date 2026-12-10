import React, { useState, useEffect, useRef } from "react";
import Navbar from "./navbar";
import Footer from "./footer";
import { useLang } from "./useLang";

/* ─── Design Tokens ─────────────────────────────────────────────────────── */
const T = {
  bg:           "#f7f8fa",
  card:         "#ffffff",
  border:       "#e8ecf0",
  navy:         "#0d2236",
  navyMd:       "#1a3a52",
  green:        "#1a7a3c",
  greenDk:      "#145a2c",
  greenLt:      "#e8f5ee",
  saffron:      "#e87722",
  saffronLt:    "#fff3e0",
  amber:        "#d97706",
  red:          "#dc2626",
  pink:         "#db2777",
  blue:         "#1d4ed8",
  purple:       "#7c3aed",
  teal:         "#0891b2",
  font:         "var(--site-font)",
};

/* ─── Global CSS ─────────────────────────────────────────────────────────── */
const GS = `
@import url('https://fonts.googleapis.com/css2?family=Noto+Sans+Devanagari:wght@400;500;600;700;800&family=Inter:wght@400;500;600;700;800;900&display=swap');
*,*::before,*::after{box-sizing:border-box;}
body{margin:0;font-family:${T.font};background:${T.bg};}

@keyframes fadeUp   {from{opacity:0;transform:translateY(18px)}to{opacity:1;transform:translateY(0)}}
@keyframes fadeIn   {from{opacity:0}to{opacity:1}}
@keyframes scaleIn  {from{opacity:0;transform:scale(.92)}to{opacity:1;transform:scale(1)}}
@keyframes shimmer  {0%{background-position:-600px 0}100%{background-position:600px 0}}
@keyframes float    {0%,100%{transform:translateY(0)}50%{transform:translateY(-7px)}}
@keyframes marqueeL {from{transform:translateX(0)}to{transform:translateX(-50%)}}
@keyframes pulseGrn {0%,100%{box-shadow:0 0 0 0 rgba(26,122,60,.4)}50%{box-shadow:0 0 0 12px rgba(26,122,60,0)}}
@keyframes pulseSaf {0%,100%{box-shadow:0 0 0 0 rgba(232,119,34,.4)}50%{box-shadow:0 0 0 12px rgba(232,119,34,0)}}
@keyframes slideIn  {from{opacity:0;transform:translateX(-16px)}to{opacity:1;transform:translateX(0)}}
@keyframes popIn    {from{opacity:0;transform:scale(.88)}to{opacity:1;transform:scale(1)}}

/* Product card */
.prod-card{transition:transform .2s cubic-bezier(.34,1.4,.64,1),box-shadow .2s ease;}
.prod-card:hover{transform:translateY(-5px);box-shadow:0 12px 36px rgba(13,34,54,.14)!important;}
.prod-card:hover .prod-img{transform:scale(1.06);}
.prod-img{transition:transform .35s ease;width:100%;height:100%;object-fit:cover;display:block;}

/* Oval / pill buttons */
.oval{transition:all .18s ease;border:none;cursor:pointer;font-family:${T.font};}
.oval:hover{transform:translateY(-2px);}

/* Category tab */
.cat-tab{transition:all .18s ease;cursor:pointer;}
.cat-tab:hover{transform:translateY(-2px);}
.cat-tab.active-tab{transform:translateY(-3px);}

/* Cat bar scroll hide */
.catbar::-webkit-scrollbar{display:none;}
.catbar{-ms-overflow-style:none;scrollbar-width:none;}

/* Ticker */
.ticker:hover{animation-play-state:paused;}

/* carousel scroll hide */
.carousel{overflow-x:auto;-ms-overflow-style:none;scrollbar-width:none;}
.carousel::-webkit-scrollbar{display:none;}

/* Responsive */
@media(max-width:720px){
  .hero-cols{flex-direction:column!important;}
  .footer-cols{flex-direction:column!important;gap:24px!important;}
  .hide-mobile{display:none!important;}
  .promo-grid{grid-template-columns:minmax(0,1fr)!important;}
  .stats-row{grid-template-columns:repeat(2,minmax(0,1fr))!important;}
  .stats-row>*{min-width:0;}
  .stats-card{min-width:0;gap:8px!important;padding:10px 12px!important;}
  .stats-copy{min-width:0;overflow-wrap:anywhere;}
  .main-cats{grid-template-columns:repeat(3,minmax(0,1fr))!important;}
  .main-cats>*{min-width:0;}
  .main-cats .cat-tab{min-width:0;}
}
@media(min-width:721px){.hide-desktop{display:none!important;}}
`;

/* ─── Main Categories ────────────────────────────────────────────────────── */
const MAIN_CATS = [
  {
    key:"fashion", icon:"👗", color:"#db2777", soft:"#fdf2f8",
    en:"Fashion",           mr:"फॅशन",
    subs:[
      { key:"mens",   icon:"👔", en:"Men's Clothing",  mr:"पुरुष कपडे"  },
      { key:"womens", icon:"👗", en:"Women's Clothing",mr:"महिला कपडे"  },
      { key:"kids",   icon:"🧒", en:"Kids Clothing",   mr:"मुलांचे कपडे"},
      { key:"shoes",  icon:"👟", en:"Shoes & Sandals", mr:"शूज व चप्पल"},
    ],
  },
  {
    key:"grocery", icon:"🛒", color:"#16a34a", soft:"#f0fdf4",
    en:"Grocery",           mr:"किराणा",
    subs:[
      { key:"veg",   icon:"🥦", en:"Vegetables",   mr:"भाज्या"      },
      { key:"fruit", icon:"🍎", en:"Fruits",        mr:"फळे"         },
      { key:"fmcg",  icon:"🏪", en:"FMCG Goods",   mr:"FMCG माल"   },
      { key:"baby",  icon:"🍼", en:"Baby & Hygiene",mr:"बाळ व स्वच्छता"},
    ],
  },
  {
    key:"beauty", icon:"💄", color:"#9333ea", soft:"#faf5ff",
    en:"Beauty",            mr:"सौंदर्य",
    subs:[
      { key:"perfume", icon:"🌸", en:"Perfumes / Attar",    mr:"परफ्यूम / अत्तर"},
      { key:"parlour", icon:"💅", en:"Beauty Parlour",      mr:"ब्यूटी पार्लर"  },
      { key:"laundry", icon:"👕", en:"Laundry Service",     mr:"लॉन्ड्री सेवा"  },
      { key:"medicine",icon:"💊", en:"Medicine",            mr:"औषधे"            },
    ],
  },
  {
    key:"services", icon:"🔧", color:"#0891b2", soft:"#ecfeff",
    en:"Services",          mr:"सेवा",
    subs:[
      { key:"carwash",  icon:"🚗", en:"Car Wash",           mr:"कार वॉश"         },
      { key:"mahaseva", icon:"🖥️", en:"Maha e-Seva Kendra", mr:"महा e-सेवा केंद्र"},
      { key:"printing", icon:"🖨️", en:"Printing Press",     mr:"प्रिंटिंग प्रेस" },
      { key:"vehicle",  icon:"🚛", en:"Vehicle Transport",  mr:"वाहन वाहतूक"      },
    ],
  },
  {
    key:"leisure", icon:"🏆", color:"#d97706", soft:"#fffbeb",
    en:"Lifestyle",         mr:"लाइफस्टाइल",
    subs:[
      { key:"sports",   icon:"⚽", en:"Sports",        mr:"खेळ"            },
      { key:"jewellery",icon:"💍", en:"Jewellery",     mr:"दागिने"          },
      { key:"toys",     icon:"🧸", en:"Toys",          mr:"खेळणी"           },
      { key:"trophies", icon:"🏅", en:"Trophies",      mr:"ट्रॉफी"           },
    ],
  },
  {
    key:"travel", icon:"✈️", color:"#1d4ed8", soft:"#eff6ff",
    en:"Travel & Stay",     mr:"प्रवास व हॉटेल",
    subs:[
      { key:"hajj",    icon:"🕌", en:"Hajj / Umrah Tours",mr:"हज / उमरा टूर"},
      { key:"hotels",  icon:"🏨", en:"Hotels",            mr:"हॉटेल"          },
    ],
  },
];

/* ─── Products per sub-category ─────────────────────────────────────────── */
const PRODUCTS = {
  mens:    [
    { id:1,  name_en:"Premium Kurta Set",         name_mr:"प्रीमियम कुर्ता सेट",        price:"₹899",  mrp:"₹1,499", img:"https://images.unsplash.com/photo-1620012253295-c15cc3e65df4?w=400&q=75", badge:"Trending" },
    { id:2,  name_en:"Formal Shirt Blue",         name_mr:"फॉर्मल शर्ट ब्लू",          price:"₹649",  mrp:"₹999",   img:"https://images.unsplash.com/photo-1602810318383-e386cc2a3ccf?w=400&q=75", badge:null },
    { id:3,  name_en:"Casual Jeans Slim Fit",     name_mr:"कॅज्युअल जीन्स",             price:"₹1,099",mrp:"₹1,799", img:"https://images.unsplash.com/photo-1542272604-787c3835535d?w=400&q=75", badge:"Sale" },
    { id:4,  name_en:"Traditional Dhoti Set",     name_mr:"पारंपरिक धोती सेट",          price:"₹749",  mrp:"₹1,200", img:"https://images.unsplash.com/photo-1614252235316-8c857d38b5f4?w=400&q=75", badge:null },
    { id:5,  name_en:"Polo T-Shirt Pack",         name_mr:"पोलो टी-शर्ट पॅक",           price:"₹499",  mrp:"₹799",   img:"https://images.unsplash.com/photo-1521572163474-6864f9cf17ab?w=400&q=75", badge:"New" },
  ],
  womens:  [
    { id:6,  name_en:"Floral Saree",              name_mr:"फ्लोरल साडी",                price:"₹1,299",mrp:"₹2,100", img:"https://images.unsplash.com/photo-1610189020876-25c2d5ff0c01?w=400&q=75", badge:"Popular" },
    { id:7,  name_en:"Embroidered Kurti",         name_mr:"भरतकाम कुर्ती",              price:"₹699",  mrp:"₹1,100", img:"https://images.unsplash.com/photo-1583338851170-8a21f92ce577?w=400&q=75", badge:null },
    { id:8,  name_en:"Party Dress",               name_mr:"पार्टी ड्रेस",               price:"₹1,499",mrp:"₹2,500", img:"https://images.unsplash.com/photo-1515372039744-b8f02a3ae446?w=400&q=75", badge:"Trending" },
    { id:9,  name_en:"Lehenga Choli",             name_mr:"लेहेंगा चोली",               price:"₹2,199",mrp:"₹3,500", img:"https://images.unsplash.com/photo-1595777457583-95e059d581b8?w=400&q=75", badge:"New" },
    { id:10, name_en:"Casual Top",                name_mr:"कॅज्युअल टॉप",               price:"₹399",  mrp:"₹699",   img:"https://images.unsplash.com/photo-1562572159-4efd90ac7f19?w=400&q=75", badge:null },
  ],
  kids:    [
    { id:11, name_en:"Kids Kurta Pyjama",         name_mr:"मुलांचा कुर्ता पायजमा",      price:"₹499",  mrp:"₹799",   img:"https://images.unsplash.com/photo-1522771930-78848d9293e8?w=400&q=75", badge:"New" },
    { id:12, name_en:"School Uniform Set",        name_mr:"शाळेचा गणवेश",               price:"₹799",  mrp:"₹1,200", img:"https://images.unsplash.com/photo-1503944583220-79d8926ad5e2?w=400&q=75", badge:null },
    { id:13, name_en:"Festive Frock",             name_mr:"उत्सव फ्रॉक",                price:"₹649",  mrp:"₹999",   img:"https://images.unsplash.com/photo-1467043237213-65f2da53396f?w=400&q=75", badge:"Popular" },
  ],
  shoes:   [
    { id:14, name_en:"Leather Sandals",           name_mr:"लेदर सँडल",                  price:"₹899",  mrp:"₹1,500", img:"https://images.unsplash.com/photo-1543163521-1bf539c55dd2?w=400&q=75", badge:null },
    { id:15, name_en:"Sports Running Shoes",      name_mr:"स्पोर्ट्स शूज",              price:"₹1,299",mrp:"₹2,200", img:"https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=400&q=75", badge:"Trending" },
    { id:16, name_en:"Ethnic Jutti",              name_mr:"एथनिक जुत्ती",               price:"₹699",  mrp:"₹1,100", img:"https://images.unsplash.com/photo-1515955656352-a1fa3ffcd111?w=400&q=75", badge:"Sale" },
  ],
  veg:     [
    { id:17, name_en:"Fresh Tomatoes 1kg",        name_mr:"ताजे टोमॅटो 1kg",            price:"₹35",   mrp:"₹55",    img:"https://images.unsplash.com/photo-1546094096-0df4bcaaa337?w=400&q=75", badge:"Fresh" },
    { id:18, name_en:"Spinach Bunch",             name_mr:"पालक जुडी",                  price:"₹20",   mrp:"₹30",    img:"https://images.unsplash.com/photo-1576045057995-568f588f82fb?w=400&q=75", badge:"Organic" },
    { id:19, name_en:"Potatoes 2kg",              name_mr:"बटाटे 2kg",                  price:"₹60",   mrp:"₹80",    img:"https://images.unsplash.com/photo-1518977676601-b53f82aba655?w=400&q=75", badge:null },
    { id:20, name_en:"Onion 1kg",                 name_mr:"कांदा 1kg",                  price:"₹25",   mrp:"₹40",    img:"https://images.unsplash.com/photo-1508747703725-719777637510?w=400&q=75", badge:null },
    { id:21, name_en:"Mixed Vegetables Pack",     name_mr:"मिश्रित भाज्या पॅक",         price:"₹99",   mrp:"₹140",   img:"https://images.unsplash.com/photo-1540420773420-3366772f4999?w=400&q=75", badge:"Popular" },
  ],
  fruit:   [
    { id:22, name_en:"Alphonso Mangoes 1 doz",    name_mr:"हापूस आंबा 1 डझन",           price:"₹499",  mrp:"₹700",   img:"https://images.unsplash.com/photo-1553279768-865429fa0078?w=400&q=75", badge:"Seasonal" },
    { id:23, name_en:"Pomegranate 2pc",           name_mr:"डाळिंब 2 नग",               price:"₹89",   mrp:"₹120",   img:"https://images.unsplash.com/photo-1606914501449-5a96b6ce24ca?w=400&q=75", badge:null },
    { id:24, name_en:"Banana Dozen",              name_mr:"केळी डझन",                  price:"₹45",   mrp:"₹65",    img:"https://images.unsplash.com/photo-1571771894821-ce9b6c11b08e?w=400&q=75", badge:"Fresh" },
    { id:25, name_en:"Apple Pack 6pc",            name_mr:"सफरचंद 6 नग",               price:"₹149",  mrp:"₹220",   img:"https://images.unsplash.com/photo-1560806887-1e4cd0b6cbd6?w=400&q=75", badge:null },
  ],
  fmcg:    [
    { id:26, name_en:"Sunflower Oil 1L",          name_mr:"सूर्यफूल तेल 1L",            price:"₹140",  mrp:"₹175",   img:"https://images.unsplash.com/photo-1474979266404-7eaacbcd87c5?w=400&q=75", badge:null },
    { id:27, name_en:"Detergent Powder 1kg",      name_mr:"डिटर्जंट पावडर 1kg",        price:"₹89",   mrp:"₹120",   img:"https://images.unsplash.com/photo-1626806787461-102c1bfaaea1?w=400&q=75", badge:"Popular" },
    { id:28, name_en:"Basmati Rice 5kg",          name_mr:"बासमती तांदूळ 5kg",          price:"₹499",  mrp:"₹650",   img:"https://images.unsplash.com/photo-1536304993881-ff86e0c9ef04?w=400&q=75", badge:null },
    { id:29, name_en:"Wheat Flour 10kg",          name_mr:"गहू पीठ 10kg",               price:"₹399",  mrp:"₹480",   img:"https://images.unsplash.com/photo-1574323347407-f5e1ad6d020b?w=400&q=75", badge:"Sale" },
  ],
  baby:    [
    { id:30, name_en:"Huggies Diapers M (40pc)",  name_mr:"Huggies डायपर M (40 नग)",   price:"₹699",  mrp:"₹999",   img:"https://images.unsplash.com/photo-1555252333-9f8e92e65df9?w=400&q=75", badge:"Popular" },
    { id:31, name_en:"Pampers Premium Care",       name_mr:"Pampers प्रीमियम केअर",      price:"₹799",  mrp:"₹1,100", img:"https://images.unsplash.com/photo-1515488042361-ee00e0ddd4e4?w=400&q=75", badge:null },
    { id:32, name_en:"Sanitary Pads (10pc)",      name_mr:"सॅनिटरी पॅड (10 नग)",       price:"₹69",   mrp:"₹99",    img:"https://images.unsplash.com/photo-1584308666744-24d5c474f2ae?w=400&q=75", badge:null },
  ],
  perfume: [
    { id:33, name_en:"Rose Attar 10ml",           name_mr:"गुलाब अत्तर 10ml",           price:"₹299",  mrp:"₹499",   img:"https://images.unsplash.com/photo-1541643600914-78b084683702?w=400&q=75", badge:"Popular" },
    { id:34, name_en:"Oud Perfume 50ml",          name_mr:"ऊद परफ्यूम 50ml",            price:"₹899",  mrp:"₹1,500", img:"https://images.unsplash.com/photo-1587017539504-67cfbddac569?w=400&q=75", badge:"Premium" },
    { id:35, name_en:"Jasmine Attar 10ml",        name_mr:"मोगरा अत्तर 10ml",           price:"₹249",  mrp:"₹399",   img:"https://images.unsplash.com/photo-1616604426203-3af3fc8c9918?w=400&q=75", badge:null },
    { id:36, name_en:"Musk Perfume 100ml",        name_mr:"मस्क परफ्यूम 100ml",         price:"₹1,199",mrp:"₹1,799", img:"https://images.unsplash.com/photo-1594035910387-fea47794261f?w=400&q=75", badge:"Trending" },
  ],
  medicine:[
    { id:37, name_en:"First Aid Kit",             name_mr:"प्रथमोपचार किट",             price:"₹299",  mrp:"₹450",   img:"https://images.unsplash.com/photo-1584820927498-cfe5211fd8bf?w=400&q=75", badge:null },
    { id:38, name_en:"Vitamin C Tablets (60pc)",  name_mr:"व्हिटॅमिन C (60 गोळ्या)",   price:"₹199",  mrp:"₹299",   img:"https://images.unsplash.com/photo-1550572017-edd951b55104?w=400&q=75", badge:"Popular" },
    { id:39, name_en:"Thermometer Digital",       name_mr:"डिजिटल थर्मामीटर",           price:"₹249",  mrp:"₹399",   img:"https://images.unsplash.com/photo-1584308666744-24d5c474f2ae?w=400&q=75", badge:null },
  ],
  parlour: [
    { id:40, name_en:"Facial Kit",                name_mr:"फेशियल किट",                 price:"₹499",  mrp:"₹799",   img:"https://images.unsplash.com/photo-1570172619644-dfd03ed5d881?w=400&q=75", badge:"Popular" },
    { id:41, name_en:"Hair Color Kit",            name_mr:"केस रंग किट",                price:"₹349",  mrp:"₹550",   img:"https://images.unsplash.com/photo-1522337360788-8b13dee7a37e?w=400&q=75", badge:null },
    { id:42, name_en:"Mehendi Cone",              name_mr:"मेहेंदी कोन",                price:"₹99",   mrp:"₹150",   img:"https://images.unsplash.com/photo-1557825835-70d97c4aa567?w=400&q=75", badge:"Trending" },
  ],
  laundry: [
    { id:43, name_en:"Wash & Fold (5kg)",         name_mr:"वॉश & फोल्ड (5kg)",          price:"₹299",  mrp:"₹450",   img:"https://images.unsplash.com/photo-1582735689369-4fe89db7114c?w=400&q=75", badge:"Service" },
    { id:44, name_en:"Dry Cleaning (3 pcs)",      name_mr:"ड्राय क्लीनिंग (3 कपडे)",   price:"₹399",  mrp:"₹600",   img:"https://images.unsplash.com/photo-1517677208171-0bc6725a3e60?w=400&q=75", badge:null },
  ],
  carwash: [
    { id:45, name_en:"Basic Car Wash",            name_mr:"बेसिक कार वॉश",              price:"₹199",  mrp:"₹299",   img:"https://images.unsplash.com/photo-1520340356584-f9917d1eea6f?w=400&q=75", badge:"Service" },
    { id:46, name_en:"Full Interior Cleaning",    name_mr:"फुल इंटेरिअर क्लीनिंग",     price:"₹499",  mrp:"₹750",   img:"https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=400&q=75", badge:"Popular" },
  ],
  sports:  [
    { id:47, name_en:"Cricket Bat + Ball",        name_mr:"क्रिकेट बॅट + बॉल",          price:"₹899",  mrp:"₹1,399", img:"https://images.unsplash.com/photo-1593341646782-e0b495cff86d?w=400&q=75", badge:null },
    { id:48, name_en:"Football Size 5",           name_mr:"फुटबॉल साइझ 5",              price:"₹699",  mrp:"₹999",   img:"https://images.unsplash.com/photo-1575361204480-aadea25e6e68?w=400&q=75", badge:"Popular" },
    { id:49, name_en:"Carrom Board",              name_mr:"कॅरम बोर्ड",                 price:"₹1,299",mrp:"₹1,999", img:"https://images.unsplash.com/photo-1627897591736-a0b37e062e77?w=400&q=75", badge:null },
  ],
  jewellery:[
    { id:50, name_en:"Gold Plated Necklace",      name_mr:"गोल्ड प्लेटेड नेकलेस",      price:"₹999",  mrp:"₹1,599", img:"https://images.unsplash.com/photo-1515562141207-7a88fb7ce338?w=400&q=75", badge:"Popular" },
    { id:51, name_en:"Silver Bracelet",           name_mr:"चांदीचे ब्रेसलेट",           price:"₹699",  mrp:"₹1,100", img:"https://images.unsplash.com/photo-1573408301185-9519f94816b5?w=400&q=75", badge:"New" },
    { id:52, name_en:"Earring Set",               name_mr:"इयरिंग सेट",                 price:"₹299",  mrp:"₹499",   img:"https://images.unsplash.com/photo-1535632066927-ab7c9ab60908?w=400&q=75", badge:"Trending" },
  ],
  toys:    [
    { id:53, name_en:"Educational Building Blocks",name_mr:"एज्युकेशनल ब्लॉक्स",       price:"₹499",  mrp:"₹799",   img:"https://images.unsplash.com/photo-1587654780291-39c9404d746b?w=400&q=75", badge:"Popular" },
    { id:54, name_en:"Remote Control Car",         name_mr:"रिमोट कंट्रोल कार",         price:"₹999",  mrp:"₹1,599", img:"https://images.unsplash.com/photo-1536501022668-bfc7d1706eae?w=400&q=75", badge:"New" },
    { id:55, name_en:"Soft Doll",                  name_mr:"सॉफ्ट डॉल",                 price:"₹349",  mrp:"₹549",   img:"https://images.unsplash.com/photo-1558060370-d644479cb6f7?w=400&q=75", badge:null },
  ],
  trophies:[
    { id:56, name_en:"Gold Trophy 30cm",           name_mr:"गोल्ड ट्रॉफी 30cm",         price:"₹399",  mrp:"₹650",   img:"https://images.unsplash.com/photo-1567427018141-0584cfcbf1b8?w=400&q=75", badge:null },
    { id:57, name_en:"Crystal Shield Award",       name_mr:"क्रिस्टल शील्ड अवॉर्ड",    price:"₹899",  mrp:"₹1,399", img:"https://images.unsplash.com/photo-1520342868574-5fa3804e551c?w=400&q=75", badge:"Premium" },
  ],
  hajj:    [
    { id:58, name_en:"Hajj Package 30 Days",       name_mr:"हज पॅकेज 30 दिवस",          price:"₹2,80,000",mrp:"₹3,20,000",img:"https://images.unsplash.com/photo-1565351577-aebc217gy123?w=400&q=75", badge:"Limited" },
    { id:59, name_en:"Umrah Package 15 Days",      name_mr:"उमरा पॅकेज 15 दिवस",        price:"₹85,000",mrp:"₹1,10,000",img:"https://images.unsplash.com/photo-1591604129939-f1efa4d9f7fa?w=400&q=75", badge:"Popular" },
  ],
  hotels:  [
    { id:60, name_en:"Budget Room (1 Night)",      name_mr:"बजेट रूम (1 रात)",           price:"₹999",  mrp:"₹1,499", img:"https://images.unsplash.com/photo-1631049307264-da0ec9d70304?w=400&q=75", badge:null },
    { id:61, name_en:"Deluxe AC Room",             name_mr:"डिलक्स AC रूम",              price:"₹1,799",mrp:"₹2,499", img:"https://images.unsplash.com/photo-1566073771259-6a8506099945?w=400&q=75", badge:"Popular" },
  ],
  mahaseva:[
    { id:62, name_en:"Aadhaar Update",             name_mr:"आधार अपडेट",                 price:"₹49",   mrp:"₹99",    img:"https://images.unsplash.com/photo-1573164713988-8665fc963095?w=400&q=75", badge:"Service" },
    { id:63, name_en:"PAN Card",                   name_mr:"पॅन कार्ड",                  price:"₹149",  mrp:"₹250",   img:"https://images.unsplash.com/photo-1554224155-6726b3ff858f?w=400&q=75", badge:null },
    { id:64, name_en:"Birth / Death Certificate",  name_mr:"जन्म / मृत्यू प्रमाणपत्र",   price:"₹99",   mrp:"₹200",   img:"https://images.unsplash.com/photo-1568667256549-094345857637?w=400&q=75", badge:"Service" },
  ],
  printing:[
    { id:65, name_en:"Business Card 500pc",        name_mr:"बिजनेस कार्ड 500 नग",       price:"₹299",  mrp:"₹500",   img:"https://images.unsplash.com/photo-1574068468668-a05a11f871da?w=400&q=75", badge:null },
    { id:66, name_en:"Banner Flex 3×5 ft",         name_mr:"बॅनर फ्लेक्स 3×5 फूट",     price:"₹499",  mrp:"₹750",   img:"https://images.unsplash.com/photo-1537457347-9e0028abb18e?w=400&q=75", badge:"Popular" },
    { id:67, name_en:"Invitation Card (100pc)",    name_mr:"आमंत्रण कार्ड (100 नग)",    price:"₹699",  mrp:"₹999",   img:"https://images.unsplash.com/photo-1512546148165-e50d714a565a?w=400&q=75", badge:null },
  ],
  vehicle: [
    { id:68, name_en:"Tempo (Goods 1 Ton)",        name_mr:"टेम्पो (माल 1 टन)",          price:"₹1,999",mrp:"₹2,999", img:"https://images.unsplash.com/photo-1601584115197-04ecc0da31d7?w=400&q=75", badge:"Service" },
    { id:69, name_en:"Truck Transport 5 Ton",      name_mr:"ट्रक वाहतूक 5 टन",          price:"₹5,999",mrp:"₹8,500", img:"https://images.unsplash.com/photo-1519003722824-194d4455a60c?w=400&q=75", badge:null },
  ],
};

/* ─── Badge color ────────────────────────────────────────────────────────── */
const BADGE_COLOR = {
  Trending:"#db2777", Sale:"#dc2626", New:"#1d4ed8", Popular:"#7c3aed",
  Organic:"#16a34a", Fresh:"#0891b2", Seasonal:"#d97706",
  Premium:"#92400e", Service:"#0891b2", Limited:"#dc2626",
};

/* ─── Helpers ────────────────────────────────────────────────────────────── */
function FadeIn({ children, delay=0, style={} }) {
  const ref = useRef(null);
  const [v, setV] = useState(false);
  useEffect(() => {
    const ob = new IntersectionObserver(([e]) => { if (e.isIntersecting) { setV(true); ob.disconnect(); }}, { threshold:0.06 });
    if (ref.current) ob.observe(ref.current);
    return () => ob.disconnect();
  }, []);
  return (
    <div ref={ref} style={{ animation:v?`fadeUp .5s cubic-bezier(.34,1.4,.64,1) ${delay}s both`:"none", opacity:v?1:0, ...style }}>
      {children}
    </div>
  );
}

const Tricolor = ({ h=4 }) => (
  <div style={{ display:"flex", height:h }}>
    {[T.saffron,"#fff",T.green].map((c,i)=><div key={i} style={{ flex:1, background:c }}/>)}
  </div>
);

/* ─── Ticker ─────────────────────────────────────────────────────────────── */
function Ticker({ lang }) {
  const items = [
    { en:"🚀 Fast Delivery",          mr:"🚀 तेज डिलीवरी" },
    { en:"✅ Trusted Service",        mr:"✅ विश्वसनीय सेवा" },
    { en:"💰 Best Prices",            mr:"💰 सर्वोत्तम किंमत" },
    { en:"🏪 500+ Partner Shops",     mr:"🏪 500+ भागीदार दुकाने" },
    { en:"🛵 Local Delivery Karad",   mr:"🛵 कराड लोकल डिलीवरी" },
    { en:"👩 Women Entrepreneur",     mr:"👩 महिला उद्योजक" },
    { en:"🌿 Fresh FMCG Daily",       mr:"🌿 ताजे FMCG दररोज" },
    { en:"🏆 10,000+ Deliveries/mo",  mr:"🏆 10,000+ डिलीवरी/महिना" },
  ];
  const d = [...items,...items];
  return (
    <div style={{ background:T.green, padding:"7px 0", overflow:"hidden", borderBottom:`3px solid ${T.saffron}` }}>
      <div className="ticker" style={{ display:"flex", gap:40, whiteSpace:"nowrap", animation:"marqueeL 20s linear infinite" }}>
        {d.map((item,i)=>(
          <span key={i} style={{ color:"#fff", fontWeight:600, fontSize:".8rem", flexShrink:0 }}>
            {lang==="mr"?item.mr:item.en}
            <span style={{ color:"rgba(255,255,255,.35)", marginLeft:20 }}>|</span>
          </span>
        ))}
      </div>
    </div>
  );
}

/* ─── Product Card ───────────────────────────────────────────────────────── */
function ProdCard({ p, lang, catColor }) {
  const [wish, setWish] = useState(false);
  const disc = p.mrp ? Math.round((1 - parseInt(p.price.replace(/[^0-9]/g,"")) / parseInt(p.mrp.replace(/[^0-9]/g,""))) * 100) : 0;
  return (
    <div className="prod-card" style={{
      background:T.card,
      borderRadius:14,
      border:`1.5px solid ${T.border}`,
      boxShadow:"0 2px 10px rgba(13,34,54,0.07)",
      overflow:"hidden",
      flexShrink:0,
      width:170,
      position:"relative",
      fontFamily:T.font,
    }}>
      {/* image */}
      <div style={{ position:"relative", height:170, overflow:"hidden", background:"#f1f5f9" }}>
        <img className="prod-img" src={p.img} alt={lang==="mr"?p.name_mr:p.name_en}
          onError={e => { e.currentTarget.src = `https://images.unsplash.com/photo-1512436991641-6745cdb1723f?w=400&q=75`; }}
        />
        {/* badge */}
        {p.badge && (
          <div style={{
            position:"absolute", top:8, left:8,
            background:BADGE_COLOR[p.badge]||T.navy,
            color:"#fff", fontSize:9, fontWeight:700,
            padding:"3px 8px", borderRadius:20, letterSpacing:.3,
          }}>{p.badge}</div>
        )}
        {/* discount */}
        {disc > 0 && (
          <div style={{
            position:"absolute", top:8, right:8,
            background:"#fff",
            color:T.red, fontSize:9, fontWeight:800,
            padding:"3px 7px", borderRadius:20,
            boxShadow:"0 2px 6px rgba(0,0,0,.1)",
          }}>{disc}% OFF</div>
        )}
        {/* wishlist */}
        <button onClick={()=>setWish(w=>!w)} style={{
          position:"absolute", bottom:8, right:8,
          width:28, height:28, borderRadius:"50%",
          background:"rgba(255,255,255,.92)",
          border:`1.5px solid ${wish?"#ef4444":T.border}`,
          display:"flex", alignItems:"center", justifyContent:"center",
          cursor:"pointer", fontSize:13,
          transition:"transform .18s",
          boxShadow:"0 2px 6px rgba(0,0,0,.1)",
        }}
          onMouseEnter={e=>e.currentTarget.style.transform="scale(1.2)"}
          onMouseLeave={e=>e.currentTarget.style.transform="scale(1)"}
        >{wish?"❤️":"🤍"}</button>
      </div>

      {/* body */}
      <div style={{ padding:"10px 11px 12px" }}>
        <div style={{ fontWeight:600, fontSize:12, color:T.navy, lineHeight:1.35, marginBottom:5, overflow:"hidden", display:"-webkit-box", WebkitLineClamp:2, WebkitBoxOrient:"vertical" }}>
          {lang==="mr"?p.name_mr:p.name_en}
        </div>
        {/* price */}
        <div style={{ display:"flex", alignItems:"baseline", gap:5, marginBottom:9 }}>
          <span style={{ fontWeight:800, fontSize:14, color:T.navy }}>{p.price}</span>
          {p.mrp && <span style={{ fontSize:11, color:T.muted, textDecoration:"line-through" }}>{p.mrp}</span>}
        </div>
        {/* CTA oval */}
        <button className="oval" style={{
          width:"100%", textAlign:"center",
          background:`linear-gradient(135deg,${catColor},${catColor}bb)`,
          color:"#fff", borderRadius:20, padding:"7px 10px",
          fontSize:11, fontWeight:700,
          boxShadow:`0 3px 10px ${catColor}44`,
        }}
          onMouseEnter={e=>{ e.currentTarget.style.boxShadow=`0 5px 16px ${catColor}66`; }}
          onMouseLeave={e=>{ e.currentTarget.style.boxShadow=`0 3px 10px ${catColor}44`; }}
        >
          {lang==="mr"?"कार्टमध्ये":"Add to Cart"} 🛒
        </button>
      </div>
    </div>
  );
}

/* ─── Product Carousel Row ───────────────────────────────────────────────── */
function CarouselRow({ subKey, lang, catColor }) {
  const products = PRODUCTS[subKey] || [];
  const ref = useRef(null);
  const scroll = dir => {
    if (ref.current) ref.current.scrollBy({ left:dir*190, behavior:"smooth" });
  };
  if (!products.length) return null;
  return (
    <div style={{ position:"relative" }}>
      <div ref={ref} className="carousel" style={{ display:"flex", gap:12, padding:"4px 2px 12px", overflowX:"auto" }}>
        {products.map((p,i)=><ProdCard key={p.id} p={p} lang={lang} catColor={catColor}/>)}
      </div>
      {/* scroll arrows */}
      {products.length > 3 && (
        <>
          <button onClick={()=>scroll(-1)} className="oval" style={{
            position:"absolute", left:-14, top:"40%", transform:"translateY(-50%)",
            width:30, height:30, borderRadius:"50%",
            background:"#fff", border:`1.5px solid ${T.border}`,
            display:"flex", alignItems:"center", justifyContent:"center",
            fontSize:14, boxShadow:"0 2px 10px rgba(0,0,0,.1)",
          }}>‹</button>
          <button onClick={()=>scroll(1)} className="oval" style={{
            position:"absolute", right:-14, top:"40%", transform:"translateY(-50%)",
            width:30, height:30, borderRadius:"50%",
            background:"#fff", border:`1.5px solid ${T.border}`,
            display:"flex", alignItems:"center", justifyContent:"center",
            fontSize:14, boxShadow:"0 2px 10px rgba(0,0,0,.1)",
          }}>›</button>
        </>
      )}
    </div>
  );
}

/* ─── Category Section ───────────────────────────────────────────────────── */
function CatSection({ cat, lang }) {
  const [activeSub, setActiveSub] = useState(cat.subs[0].key);
  const sub = cat.subs.find(s=>s.key===activeSub)||cat.subs[0];
  return (
    <FadeIn>
      <div style={{
        background:T.card,
        borderRadius:18,
        border:`1.5px solid ${T.border}`,
        boxShadow:"0 3px 16px rgba(13,34,54,0.06)",
        overflow:"hidden",
        marginBottom:20,
      }}>
        {/* section header */}
        <div style={{
          background:`linear-gradient(135deg,${T.navy} 0%,${T.navyMd} 100%)`,
          padding:"14px 20px",
          display:"flex", alignItems:"center", justifyContent:"space-between",
        }}>
          <div style={{ display:"flex", alignItems:"center", gap:12 }}>
            <div style={{
              width:40, height:40, borderRadius:10,
              background:`${cat.color}25`, border:`2px solid ${cat.color}55`,
              display:"flex", alignItems:"center", justifyContent:"center",
              fontSize:22,
            }}>{cat.icon}</div>
            <div>
              <div style={{ color:"#fff", fontWeight:800, fontSize:17, letterSpacing:.5 }}>
                {lang==="mr"?cat.mr:cat.en}
              </div>
              <div style={{ color:"rgba(255,255,255,.5)", fontSize:11, marginTop:1 }}>
                KM Mart · {cat.subs.length} {lang==="mr"?"श्रेणी":"categories"}
              </div>
            </div>
          </div>
          <button className="oval" style={{
            background:"transparent", color:"#fff",
            border:"1.5px solid rgba(255,255,255,.3)",
            borderRadius:20, padding:"6px 14px",
            fontSize:11, fontWeight:600,
          }}
            onMouseEnter={e=>{ e.currentTarget.style.background="rgba(255,255,255,.12)"; }}
            onMouseLeave={e=>{ e.currentTarget.style.background="transparent"; }}
          >
            {lang==="mr"?"सर्व पाहा →":"View All →"}
          </button>
        </div>

        {/* sub-category tab bar */}
        <div className="catbar" style={{
          display:"flex", gap:8, padding:"12px 16px 8px",
          overflowX:"auto", borderBottom:`1px solid ${T.border}`,
          background:cat.soft,
        }}>
          {cat.subs.map(s=>{
            const active = s.key===activeSub;
            return (
              <button key={s.key}
                className={`cat-tab oval${active?" active-tab":""}`}
                onClick={()=>setActiveSub(s.key)}
                style={{
                  display:"inline-flex", alignItems:"center", gap:6, flexShrink:0,
                  padding:"8px 16px",
                  background: active ? cat.color : T.card,
                  color: active ? "#fff" : T.navy,
                  border:`1.5px solid ${active?cat.color:T.border}`,
                  borderRadius:24, fontSize:12, fontWeight:active?700:500,
                  boxShadow:active?`0 4px 14px ${cat.color}44`:"0 1px 4px rgba(0,0,0,.05)",
                }}
              >
                <span style={{ fontSize:14 }}>{s.icon}</span>
                {lang==="mr"?s.mr:s.en}
                {(PRODUCTS[s.key]||[]).length > 0 && (
                  <span style={{
                    background:active?"rgba(255,255,255,.25)":T.border,
                    color:active?"#fff":T.muted,
                    borderRadius:20, padding:"1px 6px", fontSize:9, fontWeight:700,
                  }}>{(PRODUCTS[s.key]||[]).length}</span>
                )}
              </button>
            );
          })}
        </div>

        {/* carousel */}
        <div style={{ padding:"14px 20px 16px", position:"relative" }}>
          {(PRODUCTS[activeSub]||[]).length === 0 ? (
            <div style={{
              textAlign:"center", padding:"36px 20px",
              background:cat.soft, borderRadius:12,
              border:`1.5px dashed ${cat.color}44`,
            }}>
              <div style={{ fontSize:36, marginBottom:8 }}>{sub.icon}</div>
              <div style={{ fontWeight:600, color:cat.color, fontSize:13 }}>
                {lang==="mr"?"लवकरच येईल!":"Coming Soon!"}
              </div>
            </div>
          ) : (
            <CarouselRow subKey={activeSub} lang={lang} catColor={cat.color}/>
          )}
        </div>
      </div>
    </FadeIn>
  );
}

/* ─── Hero Banner ────────────────────────────────────────────────────────── */
function HeroBanner({ lang }) {
  const [slide, setSlide] = useState(0);
  const slides = [
    { bg:"linear-gradient(135deg,#0d2236 0%,#1a3a52 100%)", emoji:"🛒",
      head_en:"KM Mart — Your Local Market Online", head_mr:"KM Mart — आपला लोकल मार्केट ऑनलाइन",
      sub_en:"Fashion · Grocery · Beauty · Services · Travel", sub_mr:"फॅशन · किराणा · सौंदर्य · सेवा · प्रवास",
      cta_en:"Shop Now →", cta_mr:"खरेदी करा →", color:T.saffron },
    { bg:"linear-gradient(135deg,#145a2c 0%,#1a7a3c 100%)", emoji:"🌾",
      head_en:"Fresh Vegetables & Fruits Daily", head_mr:"दररोज ताज्या भाज्या व फळे",
      sub_en:"Direct from farms to your doorstep", sub_mr:"शेतातून थेट तुमच्या दारापर्यंत",
      cta_en:"Order Fresh →", cta_mr:"ताजे मागवा →", color:"#fff" },
    { bg:"linear-gradient(135deg,#7c3aed 0%,#9333ea 100%)", emoji:"💄",
      head_en:"Beauty & Fashion Festival", head_mr:"सौंदर्य व फॅशन उत्सव",
      sub_en:"Up to 60% off on top brands", sub_mr:"टॉप ब्रँड्सवर 60% पर्यंत सूट",
      cta_en:"Explore →", cta_mr:"पाहा →", color:"#fbbf24" },
  ];
  useEffect(()=>{ const t=setInterval(()=>setSlide(s=>(s+1)%slides.length),4500); return()=>clearInterval(t); },[]);
  const s = slides[slide];
  return (
    <div style={{ background:s.bg, borderRadius:0, padding:"36px 0 32px", position:"relative", overflow:"hidden", transition:"background .6s ease" }}>
      <div style={{ position:"absolute",top:-80,right:-60,width:300,height:300,borderRadius:"50%",background:"rgba(255,255,255,.06)",pointerEvents:"none" }}/>
      <div style={{ position:"absolute",bottom:-60,left:-60,width:200,height:200,borderRadius:"50%",background:"rgba(255,255,255,.04)",pointerEvents:"none" }}/>
      <div className="site-container" style={{ position:"relative", zIndex:1, display:"flex", alignItems:"center", justifyContent:"space-between", gap:20 }}>
        <div style={{ flex:1 }}>
          <div style={{ display:"inline-flex", alignItems:"center", gap:7, background:"rgba(255,255,255,.12)", borderRadius:20, padding:"4px 13px", border:"1px solid rgba(255,255,255,.2)", marginBottom:14, backdropFilter:"blur(6px)" }}>
            <span style={{ fontSize:13 }}>🛍️</span>
            <span style={{ color:"rgba(255,255,255,.85)", fontSize:11, fontWeight:600 }}>
              {lang==="mr"?"खुशहाल मुशायरा · महाराष्ट्र":"Khushal Mushayra · Maharashtra"}
            </span>
          </div>
          <h1 className="site-page-title" style={{ margin:"0 0 8px", fontWeight:900, color:"#fff" }}>
            {lang==="mr"?s.head_mr:s.head_en}
          </h1>
          <p className="site-page-subtitle" style={{ color:"rgba(255,255,255,.7)", margin:"0 0 22px" }}>
            {lang==="mr"?s.sub_mr:s.sub_en}
          </p>
          <div style={{ display:"flex", gap:10, flexWrap:"wrap" }}>
            <button className="oval" style={{
              background:s.color, color:s.color==="#fff"?T.navy:"#fff",
              borderRadius:24, padding:"11px 22px",
              fontSize:14, fontWeight:800,
              boxShadow:`0 4px 18px rgba(0,0,0,.2)`,
              animation:"pulseSaf 2.5s infinite",
            }}>
              {lang==="mr"?s.cta_mr:s.cta_en}
            </button>
            <button className="oval" style={{
              background:"rgba(255,255,255,.12)", color:"#fff",
              border:"1.5px solid rgba(255,255,255,.3)",
              borderRadius:24, padding:"11px 22px",
              fontSize:13, fontWeight:600, backdropFilter:"blur(6px)",
            }}
              onMouseEnter={e=>e.currentTarget.style.background="rgba(255,255,255,.22)"}
              onMouseLeave={e=>e.currentTarget.style.background="rgba(255,255,255,.12)"}
            >
              {lang==="mr"?"अधिक जाणून घ्या":"Learn More"}
            </button>
          </div>
        </div>
        <div style={{ fontSize:"clamp(4rem,10vw,7rem)", animation:"float 3s ease-in-out infinite", flexShrink:0 }} className="hide-mobile">
          {s.emoji}
        </div>
      </div>
      {/* slide dots */}
      <div style={{ display:"flex", gap:7, justifyContent:"center", marginTop:20, position:"relative", zIndex:1 }}>
        {slides.map((_,i)=>(
          <button key={i} onClick={()=>setSlide(i)} style={{
            width:i===slide?22:7, height:7,
            borderRadius:4, border:"none",
            background:i===slide?"#fff":"rgba(255,255,255,.35)",
            cursor:"pointer", transition:"all .25s", padding:0,
          }}/>
        ))}
      </div>
    </div>
  );
}

/* ─── Main Category Grid (top nav) ──────────────────────────────────────── */
function MainCatGrid({ lang, onSelect }) {
  return (
    <div style={{ background:"#fff", borderBottom:`1px solid ${T.border}`, padding:"16px 0" }}>
      <div className="site-container">
        <div className="main-cats" style={{ display:"grid", gridTemplateColumns:"repeat(6,1fr)", gap:12 }}>
          {MAIN_CATS.map((cat,i)=>(
            <FadeIn key={cat.key} delay={i*.05}>
              <button onClick={()=>onSelect(cat.key)} className="cat-tab oval" style={{
                display:"flex", flexDirection:"column", alignItems:"center", gap:6,
                width:"100%", padding:"12px 8px",
                background:cat.soft,
                border:`1.5px solid ${cat.color}22`,
                borderRadius:14,
                boxShadow:"0 2px 8px rgba(0,0,0,.04)",
              }}>
                <div style={{
                  width:46, height:46, borderRadius:"50%",
                  background:`${cat.color}18`, border:`2px solid ${cat.color}30`,
                  display:"flex", alignItems:"center", justifyContent:"center", fontSize:24,
                }}>{cat.icon}</div>
                <div style={{ fontWeight:700, fontSize:11, color:T.navy, textAlign:"center", lineHeight:1.3 }}>
                  {lang==="mr"?cat.mr:cat.en}
                </div>
                <div style={{
                  background:cat.color, color:"#fff",
                  borderRadius:20, padding:"2px 8px", fontSize:9, fontWeight:700,
                }}>
                  {cat.subs.length} {lang==="mr"?"श्रेणी":"cats"}
                </div>
              </button>
            </FadeIn>
          ))}
        </div>
      </div>
    </div>
  );
}

/* ─── Stats Bar ──────────────────────────────────────────────────────────── */
function StatsBar({ lang }) {
  const stats = [
    { icon:"🏪", val:"500+", en:"Partner Shops",    mr:"भागीदार दुकाने",  color:T.saffron },
    { icon:"📦", val:"10K+", en:"Monthly Deliveries",mr:"मासिक डिलीवरी", color:T.green   },
    { icon:"👥", val:"100+", en:"Delivery Partners", mr:"डिलीवरी पार्टनर",color:T.blue    },
    { icon:"🌿", val:"200+", en:"FMCG Products",     mr:"FMCG उत्पाद",    color:T.purple  },
  ];
  return (
    <div style={{ background:"#fff", borderTop:`1px solid ${T.border}`, borderBottom:`1px solid ${T.border}`, padding:"16px 0" }}>
      <div className="site-container">
        <div className="stats-row" style={{ display:"grid", gridTemplateColumns:"repeat(4,1fr)", gap:12 }}>
          {stats.map((s,i)=>(
            <FadeIn key={i} delay={i*.06}>
              <div style={{
                display:"flex", alignItems:"center", gap:12,
                background:`${s.color}09`, border:`1.5px solid ${s.color}22`,
                borderRadius:14, padding:"14px 16px",
                boxShadow:"0 2px 8px rgba(0,0,0,.04)",
                transition:"transform .2s",
              }} className="stats-card"
                onMouseEnter={e=>e.currentTarget.style.transform="translateY(-2px)"}
                onMouseLeave={e=>e.currentTarget.style.transform="translateY(0)"}
              >
                <div style={{ fontSize:28 }}>{s.icon}</div>
                <div className="stats-copy">
                  <div style={{ fontWeight:900, fontSize:20, color:s.color, lineHeight:1 }}>{s.val}</div>
                  <div style={{ fontSize:11, color:T.muted, marginTop:2 }}>{lang==="mr"?s.mr:s.en}</div>
                </div>
              </div>
            </FadeIn>
          ))}
        </div>
      </div>
    </div>
  );
}

/* ─── Promo Banner Strip ─────────────────────────────────────────────────── */
function PromoBanners({ lang }) {
  const banners = [
    { icon:"🎉", bg:`linear-gradient(135deg,${T.saffron},${T.amber})`,
      en:"First Order — FREE Delivery!", mr:"पहिली ऑर्डर — मोफत डिलीवरी!",
      sub_en:"Use code: KMFIRST", sub_mr:"कोड वापरा: KMFIRST" },
    { icon:"👩‍💼", bg:`linear-gradient(135deg,${T.purple},#9333ea)`,
      en:"Women Entrepreneur Training", mr:"महिला उद्योजक प्रशिक्षण",
      sub_en:"Register for free workshop", sub_mr:"मोफत वर्कशॉपसाठी नोंदणी करा" },
    { icon:"🏪", bg:`linear-gradient(135deg,${T.navy},${T.navyMd})`,
      en:"Partner Your Shop with KM Mart", mr:"KM Mart सोबत दुकान जोडा",
      sub_en:"Reach 10,000+ customers", sub_mr:"10,000+ ग्राहकांपर्यंत पोहोचा" },
  ];
  return (
    <div className="promo-grid" style={{ display:"grid", gridTemplateColumns:"repeat(3,1fr)", gap:12 }}>
      {banners.map((b,i)=>(
        <FadeIn key={i} delay={i*.07}>
          <div style={{
            background:b.bg, borderRadius:14, padding:"16px 18px",
            display:"flex", alignItems:"center", gap:12, cursor:"pointer",
            transition:"transform .2s, box-shadow .2s",
          }}
            onMouseEnter={e=>{ e.currentTarget.style.transform="translateY(-3px)"; e.currentTarget.style.boxShadow="0 10px 30px rgba(0,0,0,.2)"; }}
            onMouseLeave={e=>{ e.currentTarget.style.transform="translateY(0)"; e.currentTarget.style.boxShadow="none"; }}
          >
            <div style={{ fontSize:32, flexShrink:0 }}>{b.icon}</div>
            <div>
              <div style={{ color:"#fff", fontWeight:800, fontSize:13, lineHeight:1.3 }}>
                {lang==="mr"?b.mr:b.en}
              </div>
              <div style={{ color:"rgba(255,255,255,.75)", fontSize:11, marginTop:3 }}>
                {lang==="mr"?b.sub_mr:b.sub_en}
              </div>
            </div>
          </div>
        </FadeIn>
      ))}
    </div>
  );
}

/* ─── Globe FAB ──────────────────────────────────────────────────────────── */
function GlobeFAB({ lang, setLang }) {
  const [open, setOpen] = useState(false);
  return (
    <div style={{ position:"fixed", bottom:24, right:24, zIndex:1000 }}>
      {open && (
        <div style={{
          position:"absolute", bottom:62, right:0,
          background:"#fff", borderRadius:12,
          boxShadow:"0 8px 28px rgba(13,34,54,.15)",
          overflow:"hidden", minWidth:148,
          border:`1px solid ${T.border}`,
          animation:"popIn .18s ease both",
        }}>
          {[{code:"mr",label:"🇮🇳  मराठी"},{code:"en",label:"🇬🇧  English"}].map(o=>(
            <button key={o.code} onClick={()=>{ setLang(o.code); setOpen(false); }} style={{
              display:"flex", alignItems:"center", width:"100%",
              padding:"10px 16px", border:"none", cursor:"pointer",
              fontSize:13, fontWeight:lang===o.code?700:500,
              background:lang===o.code?T.greenLt:"#fff",
              color:lang===o.code?T.green:"#444",
              borderLeft:lang===o.code?`3px solid ${T.green}`:"3px solid transparent",
              fontFamily:T.font, transition:"background .12s",
            }}>
              {o.label}
            </button>
          ))}
        </div>
      )}
      <button onClick={()=>setOpen(o=>!o)} style={{
        width:52, height:52, borderRadius:"50%",
        background:`linear-gradient(135deg,${T.navy},${T.green})`,
        border:`2px solid ${T.saffron}`, cursor:"pointer",
        display:"flex", alignItems:"center", justifyContent:"center", fontSize:22,
        boxShadow:`0 4px 20px ${T.navy}55`,
        animation:"pulseGrn 3s ease infinite",
        transition:"transform .2s",
      }}
        onMouseEnter={e=>e.currentTarget.style.transform="scale(1.12)"}
        onMouseLeave={e=>e.currentTarget.style.transform="scale(1)"}
      >🌐</button>
    </div>
  );
}

/* ─── Main Export ────────────────────────────────────────────────────────── */
export default function DeliveryHome() {
  const { lang, setLang } = useLang();
  const [focusCat, setFocusCat] = useState(null);
  const catRefs = useRef({});

  const scrollToCat = (key) => {
    setFocusCat(key);
    setTimeout(() => {
      catRefs.current[key]?.scrollIntoView({ behavior:"smooth", block:"start" });
    }, 60);
  };

  return (
    <>
      <style>{GS}</style>
      <Navbar/>
      <Tricolor h={5}/>
      <Ticker lang={lang}/>
      <HeroBanner lang={lang}/>
      <MainCatGrid lang={lang} onSelect={scrollToCat}/>

      {/* KM Mart brand strip */}
      <div style={{ background:`linear-gradient(90deg,${T.navy},${T.navyMd})`, padding:"10px 20px", textAlign:"center" }}>
        <span style={{ color:"#fff", fontWeight:800, fontSize:16, letterSpacing:2 }}>
          🛒 KM MART
        </span>
        <span style={{ color:"rgba(255,255,255,.5)", margin:"0 12px" }}>|</span>
        <span style={{ color:T.saffron, fontWeight:600, fontSize:12 }}>
          {lang==="mr"
            ? "खुशहाल मुशायरा सोशल वेलफेअर & चॅरिटेबल ट्रस्ट, महाराष्ट्र"
            : "Khushal Mushayra Social Welfare & Charitable Trust, Maharashtra"}
        </span>
      </div>

      {/* Main content */}
      <div className="site-container" style={{ paddingBlock:"24px 60px" }}>

        {/* Promo banners */}
        <FadeIn>
          <div style={{ marginBottom:24 }}>
            <PromoBanners lang={lang}/>
          </div>
        </FadeIn>

        {/* Stats */}
        <div style={{ marginBottom:24 }}>
          <StatsBar lang={lang}/>
        </div>

        {/* Category sections */}
        {MAIN_CATS.map(cat=>(
          <div key={cat.key} ref={el=>catRefs.current[cat.key]=el}>
            <CatSection cat={cat} lang={lang}/>
          </div>
        ))}
      </div>

      {/* Footer CTA */}
      <section style={{ background:`linear-gradient(135deg,${T.navy} 0%,#1a3a5c 50%,${T.greenDk} 100%)`, padding:"36px 0" }}>
        <Tricolor h={4}/>
        <div className="site-container" style={{ textAlign:"center", paddingBlock:"28px 10px" }}>
          <div style={{ fontSize:48, marginBottom:12, animation:"float 3s ease-in-out infinite" }}>🌙</div>
          <h2 className="site-section-title" style={{ color:"#fff", margin:"0 0 8px" }}>
            {lang==="mr"?"KM Mart सोबत जोडा":"Join KM Mart Today"}
          </h2>
          <p className="site-page-subtitle" style={{ color:"rgba(255,255,255,.65)", margin:"0 auto 24px", maxWidth:520 }}>
            {lang==="mr"
              ? "समाजाच्या प्रगतीसाठी, स्थानिक व्यापार आणि रोजगारासाठी एकत्र येऊया।"
              : "Together for community progress, local trade, and employment in Maharashtra."}
          </p>
          <div style={{ display:"flex", gap:12, justifyContent:"center", flexWrap:"wrap" }}>
            <button className="oval" style={{
              background:T.saffron, color:"#fff",
              borderRadius:24, padding:"13px 28px",
              fontSize:14, fontWeight:800,
              boxShadow:`0 4px 18px ${T.saffron}66`,
              animation:"pulseSaf 2.5s infinite",
            }}>
              🏪 {lang==="mr"?"दुकानदार म्हणून सामील व्हा →":"Join as Shopkeeper →"}
            </button>
            <button className="oval" style={{
              background:"rgba(255,255,255,.1)", color:"#fff",
              border:"1.5px solid rgba(255,255,255,.3)",
              borderRadius:24, padding:"13px 24px",
              fontSize:14, fontWeight:600, backdropFilter:"blur(6px)",
            }}
              onMouseEnter={e=>e.currentTarget.style.background="rgba(255,255,255,.2)"}
              onMouseLeave={e=>e.currentTarget.style.background="rgba(255,255,255,.1)"}
            >
              🛵 {lang==="mr"?"डिलीवरी पार्टनर बना →":"Become Delivery Partner →"}
            </button>
          </div>
        </div>
      </section>

      <Footer/>
     
    </>
  );
}