import React, { useMemo, useState } from "react";
import Navbar from "./navbar";
import Footer from "./footer";
import { useLang } from "./useLang";

/*
 * Tailwind CSS version of the Khushhaal Muashara marketplace.
 * Keeps the original MAIN_CATS and PRODUCTS data below.
 * Make sure Tailwind is configured in your React project.
 */

const MAIN_CATS = [
  {
    key:"handicrafts", icon:"🧵", color:"#db2777", soft:"#fdf2f8",
    en:"Handicrafts & Textiles", mr:"हस्तकला व कापड",
    subs:[
      { key:"embroidery", icon:"🪡", en:"Embroidery & Zari",    mr:"भरतकाम व जरी"   },
      { key:"handloom",   icon:"🧶", en:"Handloom Sarees",      mr:"हातमाग साड्या"   },
      { key:"crochet",    icon:"🧷", en:"Crochet & Knitting",   mr:"क्रोशे व विणकाम"},
      { key:"patchwork",  icon:"🪢", en:"Patchwork & Quilts",   mr:"पॅचवर्क व रजाई" },
    ],
  },
  {
    key:"food", icon:"🍱", color:"#d97706", soft:"#fffbeb",
    en:"Home Food Products", mr:"घरगुती खाद्यपदार्थ",
    subs:[
      { key:"masala",   icon:"🌶️", en:"Spices & Masala",    mr:"मसाले"           },
      { key:"pickle",   icon:"🫙", en:"Pickles & Chutney",  mr:"लोणचे व चटणी"   },
      { key:"snacks",   icon:"🍘", en:"Snacks & Farsan",    mr:"स्नॅक्स व फरसाण" },
      { key:"sweets",   icon:"🍮", en:"Sweets & Mithai",    mr:"मिठाई"           },
    ],
  },
  {
    key:"beauty", icon:"💄", color:"#9333ea", soft:"#faf5ff",
    en:"Beauty & Wellness", mr:"सौंदर्य व आरोग्य",
    subs:[
      { key:"skincare",  icon:"🧴", en:"Skincare Products",  mr:"त्वचा काळजी"    },
      { key:"haircare",  icon:"💆", en:"Hair Care",          mr:"केस काळजी"      },
      { key:"herbal",    icon:"🌿", en:"Herbal Remedies",    mr:"हर्बल उपाय"     },
      { key:"soap",      icon:"🧼", en:"Natural Soaps",      mr:"नैसर्गिक साबण"  },
    ],
  },
  {
    key:"fashion", icon:"👗", color:"#e11d48", soft:"#fff1f2",
    en:"Fashion & Accessories", mr:"फॅशन व दागिने",
    subs:[
      { key:"jewellery", icon:"💍", en:"Jewellery",          mr:"दागिने"          },
      { key:"bags",      icon:"👜", en:"Bags & Purses",      mr:"बॅग्ज"           },
      { key:"dupatta",   icon:"🧣", en:"Dupattas & Stoles",  mr:"दुपट्टे व स्टोल"},
      { key:"footwear",  icon:"👡", en:"Footwear",           mr:"पादत्राणे"       },
    ],
  },
  {
    key:"training", icon:"📚", color:"#0891b2", soft:"#ecfeff",
    en:"Training & Courses", mr:"प्रशिक्षण",
    subs:[
      { key:"stitching",  icon:"🪡", en:"Tailoring & Stitching", mr:"शिवणकाम"       },
      { key:"baking",     icon:"🎂", en:"Baking & Cooking",      mr:"बेकिंग"        },
      { key:"beauty_crs", icon:"💅", en:"Beauty Course",         mr:"ब्यूटी कोर्स"  },
      { key:"digital",    icon:"💻", en:"Digital Skills",        mr:"डिजिटल कौशल्य" },
    ],
  },
  {
    key:"home", icon:"🏠", color:"#16a34a", soft:"#f0fdf4",
    en:"Home Decor & Gifts", mr:"घर सजावट व भेटवस्तू",
    subs:[
      { key:"decor",   icon:"🪔", en:"Home Decor Items",    mr:"घर सजावट"        },
      { key:"gifts",   icon:"🎁", en:"Gift Packs & Combos", mr:"गिफ्ट पॅक"       },
      { key:"candles", icon:"🕯️", en:"Candles & Diyas",     mr:"मेणबत्त्या व दिवे"},
      { key:"pottery", icon:"🏺", en:"Pottery & Ceramics",  mr:"मातीकाम"         },
    ],
  },
];

/* ─── Products per sub-category ─────────────────────────────────────────── */
const PRODUCTS = {
  embroidery: [
    { id:1,  name_en:"Phulkari Dupatta",       name_mr:"फुलकारी दुपट्टा",        price:"₹899",  mrp:"₹1,400", img:"https://images.unsplash.com/photo-1610189020876-25c2d5ff0c01?w=400&q=75", badge:"Handmade" },
    { id:2,  name_en:"Embroidered Cushion",    name_mr:"भरतकाम उशी",             price:"₹499",  mrp:"₹750",   img:"https://images.unsplash.com/photo-1555041469-a586c61ea9bc?w=400&q=75", badge:"Popular"  },
    { id:3,  name_en:"Zari Work Blouse",       name_mr:"जरी वर्क ब्लाऊज",        price:"₹699",  mrp:"₹1,100", img:"https://images.unsplash.com/photo-1583338851170-8a21f92ce577?w=400&q=75", badge:"New"      },
    { id:4,  name_en:"Hand Embroidered Bag",   name_mr:"हस्तनिर्मित बॅग",         price:"₹599",  mrp:"₹999",   img:"https://images.unsplash.com/photo-1548036328-c9fa89d128fa?w=400&q=75", badge:null       },
  ],
  handloom:   [
    { id:5,  name_en:"Cotton Handloom Saree",  name_mr:"कापूस हातमाग साडी",      price:"₹1,299",mrp:"₹2,000", img:"https://images.unsplash.com/photo-1610189020876-25c2d5ff0c01?w=400&q=75", badge:"Trending" },
    { id:6,  name_en:"Paithani Dupatta",       name_mr:"पैठणी दुपट्टा",          price:"₹2,499",mrp:"₹3,500", img:"https://images.unsplash.com/photo-1595777457583-95e059d581b8?w=400&q=75", badge:"Premium"  },
    { id:7,  name_en:"Silk Stole",             name_mr:"सिल्क स्टोल",            price:"₹799",  mrp:"₹1,200", img:"https://images.unsplash.com/photo-1562572159-4efd90ac7f19?w=400&q=75", badge:null       },
  ],
  crochet:    [
    { id:8,  name_en:"Crochet Clutch Bag",     name_mr:"क्रोशे क्लच बॅग",        price:"₹349",  mrp:"₹550",   img:"https://images.unsplash.com/photo-1548036328-c9fa89d128fa?w=400&q=75", badge:"New"      },
    { id:9,  name_en:"Woolen Baby Blanket",    name_mr:"लोकरी बाळ ब्लँकेट",      price:"₹549",  mrp:"₹850",   img:"https://images.unsplash.com/photo-1522771930-78848d9293e8?w=400&q=75", badge:"Popular"  },
  ],
  patchwork:  [
    { id:10, name_en:"Patchwork Quilt",        name_mr:"पॅचवर्क रजाई",           price:"₹1,499",mrp:"₹2,200", img:"https://images.unsplash.com/photo-1555041469-a586c61ea9bc?w=400&q=75", badge:"Handmade" },
    { id:11, name_en:"Patchwork Tote Bag",     name_mr:"पॅचवर्क टोट बॅग",        price:"₹449",  mrp:"₹700",   img:"https://images.unsplash.com/photo-1548036328-c9fa89d128fa?w=400&q=75", badge:null       },
  ],
  masala:     [
    { id:12, name_en:"Home Masala Set 5 Types",name_mr:"घरगुती मसाला सेट",        price:"₹299",  mrp:"₹449",   img:"https://images.unsplash.com/photo-1596040033229-a9821ebd058d?w=400&q=75", badge:"Bestseller"},
    { id:13, name_en:"Garam Masala 100g",      name_mr:"गरम मसाला 100g",         price:"₹89",   mrp:"₹130",   img:"https://images.unsplash.com/photo-1455619452474-d2be8b1e70cd?w=400&q=75", badge:"Fresh"    },
    { id:14, name_en:"Biryani Masala 50g",     name_mr:"बिर्याणी मसाला 50g",     price:"₹69",   mrp:"₹99",    img:"https://images.unsplash.com/photo-1562967914-608f82629710?w=400&q=75", badge:"Popular"  },
    { id:15, name_en:"Chaat Masala 100g",      name_mr:"चाट मसाला 100g",         price:"₹59",   mrp:"₹90",    img:"https://images.unsplash.com/photo-1596040033229-a9821ebd058d?w=400&q=75", badge:null       },
  ],
  pickle:     [
    { id:16, name_en:"Mixed Pickle 500g",      name_mr:"मिश्रित लोणचे 500g",      price:"₹149",  mrp:"₹220",   img:"https://images.unsplash.com/photo-1571680322279-a226e6a4cc2a?w=400&q=75", badge:"Popular"  },
    { id:17, name_en:"Mango Pickle 500g",      name_mr:"आंबा लोणचे 500g",         price:"₹169",  mrp:"₹250",   img:"https://images.unsplash.com/photo-1553279768-865429fa0078?w=400&q=75", badge:"Trending" },
    { id:18, name_en:"Green Chilli Chutney",   name_mr:"हिरवी मिरची चटणी",        price:"₹79",   mrp:"₹120",   img:"https://images.unsplash.com/photo-1540420773420-3366772f4999?w=400&q=75", badge:null       },
  ],
  snacks:     [
    { id:19, name_en:"Millet Cookies 250g",    name_mr:"मिलेट कुकीज 250g",        price:"₹149",  mrp:"₹199",   img:"https://images.unsplash.com/photo-1499636136210-6f4ee915583e?w=400&q=75", badge:"Healthy"  },
    { id:20, name_en:"Chakli Pack 200g",       name_mr:"चकली पॅक 200g",           price:"₹99",   mrp:"₹150",   img:"https://images.unsplash.com/photo-1626804475297-41608ea09aeb?w=400&q=75", badge:"Popular"  },
    { id:21, name_en:"Ladoo Mix Box",          name_mr:"लाडू मिक्स बॉक्स",        price:"₹299",  mrp:"₹450",   img:"https://images.unsplash.com/photo-1558618666-fcd25c85cd64?w=400&q=75", badge:"Festive"  },
  ],
  sweets:     [
    { id:22, name_en:"Puran Poli (6 pcs)",     name_mr:"पुरण पोळी 6 नग",          price:"₹199",  mrp:"₹299",   img:"https://images.unsplash.com/photo-1565557623262-b51c2513a641?w=400&q=75", badge:"Homemade" },
    { id:23, name_en:"Modak Box (12 pcs)",     name_mr:"मोदक बॉक्स 12 नग",        price:"₹299",  mrp:"₹450",   img:"https://images.unsplash.com/photo-1558618666-fcd25c85cd64?w=400&q=75", badge:"Popular"  },
  ],
  skincare:   [
    { id:24, name_en:"Haldi-Chandan Face Pack",name_mr:"हळद-चंदन फेस पॅक",       price:"₹199",  mrp:"₹299",   img:"https://images.unsplash.com/photo-1570172619644-dfd03ed5d881?w=400&q=75", badge:"Natural"  },
    { id:25, name_en:"Rose Water 100ml",       name_mr:"गुलाब पाणी 100ml",        price:"₹99",   mrp:"₹150",   img:"https://images.unsplash.com/photo-1541643600914-78b084683702?w=400&q=75", badge:"Popular"  },
    { id:26, name_en:"Aloe Vera Gel 150g",     name_mr:"कोरफड जेल 150g",         price:"₹149",  mrp:"₹220",   img:"https://images.unsplash.com/photo-1515377905703-c4788e51af15?w=400&q=75", badge:"Organic"  },
  ],
  haircare:   [
    { id:27, name_en:"Amla Hair Oil 200ml",    name_mr:"आवळा केस तेल 200ml",      price:"₹149",  mrp:"₹220",   img:"https://images.unsplash.com/photo-1522337360788-8b13dee7a37e?w=400&q=75", badge:"Popular"  },
    { id:28, name_en:"Brahmi Powder 100g",     name_mr:"ब्राह्मी पावडर 100g",     price:"₹99",   mrp:"₹149",   img:"https://images.unsplash.com/photo-1515377905703-c4788e51af15?w=400&q=75", badge:"Herbal"   },
  ],
  herbal:     [
    { id:29, name_en:"Tulsi-Ginger Kadha",     name_mr:"तुळस-आले काढा",           price:"₹129",  mrp:"₹199",   img:"https://images.unsplash.com/photo-1534353436294-0dbd4bdac845?w=400&q=75", badge:"Immunity" },
    { id:30, name_en:"Herbal Tea 100g",        name_mr:"हर्बल चहा 100g",          price:"₹149",  mrp:"₹220",   img:"https://images.unsplash.com/photo-1565357023885-6be8f2e72bc3?w=400&q=75", badge:"Healthy"  },
  ],
  soap:       [
    { id:31, name_en:"Neem Handmade Soap",     name_mr:"कडुनिंब हस्तनिर्मित साबण",price:"₹89",   mrp:"₹130",   img:"https://images.unsplash.com/photo-1602928321679-560bb453f190?w=400&q=75", badge:"Handmade" },
    { id:32, name_en:"Lavender Soap Pack 3",   name_mr:"लॅव्हेंडर साबण पॅक 3",   price:"₹199",  mrp:"₹299",   img:"https://images.unsplash.com/photo-1612817288484-6f916006741a?w=400&q=75", badge:"Popular"  },
    { id:33, name_en:"Charcoal Detox Soap",    name_mr:"चारकोल डिटॉक्स साबण",    price:"₹99",   mrp:"₹149",   img:"https://images.unsplash.com/photo-1584820927498-cfe5211fd8bf?w=400&q=75", badge:null       },
  ],
  jewellery:  [
    { id:34, name_en:"Terracotta Earrings",    name_mr:"टेराकोटा इयरिंग",         price:"₹199",  mrp:"₹299",   img:"https://images.unsplash.com/photo-1535632066927-ab7c9ab60908?w=400&q=75", badge:"Handmade" },
    { id:35, name_en:"Thread Bangle Set",      name_mr:"धागा बांगडी सेट",         price:"₹149",  mrp:"₹220",   img:"https://images.unsplash.com/photo-1573408301185-9519f94816b5?w=400&q=75", badge:"Popular"  },
    { id:36, name_en:"Meenakari Necklace",     name_mr:"मीनाकारी नेकलेस",         price:"₹599",  mrp:"₹899",   img:"https://images.unsplash.com/photo-1515562141207-7a88fb7ce338?w=400&q=75", badge:"Trending" },
  ],
  bags:       [
    { id:37, name_en:"Jute Shoulder Bag",      name_mr:"ज्यूट शोल्डर बॅग",        price:"₹349",  mrp:"₹550",   img:"https://images.unsplash.com/photo-1548036328-c9fa89d128fa?w=400&q=75", badge:"Eco-Friendly"},
    { id:38, name_en:"Embroidered Clutch",     name_mr:"भरतकाम क्लच",             price:"₹299",  mrp:"₹450",   img:"https://images.unsplash.com/photo-1584917865442-de89df76afd3?w=400&q=75", badge:"Popular"  },
  ],
  dupatta:    [
    { id:39, name_en:"Bandhani Dupatta",       name_mr:"बंधानी दुपट्टा",           price:"₹499",  mrp:"₹750",   img:"https://images.unsplash.com/photo-1562572159-4efd90ac7f19?w=400&q=75", badge:"Trending" },
    { id:40, name_en:"Chiffon Printed Stole",  name_mr:"शिफॉन प्रिंटेड स्टोल",    price:"₹299",  mrp:"₹450",   img:"https://images.unsplash.com/photo-1515372039744-b8f02a3ae446?w=400&q=75", badge:"Popular"  },
  ],
  footwear:   [
    { id:41, name_en:"Kolhapuri Chappal",      name_mr:"कोल्हापुरी चप्पल",         price:"₹699",  mrp:"₹1,100", img:"https://images.unsplash.com/photo-1543163521-1bf539c55dd2?w=400&q=75", badge:"Craft"    },
    { id:42, name_en:"Embroidered Juttis",     name_mr:"भरतकाम जुत्ती",           price:"₹599",  mrp:"₹899",   img:"https://images.unsplash.com/photo-1515955656352-a1fa3ffcd111?w=400&q=75", badge:"Handmade" },
  ],
  stitching:  [
    { id:43, name_en:"Tailoring Basics (1 Mo)",name_mr:"शिवणकाम बेसिक (1 महिना)", price:"₹1,500",mrp:"₹2,500", img:"https://images.unsplash.com/photo-1558769132-cb1aea458c5e?w=400&q=75", badge:"Enroll"   },
    { id:44, name_en:"Advanced Blouse Design", name_mr:"अॅडव्हान्स ब्लाऊज डिझाइन",price:"₹2,000",mrp:"₹3,000", img:"https://images.unsplash.com/photo-1483985988355-763728e1935b?w=400&q=75", badge:"Popular"  },
  ],
  baking:     [
    { id:45, name_en:"Home Baking Course",     name_mr:"होम बेकिंग कोर्स",         price:"₹1,200",mrp:"₹2,000", img:"https://images.unsplash.com/photo-1486427944299-d1955d23e34d?w=400&q=75", badge:"Trending" },
    { id:46, name_en:"Cake Decoration Class",  name_mr:"केक डेकोरेशन क्लास",      price:"₹800",  mrp:"₹1,200", img:"https://images.unsplash.com/photo-1587563871167-1ee9c731aefb?w=400&q=75", badge:"Popular"  },
  ],
  beauty_crs: [
    { id:47, name_en:"Makeup Artist Course",   name_mr:"मेकअप आर्टिस्ट कोर्स",    price:"₹3,000",mrp:"₹5,000", img:"https://images.unsplash.com/photo-1522337360788-8b13dee7a37e?w=400&q=75", badge:"Enroll"   },
    { id:48, name_en:"Mehendi Design Course",  name_mr:"मेहेंदी डिझाइन कोर्स",    price:"₹1,500",mrp:"₹2,500", img:"https://images.unsplash.com/photo-1557825835-70d97c4aa567?w=400&q=75", badge:"Popular"  },
  ],
  digital:    [
    { id:49, name_en:"Social Media Marketing", name_mr:"सोशल मीडिया मार्केटिंग",   price:"₹2,000",mrp:"₹3,500", img:"https://images.unsplash.com/photo-1499951360447-b19be8fe80f5?w=400&q=75", badge:"Trending" },
    { id:50, name_en:"Basic Computer Skills",  name_mr:"बेसिक कॉम्प्युटर कोर्स",   price:"₹1,000",mrp:"₹1,800", img:"https://images.unsplash.com/photo-1517694712202-14dd9538aa97?w=400&q=75", badge:"Enroll"   },
  ],
  decor:      [
    { id:51, name_en:"Terracotta Diya Set",    name_mr:"टेराकोटा दिवा सेट",        price:"₹299",  mrp:"₹450",   img:"https://images.unsplash.com/photo-1512436991641-6745cdb1723f?w=400&q=75", badge:"Festive"  },
    { id:52, name_en:"Warli Art Frame",        name_mr:"वारली आर्ट फ्रेम",          price:"₹499",  mrp:"₹750",   img:"https://images.unsplash.com/photo-1513519245088-0e12902e5a38?w=400&q=75", badge:"Handmade" },
    { id:53, name_en:"Macramé Wall Hanging",   name_mr:"मॅक्रेमे वॉल हँगिंग",      price:"₹699",  mrp:"₹1,100", img:"https://images.unsplash.com/photo-1513519245088-0e12902e5a38?w=400&q=75", badge:"Popular"  },
  ],
  gifts:      [
    { id:54, name_en:"Festive Hamper Box",     name_mr:"उत्सव हॅम्पर बॉक्स",       price:"₹999",  mrp:"₹1,500", img:"https://images.unsplash.com/photo-1512436991641-6745cdb1723f?w=400&q=75", badge:"Popular"  },
    { id:55, name_en:"Women's Gift Set",       name_mr:"महिला गिफ्ट सेट",           price:"₹699",  mrp:"₹1,000", img:"https://images.unsplash.com/photo-1549465220-1a8b9238cd48?w=400&q=75", badge:"New"      },
  ],
  candles:    [
    { id:56, name_en:"Soy Wax Candle Set",     name_mr:"सोय वॅक्स मेणबत्ती सेट",   price:"₹349",  mrp:"₹550",   img:"https://images.unsplash.com/photo-1602874801006-eda98eb8b4a1?w=400&q=75", badge:"Handmade" },
    { id:57, name_en:"Terracotta Diya 12pc",   name_mr:"टेराकोटा दिवे 12 नग",      price:"₹199",  mrp:"₹299",   img:"https://images.unsplash.com/photo-1571580486319-7a37dcbff4ff?w=400&q=75", badge:"Festive"  },
  ],
  pottery:    [
    { id:58, name_en:"Hand-painted Pot",       name_mr:"हाताने रंगवलेले भांडे",     price:"₹499",  mrp:"₹750",   img:"https://images.unsplash.com/photo-1565193566173-7a0ee3dbe261?w=400&q=75", badge:"Craft"    },
    { id:59, name_en:"Clay Cup Set (6 pcs)",   name_mr:"मातीचे कप 6 नग",            price:"₹399",  mrp:"₹600",   img:"https://images.unsplash.com/photo-1565193566173-7a0ee3dbe261?w=400&q=75", badge:"Handmade" },
  ],
};



const BADGE_COLOR = {
  Bestseller: "bg-rose-50 text-rose-700", Popular: "bg-violet-50 text-violet-700",
  New: "bg-sky-50 text-sky-700", Trending: "bg-pink-50 text-pink-700",
  Handmade: "bg-fuchsia-50 text-fuchsia-700", Healthy: "bg-green-50 text-green-700",
  Organic: "bg-emerald-50 text-emerald-700", Natural: "bg-cyan-50 text-cyan-700",
  Herbal: "bg-green-50 text-green-700", Festive: "bg-amber-50 text-amber-700",
  Premium: "bg-orange-50 text-orange-700", Fresh: "bg-teal-50 text-teal-700",
  Enroll: "bg-sky-50 text-sky-700", Craft: "bg-yellow-50 text-yellow-800",
  Immunity: "bg-lime-50 text-lime-700", "Eco-Friendly": "bg-green-50 text-green-700",
  Homemade: "bg-purple-50 text-purple-700",
};

const TEXT = {
  en: {
    topOffer: "A little something special — discover products made by women entrepreneurs",
    search: "Search products, categories and more",
    heroKicker: "KHUSHHAAL MUASHARA MARKETPLACE",
    heroTitle: "Beautifully made.\nMeaningfully chosen.",
    heroText: "Discover handmade treasures, homemade favourites and creative work from women entrepreneurs across Maharashtra.",
    shopNow: "Shop now", explore: "Explore collections",
    shopCategory: "Shop by category", categorySub: "Find something special in every collection",
    offers: "Offers & highlights", offerOne: "Special finds, made with love", offerOneSub: "Discover unique handmade products",
    offerTwo: "Support local women entrepreneurs", offerTwoSub: "Every purchase makes a difference",
    offerThree: "Learn a skill. Build a future.", offerThreeSub: "Explore our training programmes",
    shopPrice: "Shop by price", under500: "Under ₹500", range500: "₹500 – ₹1,000", range1000: "₹1,000 – ₹2,000", above2000: "Above ₹2,000",
    best: "Bestsellers", bestSub: "Loved by our community",
    new: "New arrivals", newSub: "Fresh finds from our latest collections",
    viewAll: "View all", add: "Add to cart", added: "Added", wishlist: "Add to wishlist",
    all: "All products", products: "products", noResults: "No products found. Try another search.",
    story: "Made by her. Chosen by you.", storyText: "Behind every product is a woman with a skill, a story and a dream. Your purchase helps her take the next step.",
    meet: "Discover the community", joinTitle: "Are you a woman entrepreneur?",
    joinText: "Showcase your creations and reach customers who value handmade, homegrown and thoughtfully crafted products.",
    join: "Become a seller", trust: "Khushhaal Muashara Social Welfare & Charitable Trust · Maharashtra",
    promise1: "Thoughtfully made", promise2: "Women-led businesses", promise3: "Made with care",
    searchResults: "Search results", clear: "Clear filters",
  },
  mr: {
    topOffer: "महिला उद्योजकांनी तयार केलेली खास उत्पादने शोधा",
    search: "उत्पादने आणि श्रेणी शोधा",
    heroKicker: "खुशहाल मुआशरा मार्केटप्लेस",
    heroTitle: "सुंदर निर्मिती.\nमनापासून निवड.",
    heroText: "महाराष्ट्रातील महिला उद्योजकांनी तयार केलेली हस्तनिर्मित उत्पादने, घरगुती पदार्थ आणि कलात्मक वस्तू शोधा.",
    shopNow: "आता खरेदी करा", explore: "सर्व संग्रह पाहा",
    shopCategory: "श्रेणीनुसार खरेदी", categorySub: "प्रत्येक संग्रहात काहीतरी खास",
    offers: "ऑफर्स आणि खास वैशिष्ट्ये", offerOne: "प्रेमाने तयार केलेली खास उत्पादने", offerOneSub: "अनोखी हस्तनिर्मित उत्पादने पाहा",
    offerTwo: "स्थानिक महिला उद्योजकांना साथ द्या", offerTwoSub: "तुमची प्रत्येक खरेदी महत्त्वाची",
    offerThree: "कौशल्य शिका. भविष्य घडवा.", offerThreeSub: "प्रशिक्षण कार्यक्रम पाहा",
    shopPrice: "किमतीनुसार खरेदी", under500: "₹५०० पेक्षा कमी", range500: "₹५०० – ₹१,०००", range1000: "₹१,००० – ₹२,०००", above2000: "₹२,००० पेक्षा जास्त",
    best: "लोकप्रिय उत्पादने", bestSub: "आपल्या ग्राहकांची पसंती",
    new: "नवीन उत्पादने", newSub: "नवीन संग्रहातील खास वस्तू",
    viewAll: "सर्व पाहा", add: "कार्टमध्ये जोडा", added: "जोडले", wishlist: "विशलिस्टमध्ये जोडा",
    all: "सर्व उत्पादने", products: "उत्पादने", noResults: "उत्पादने सापडली नाहीत. पुन्हा शोधा.",
    story: "तिची निर्मिती. तुमची पसंती.", storyText: "प्रत्येक उत्पादनामागे एका महिलेचे कौशल्य, कथा आणि स्वप्न आहे. तुमची खरेदी तिच्या प्रगतीला हातभार लावते.",
    meet: "समुदाय जाणून घ्या", joinTitle: "तुम्ही महिला उद्योजक आहात का?",
    joinText: "तुमची उत्पादने सादर करा आणि हस्तनिर्मित व मनापासून तयार केलेल्या वस्तूंची कदर करणाऱ्या ग्राहकांपर्यंत पोहोचा.",
    join: "विक्रेता म्हणून सामील व्हा", trust: "खुशहाल मुआशरा सोशल वेलफेअर अँड चॅरिटेबल ट्रस्ट · महाराष्ट्र",
    promise1: "काळजीपूर्वक निर्मिती", promise2: "महिला उद्योजकांचा व्यवसाय", promise3: "मनापासून तयार केलेले",
    searchResults: "शोध परिणाम", clear: "फिल्टर काढा",
  },
};

const money = (value) => Number(String(value || "").replace(/[^\d.]/g, "")) || 0;
const allProducts = Object.entries(PRODUCTS).flatMap(([subcategory, items]) =>
  items.map((item) => ({ ...item, subcategory }))
);

function SectionHeading({ eyebrow, title, subtitle, action }) {
  return (
    <div className="mb-6 flex flex-wrap items-end justify-between gap-3">
      <div>
        {eyebrow && <p className="mb-1 text-[10px] font-bold uppercase tracking-[.22em] text-rose-600">{eyebrow}</p>}
        <h2 className="text-2xl font-semibold tracking-tight text-stone-900 sm:text-3xl">{title}</h2>
        {subtitle && <p className="mt-1.5 text-sm text-stone-500">{subtitle}</p>}
      </div>
      {action}
    </div>
  );
}

function ProductCard({ product, lang, onAdd, isWishlisted, onWishlist }) {
  const [imageFailed, setImageFailed] = useState(false);
  const name = lang === "mr" ? product.name_mr : product.name_en;
  return (
    <article className="group min-w-0 overflow-hidden rounded-xl border border-stone-200/80 bg-white transition duration-300 hover:-translate-y-1 hover:shadow-xl hover:shadow-stone-900/10">
      <div className="relative aspect-[4/4.5] overflow-hidden bg-stone-100">
        {!imageFailed ? (
          <img src={product.img} alt={name} loading="lazy"
            onError={() => setImageFailed(true)}
            className="h-full w-full object-cover transition duration-700 group-hover:scale-105" />
        ) : (
          <div className="flex h-full items-center justify-center bg-gradient-to-br from-rose-50 to-amber-50 text-5xl">✿</div>
        )}
        {product.badge && <span className={`absolute left-3 top-3 rounded-full px-2.5 py-1 text-[10px] font-semibold ${BADGE_COLOR[product.badge] || "bg-white text-stone-700"}`}>{product.badge}</span>}
        <button type="button" onClick={() => onWishlist(product.id)}
          aria-label={isWishlisted ? "Remove from wishlist" : "Add to wishlist"}
          className={`absolute right-3 top-3 grid h-9 w-9 place-items-center rounded-full bg-white/95 text-lg shadow-sm transition hover:scale-105 ${isWishlisted ? "text-rose-600" : "text-stone-500"}`}>
          {isWishlisted ? "♥" : "♡"}
        </button>
        <button type="button" onClick={() => onAdd(product.id)}
          className="absolute inset-x-3 bottom-3 translate-y-3 rounded-lg bg-stone-900 py-2.5 text-xs font-semibold text-white opacity-0 shadow-lg transition duration-300 hover:bg-rose-700 group-hover:translate-y-0 group-hover:opacity-100 focus:translate-y-0 focus:opacity-100">
          {lang === "mr" ? "कार्टमध्ये जोडा" : "ADD TO CART"}
        </button>
      </div>
      <div className="p-3.5 sm:p-4">
        <p className="line-clamp-1 text-sm font-medium text-stone-800">{name}</p>
        <div className="mt-2 flex items-center gap-2">
          <span className="text-sm font-bold text-stone-950">{product.price}</span>
          <span className="text-xs text-stone-400 line-through">{product.mrp}</span>
        </div>
        <button type="button" onClick={() => onAdd(product.id)}
          className="mt-3 w-full rounded-md border border-stone-300 py-2 text-[11px] font-semibold uppercase tracking-wider text-stone-700 transition hover:border-stone-900 hover:bg-stone-900 hover:text-white sm:hidden">
          {lang === "mr" ? "कार्टमध्ये जोडा" : "Add to cart"}
        </button>
      </div>
    </article>
  );
}

function ProductGrid({ products, lang, onAdd, wishlist, onWishlist }) {
  if (!products.length) return <div className="rounded-xl bg-stone-50 px-5 py-14 text-center text-sm text-stone-500">{TEXT[lang].noResults}</div>;
  return (
    <div className="grid grid-cols-2 gap-3 sm:grid-cols-3 sm:gap-5 lg:grid-cols-4 xl:grid-cols-5">
      {products.map((product) => <ProductCard key={product.id} product={product} lang={lang} onAdd={onAdd} isWishlisted={wishlist.includes(product.id)} onWishlist={onWishlist} />)}
    </div>
  );
}

export default function WomenEntrepreneur() {
  const { lang, setLang } = useLang();
  const t = TEXT[lang] || TEXT.en;
  const [query, setQuery] = useState("");
  const [activeCategory, setActiveCategory] = useState("all");
  const [priceRange, setPriceRange] = useState("all");
  const [cartCount, setCartCount] = useState(0);
  const [wishlist, setWishlist] = useState([]);
  const [notice, setNotice] = useState("");
  const [showAllBest, setShowAllBest] = useState(false);

  const categoryProducts = (key) => {
    const category = MAIN_CATS.find((item) => item.key === key);
    const subKeys = category?.subs.map((sub) => sub.key) || [];
    return allProducts.filter((product) => subKeys.includes(product.subcategory));
  };

  const filteredProducts = useMemo(() => {
    let items = activeCategory === "all" ? allProducts : categoryProducts(activeCategory);
    if (query.trim()) {
      const q = query.toLowerCase();
      items = items.filter((p) => `${p.name_en} ${p.name_mr} ${p.subcategory}`.toLowerCase().includes(q));
    }
    if (priceRange !== "all") {
      items = items.filter((p) => {
        const price = money(p.price);
        if (priceRange === "under500") return price < 500;
        if (priceRange === "500to1000") return price >= 500 && price <= 1000;
        if (priceRange === "1000to2000") return price > 1000 && price <= 2000;
        return price > 2000;
      });
    }
    return items;
  }, [activeCategory, query, priceRange]);

  const bestsellers = allProducts.filter((p) => ["Bestseller", "Popular", "Trending", "Handmade"].includes(p.badge));
  const newArrivals = allProducts.filter((p) => ["New", "Fresh", "Premium"].includes(p.badge));
  const addToCart = (id) => {
    setCartCount((count) => count + 1);
    setNotice(lang === "mr" ? "उत्पादन कार्टमध्ये जोडले" : "Added to your cart");
    window.setTimeout(() => setNotice(""), 2200);
  };
  const toggleWishlist = (id) => setWishlist((items) => items.includes(id) ? items.filter((item) => item !== id) : [...items, id]);
  const scrollTo = (id) => document.getElementById(id)?.scrollIntoView({ behavior: "smooth", block: "start" });
  const chooseCategory = (key) => {
    setActiveCategory(key);
    setPriceRange("all");
    scrollTo("product-browser");
  };

  const offers = [
    { icon: "✦", title: t.offerOne, sub: t.offerOneSub, tone: "bg-rose-50", iconTone: "text-rose-600" },
    { icon: "♡", title: t.offerTwo, sub: t.offerTwoSub, tone: "bg-amber-50", iconTone: "text-amber-700" },
    { icon: "✧", title: t.offerThree, sub: t.offerThreeSub, tone: "bg-emerald-50", iconTone: "text-emerald-700" },
  ];
  const priceTiles = [
    { key: "under500", label: t.under500, hint: "Everyday favourites", icon: "₹" },
    { key: "500to1000", label: t.range500, hint: "Thoughtful gifts", icon: "✦" },
    { key: "1000to2000", label: t.range1000, hint: "Special selections", icon: "✧" },
    { key: "above2000", label: t.above2000, hint: "Premium craft", icon: "◇" },
  ];

  return (
    <div className="min-h-screen bg-[#fcfaf7] text-stone-900">
      <Navbar />
      <div className="border-b border-stone-200 bg-white">
        <div className="mx-auto flex max-w-7xl items-center justify-end gap-3 px-4 py-3 sm:px-6">
          <div className="flex shrink-0 items-center gap-3 text-xs text-stone-600">
            <button type="button" onClick={() => scrollTo("product-browser")} className="hidden sm:block hover:text-rose-700">♡ {wishlist.length}</button>
            <button type="button" onClick={() => scrollTo("product-browser")} className="text-base font-bold text-stone-900">Bag ({cartCount})</button>
          </div>
        </div>
      </div>

      {/* Editorial hero banner — light */}
      <section className="relative isolate overflow-hidden bg-[#f3ede6]">
        <div className="absolute inset-0 -z-20 bg-[url('https://images.unsplash.com/photo-1604881988758-f76ad2f7aad1?w=2000&q=85')] bg-cover bg-center opacity-10" />
        <div className="absolute inset-0 -z-10 bg-gradient-to-r from-[#efe4d6]/90 via-[#f3ede6]/70 to-[#dcc8b0]/40" />
        <div className="mx-auto grid min-h-[380px] max-w-7xl items-center px-5 py-14 sm:min-h-[440px] sm:px-8 lg:grid-cols-[1.05fr_.95fr]">
          <div className="max-w-2xl">
            <p className="mb-5 text-[10px] font-bold uppercase tracking-[.28em] text-[#8a6545]">{t.heroKicker}</p>
            <h1 className="whitespace-pre-line text-4xl font-semibold leading-[1.08] tracking-tight text-stone-900 sm:text-5xl lg:text-6xl">{t.heroTitle}</h1>
            <p className="mt-5 max-w-xl text-sm leading-7 text-stone-600 sm:text-base">{t.heroText}</p>
            <div className="mt-8 flex flex-wrap gap-3">
              <button onClick={() => scrollTo("product-browser")} className="rounded-sm bg-[#8a6545] px-7 py-3.5 text-[11px] font-bold uppercase tracking-[.16em] text-white transition hover:bg-[#745339]">{t.shopNow}</button>
              <button onClick={() => scrollTo("shop-categories")} className="rounded-sm border border-[#b99a78] px-7 py-3.5 text-[11px] font-bold uppercase tracking-[.16em] text-[#745339] transition hover:bg-[#f3eadf]">{t.explore}</button>
            </div>
          </div>
          <div className="hidden items-end justify-end lg:flex">
            <div className="max-w-xs border border-[#cbb79f] bg-white/70 p-6 backdrop-blur-sm">
              <p className="text-3xl">✳</p>
              <p className="mt-5 text-xl font-medium text-stone-800">{t.story}</p>
              <p className="mt-2 text-xs leading-6 text-stone-500">{t.storyText}</p>
            </div>
          </div>
        </div>
      </section>

      <main className="mx-auto max-w-7xl px-4 pb-16 sm:px-6">
        {/* Category tiles */}
        <section id="shop-categories" className="scroll-mt-8 py-14 sm:py-16">
          <nav className="mb-8 grid grid-cols-2 gap-2 rounded-lg bg-white p-3 shadow-sm sm:flex sm:flex-wrap sm:justify-center sm:gap-2">
            <button
              onClick={() => { setActiveCategory("all"); scrollTo("product-browser"); }}
              aria-pressed={activeCategory === "all"}
              className={`min-h-11 rounded-md px-3 py-2 text-center text-xs font-semibold leading-tight transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#8a6545] sm:px-4 sm:text-sm ${activeCategory === "all" ? "bg-[#8a6545] text-white" : "bg-white text-stone-800 hover:bg-[#f3eadf] hover:text-[#63452e]"}`}
            >
              {t.all}
            </button>
            {MAIN_CATS.map((cat) => (
              <button
                key={cat.key}
                onClick={() => chooseCategory(cat.key)}
                aria-pressed={activeCategory === cat.key}
                className={`min-h-11 rounded-md px-3 py-2 text-center text-xs font-semibold leading-tight transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#8a6545] sm:px-4 sm:text-sm ${activeCategory === cat.key ? "bg-[#8a6545] text-white" : "bg-white text-stone-800 hover:bg-[#f3eadf] hover:text-[#63452e]"}`}
              >
                {lang === "mr" ? cat.mr : cat.en}
              </button>
            ))}
          </nav>
          <SectionHeading eyebrow="Explore the marketplace" title={t.shopCategory} subtitle={t.categorySub} />
          <div className="grid grid-cols-2 gap-3 sm:grid-cols-3 sm:gap-5 lg:grid-cols-6">
            {MAIN_CATS.map((cat) => (
              <button key={cat.key} onClick={() => chooseCategory(cat.key)} className="group text-left">
                <div className="relative aspect-[4/4.6] overflow-hidden rounded-lg bg-stone-100 transition duration-300 group-hover:-translate-y-1 group-hover:shadow-lg">
                  <div className="absolute inset-0 flex items-center justify-center text-5xl transition duration-500 group-hover:scale-110">{cat.icon}</div>
                  <div className="absolute inset-0 bg-gradient-to-t from-stone-900/70 via-transparent to-transparent" />
                  <div className="absolute inset-x-3 bottom-3 text-white">
                    <p className="text-sm font-semibold leading-snug">{lang === "mr" ? cat.mr : cat.en}</p>
                    <p className="mt-1 text-[10px] text-white/75">{cat.subs.length} {t.products}</p>
                  </div>
                </div>
              </button>
            ))}
          </div>
        </section>

        {/* Offers / benefits tiles */}
        <section className="border-y border-stone-200 py-7">
          <SectionHeading eyebrow="A marketplace with a purpose" title={t.offers} />
          <div className="grid gap-3 md:grid-cols-3">
            {offers.map((offer) => (
              <div key={offer.title} className={`flex items-center gap-4 rounded-lg ${offer.tone} px-5 py-5`}>
                <span className={`grid h-12 w-12 shrink-0 place-items-center rounded-full bg-white text-2xl ${offer.iconTone}`}>{offer.icon}</span>
                <div><h3 className="text-sm font-semibold text-stone-800">{offer.title}</h3><p className="mt-1 text-xs text-stone-500">{offer.sub}</p></div>
              </div>
            ))}
          </div>
        </section>

        {/* Shop by price */}
        <section className="py-14">
          <SectionHeading eyebrow="Find your perfect pick" title={t.shopPrice} />
          <div className="grid grid-cols-2 gap-3 lg:grid-cols-4">
            {priceTiles.map((tile, index) => (
              <button key={tile.key} onClick={() => { setPriceRange(tile.key); setActiveCategory("all"); scrollTo("product-browser"); }}
                className={`group flex min-h-32 items-center justify-between rounded-lg border p-5 text-left transition hover:-translate-y-1 hover:shadow-md ${priceRange === tile.key ? "border-stone-900 bg-stone-900 text-white" : "border-stone-200 bg-white text-stone-800"}`}>
                <div><p className="text-lg font-semibold">{tile.label}</p><p className={`mt-1 text-xs ${priceRange === tile.key ? "text-white/60" : "text-stone-400"}`}>{tile.hint}</p></div>
                <span className={`text-3xl ${priceRange === tile.key ? "text-amber-200" : "text-rose-300"}`}>{tile.icon}</span>
              </button>
            ))}
          </div>
        </section>

        {/* Product rails */}
        <section className="py-5">
          <SectionHeading eyebrow="Customer favourites" title={t.best} subtitle={t.bestSub}
            action={<button onClick={() => setShowAllBest((v) => !v)} className="text-xs font-semibold uppercase tracking-wider text-rose-700 underline underline-offset-4">{showAllBest ? (lang === "mr" ? "कमी पाहा" : "Show less") : t.viewAll}</button>} />
          <ProductGrid products={showAllBest ? bestsellers : bestsellers.slice(0, 5)} lang={lang} onAdd={addToCart} wishlist={wishlist} onWishlist={toggleWishlist} />
        </section>

        <section className="py-14">
          <SectionHeading eyebrow="Just arrived" title={t.new} subtitle={t.newSub} />
          <ProductGrid products={newArrivals.slice(0, 5)} lang={lang} onAdd={addToCart} wishlist={wishlist} onWishlist={toggleWishlist} />
        </section>

        {/* Story strip */}
        <section className="my-8 grid overflow-hidden rounded-xl bg-[#eee7df] md:grid-cols-2">
          <div className="flex min-h-64 flex-col justify-center p-7 sm:p-12">
            <p className="text-[10px] font-bold uppercase tracking-[.2em] text-rose-700">Our community</p>
            <h2 className="mt-3 text-3xl font-semibold leading-tight text-stone-900">{t.story}</h2>
            <p className="mt-4 max-w-lg text-sm leading-7 text-stone-600">{t.storyText}</p>
            <button onClick={() => scrollTo("join-community")} className="mt-6 w-fit border-b border-stone-900 pb-1 text-xs font-bold uppercase tracking-widest">{t.meet} →</button>
          </div>
          <div className="relative min-h-64 bg-[url('https://images.unsplash.com/photo-1590736969955-71cc94901144?w=1200&q=80')] bg-cover bg-center">
            <div className="absolute inset-0 bg-stone-900/10" />
          </div>
        </section>

        {/* Full product browser */}
        <section id="product-browser" className="scroll-mt-8 py-12">
          <SectionHeading eyebrow="Browse the collection" title={query ? t.searchResults : (activeCategory === "all" ? t.all : (MAIN_CATS.find((c) => c.key === activeCategory)?.[lang] || t.all))}
            subtitle={`${filteredProducts.length} ${t.products}`}
            action={(query || activeCategory !== "all" || priceRange !== "all") && <button onClick={() => { setQuery(""); setActiveCategory("all"); setPriceRange("all"); }} className="text-xs font-semibold text-rose-700 underline underline-offset-4">{t.clear}</button>} />
          <div className="mb-6 flex gap-2 overflow-x-auto pb-2">
            <button onClick={() => setActiveCategory("all")} className={`whitespace-nowrap rounded-full px-4 py-2 text-xs font-semibold ${activeCategory === "all" ? "bg-stone-900 text-white" : "border border-stone-200 bg-white text-stone-600"}`}>{t.all}</button>
            {MAIN_CATS.map((cat) => <button key={cat.key} onClick={() => setActiveCategory(cat.key)} className={`whitespace-nowrap rounded-full px-4 py-2 text-xs font-semibold ${activeCategory === cat.key ? "bg-stone-900 text-white" : "border border-stone-200 bg-white text-stone-600"}`}>{lang === "mr" ? cat.mr : cat.en}</button>)}
          </div>
          <ProductGrid products={filteredProducts} lang={lang} onAdd={addToCart} wishlist={wishlist} onWishlist={toggleWishlist} />
        </section>
      </main>

      {/* Seller call to action */}
      <section id="join-community" className="bg-[#2c2420] px-5 py-16 text-center text-white">
        <div className="mx-auto max-w-3xl">
          <p className="text-[10px] font-bold uppercase tracking-[.25em] text-amber-200">{t.trust}</p>
          <h2 className="mt-4 text-3xl font-semibold sm:text-4xl">{t.joinTitle}</h2>
          <p className="mx-auto mt-4 max-w-xl text-sm leading-7 text-white/70">{t.joinText}</p>
          <button className="mt-8 rounded-sm bg-white px-8 py-3.5 text-xs font-bold uppercase tracking-[.16em] text-stone-900 transition hover:bg-amber-100">{t.join}</button>
        </div>
      </section>

      {/* Trust strip */}
      <div className="grid grid-cols-1 divide-y divide-stone-200 border-b border-stone-200 bg-white px-4 py-5 text-center text-[10px] font-semibold uppercase tracking-[.13em] text-stone-600 sm:grid-cols-3 sm:divide-x sm:divide-y-0">
        <div className="py-2">✧ {t.promise1}</div><div className="py-2">♡ {t.promise2}</div><div className="py-2">◇ {t.promise3}</div>
      </div>
      {notice && <div role="status" className="fixed bottom-5 left-1/2 z-[60] -translate-x-1/2 rounded-full bg-stone-900 px-5 py-3 text-xs font-semibold text-white shadow-xl">{notice}</div>}
      <Footer />

    </div>
  );
}
