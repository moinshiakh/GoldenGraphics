import { useState, useRef } from "react";
import { MapPin, Phone, Search, Calendar, X, ImagePlus, ShoppingBag } from "lucide-react";
import Navbar from "./navbar";
import Footer from "./footer";
import { useLang } from "./useLang";

// ── Category icon SVGs ────────────────────────────────────────────────────────
const IconCar = ({ color }) => (
  <svg viewBox="0 0 24 24" width="36" height="36" fill="none" stroke={color} strokeWidth="1.8">
    <path d="M5 17H3v-5l2-5h14l2 5v5h-2M5 17a2 2 0 1 0 4 0 2 2 0 0 0-4 0zm10 0a2 2 0 1 0 4 0 2 2 0 0 0-4 0z"/>
    <path d="M5 12h14"/>
  </svg>
);
const IconTractor = ({ color }) => (
  <svg viewBox="0 0 24 24" width="36" height="36" fill="none" stroke={color} strokeWidth="1.8">
    <circle cx="7" cy="17" r="3"/><circle cx="17" cy="18" r="2"/>
    <path d="M10 17V7h7l2 5H10M4 17V9h3"/>
  </svg>
);
const IconAnimal = ({ color }) => (
  <svg viewBox="0 0 24 24" width="36" height="36" fill={color} opacity="0.85">
    <path d="M12 3C9 3 7 5 7 8c0 1.5.5 2.8 1.3 3.8L7 17h10l-1.3-5.2C16.5 10.8 17 9.5 17 8c0-3-2-5-5-5zm-2 9l1-4h2l1 4H10z"/>
  </svg>
);
const IconLaptop = ({ color }) => (
  <svg viewBox="0 0 24 24" width="36" height="36" fill="none" stroke={color} strokeWidth="1.8">
    <rect x="2" y="4" width="20" height="13" rx="2"/>
    <path d="M0 20h24"/>
  </svg>
);
const IconHome = ({ color }) => (
  <svg viewBox="0 0 24 24" width="36" height="36" fill="none" stroke={color} strokeWidth="1.8">
    <path d="M3 12L12 3l9 9M5 10v9a1 1 0 0 0 1 1h4v-5h4v5h4a1 1 0 0 0 1-1v-9"/>
  </svg>
);
const IconSofa = ({ color }) => (
  <svg viewBox="0 0 24 24" width="36" height="36" fill="none" stroke={color} strokeWidth="1.8">
    <path d="M2 9a2 2 0 0 1 2-2h16a2 2 0 0 1 2 2v4H2V9zM2 13h20v3H2zM5 16v2M19 16v2"/>
  </svg>
);
const IconElectric = ({ color }) => (
  <svg viewBox="0 0 24 24" width="36" height="36" fill="none" stroke={color} strokeWidth="1.8">
    <rect x="2" y="3" width="20" height="14" rx="2"/>
    <path d="M8 21h8M12 17v4"/>
  </svg>
);
const IconBike = ({ color }) => (
  <svg viewBox="0 0 24 24" width="36" height="36" fill="none" stroke={color} strokeWidth="1.8">
    <circle cx="5" cy="17" r="3"/><circle cx="19" cy="17" r="3"/>
    <path d="M5 17l4-7h6l2 4M9 10l2 7"/>
  </svg>
);
const IconStar = ({ color }) => (
  <svg viewBox="0 0 24 24" width="36" height="36" fill={color} opacity="0.85">
    <path d="M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01L12 2z"/>
  </svg>
);

// ── Data ──────────────────────────────────────────────────────────────────────
const CATEGORIES = [
  { key: "ALL",         en: "All",          mr: "सर्व"         },
  { key: "AGRICULTURE", en: "Agriculture",  mr: "शेती"         },
  { key: "VEHICLES",    en: "Vehicles",     mr: "वाहने"        },
  { key: "LIVESTOCK",   en: "Livestock",    mr: "पशुधन"        },
  { key: "ELECTRONICS", en: "Electronics", mr: "इलेक्ट्रॉनिक्स"},
  { key: "PROPERTY",    en: "Property",    mr: "मालमत्ता"      },
  { key: "FURNITURE",   en: "Furniture",   mr: "फर्निचर"       },
];

// icon + bg color per category
const CAT_STYLE = {
  VEHICLES:    { bg: "#eeedf8", color: "#4a4a9c", Icon: IconCar    },
  AGRICULTURE: { bg: "#edf7ee", color: "#2e7d32", Icon: IconTractor},
  LIVESTOCK:   { bg: "#fff8ed", color: "#e65100", Icon: IconAnimal },
  ELECTRONICS: { bg: "#fce4ec", color: "#c2185b", Icon: IconLaptop },
  PROPERTY:    { bg: "#e8f5e9", color: "#388e3c", Icon: IconHome   },
  FURNITURE:   { bg: "#fff3e0", color: "#f57c00", Icon: IconSofa   },
  BIKE:        { bg: "#e3f2fd", color: "#1565c0", Icon: IconBike   },
  DEFAULT:     { bg: "#f3e5f5", color: "#7b1fa2", Icon: IconStar   },
};

// ── 3 images per listing (relevant to title/category) ───────────────────────
const LISTING_IMAGES = {
  1:  ["https://images.unsplash.com/photo-1605559424843-9e4c228bf1c2?w=400&q=80","https://images.unsplash.com/photo-1558618666-fcd25c85cd64?w=400&q=80","https://images.unsplash.com/photo-1533473359331-0135ef1b58bf?w=400&q=80"],
  2:  ["https://images.unsplash.com/photo-1574943320219-553eb213f72d?w=400&q=80","https://images.unsplash.com/photo-1500382017468-9049fed747ef?w=400&q=80","https://images.unsplash.com/photo-1416879595882-3373a0480b5b?w=400&q=80"],
  3:  ["https://images.unsplash.com/photo-1570042225831-d98fa7577f1e?w=400&q=80","https://images.unsplash.com/photo-1548550023-2bdb3c5beed7?w=400&q=80","https://images.unsplash.com/photo-1596733430284-f7437764b1a9?w=400&q=80"],
  4:  ["https://images.unsplash.com/photo-1496181133206-80ce9b88a853?w=400&q=80","https://images.unsplash.com/photo-1593642632559-0c6d3fc62b89?w=400&q=80","https://images.unsplash.com/photo-1525547719571-a2d4ac8945e2?w=400&q=80"],
  5:  ["https://images.unsplash.com/photo-1560448204-e02f11c3d0e2?w=400&q=80","https://images.unsplash.com/photo-1502672260266-1c1ef2d93688?w=400&q=80","https://images.unsplash.com/photo-1484154218962-a197022b5858?w=400&q=80"],
  6:  ["https://images.unsplash.com/photo-1555041469-a586c61ea9bc?w=400&q=80","https://images.unsplash.com/photo-1493663284031-b7e3aefcae8e?w=400&q=80","https://images.unsplash.com/photo-1567538096630-e0c55bd6374c?w=400&q=80"],
  7:  ["https://images.unsplash.com/photo-1541899481282-d53bffe3c35d?w=400&q=80","https://images.unsplash.com/photo-1494976388531-d1058494cdd8?w=400&q=80","https://images.unsplash.com/photo-1502877338535-766e1452684a?w=400&q=80"],
  8:  ["https://images.unsplash.com/photo-1464226184884-fa280b87c399?w=400&q=80","https://images.unsplash.com/photo-1586771107445-d3ca888129ff?w=400&q=80","https://images.unsplash.com/photo-1574943320219-553eb213f72d?w=400&q=80"],
  9:  ["https://images.unsplash.com/photo-1570042225831-d98fa7577f1e?w=400&q=80","https://images.unsplash.com/photo-1548550023-2bdb3c5beed7?w=400&q=80","https://images.unsplash.com/photo-1596733430284-f7437764b1a9?w=400&q=80"],
  10: ["https://images.unsplash.com/photo-1571175443880-49e1d25b2bc5?w=400&q=80","https://images.unsplash.com/photo-1584568694244-14fbdf83bd30?w=400&q=80","https://images.unsplash.com/photo-1556909114-f6e7ad7d3136?w=400&q=80"],
  11: ["https://images.unsplash.com/photo-1609521263047-f8f205293f24?w=400&q=80","https://images.unsplash.com/photo-1552519507-da3b142c6e3d?w=400&q=80","https://images.unsplash.com/photo-1542362567-b07e54358753?w=400&q=80"],
  12: ["https://images.unsplash.com/photo-1596040033229-a9821ebd058d?w=400&q=80","https://images.unsplash.com/photo-1574943320219-553eb213f72d?w=400&q=80","https://images.unsplash.com/photo-1500382017468-9049fed747ef?w=400&q=80"],
  13: ["https://images.unsplash.com/photo-1570042225831-d98fa7577f1e?w=400&q=80","https://images.unsplash.com/photo-1548550023-2bdb3c5beed7?w=400&q=80","https://images.unsplash.com/photo-1596733430284-f7437764b1a9?w=400&q=80"],
  14: ["https://images.unsplash.com/photo-1593359677879-a4bb92f829d1?w=400&q=80","https://images.unsplash.com/photo-1461151304267-38535e780c79?w=400&q=80","https://images.unsplash.com/photo-1571415060716-baff5f717c37?w=400&q=80"],
  15: ["https://images.unsplash.com/photo-1500382017468-9049fed747ef?w=400&q=80","https://images.unsplash.com/photo-1464822759023-fed622ff2c3b?w=400&q=80","https://images.unsplash.com/photo-1506905925346-21bda4d32df4?w=400&q=80"],
  16: ["https://images.unsplash.com/photo-1555041469-a586c61ea9bc?w=400&q=80","https://images.unsplash.com/photo-1493663284031-b7e3aefcae8e?w=400&q=80","https://images.unsplash.com/photo-1567538096630-e0c55bd6374c?w=400&q=80"],
  17: ["https://images.unsplash.com/photo-1558618666-fcd25c85cd64?w=400&q=80","https://images.unsplash.com/photo-1449426468159-d96dbf08f19f?w=400&q=80","https://images.unsplash.com/photo-1568772585407-9361f9bf3a87?w=400&q=80"],
  18: ["https://images.unsplash.com/photo-1500382017468-9049fed747ef?w=400&q=80","https://images.unsplash.com/photo-1574943320219-553eb213f72d?w=400&q=80","https://images.unsplash.com/photo-1416879595882-3373a0480b5b?w=400&q=80"],
  19: ["https://images.unsplash.com/photo-1626806787461-102c1bfaaea1?w=400&q=80","https://images.unsplash.com/photo-1585771724684-38269d6639fd?w=400&q=80","https://images.unsplash.com/photo-1558618047-3c8c76ca7d13?w=400&q=80"],
  20: ["https://images.unsplash.com/photo-1560448204-e02f11c3d0e2?w=400&q=80","https://images.unsplash.com/photo-1502672260266-1c1ef2d93688?w=400&q=80","https://images.unsplash.com/photo-1484154218962-a197022b5858?w=400&q=80"],
};

const BUYING_LISTINGS = [
  { id:1,  cat:"VEHICLES",    title:"Urgent Requirement: Second Hand Tractor",   desc:"Looking to buy a used 40-50 HP tractor (Mahindra, John Deere, or Massey Ferguson). Budget up to 2.5 Lakhs.", budget:"₹2,50,000", phone:"+91 9012345678", address:"Jalna, MH",     posted:"Today"      },
  { id:2,  cat:"AGRICULTURE", title:"Wanted: Wheat Seeds (Lokwan Breed)",        desc:"Need certified Lokwan wheat seeds in bulk (approx. 500 kg) for upcoming sowing season.",                          budget:"₹3,000",    phone:"+91 9123456789", address:"Wardha, MH",   posted:"Yesterday"  },
  { id:3,  cat:"LIVESTOCK",   title:"Looking for Buffalo (Murrah Breed)",        desc:"Want to buy a high milk yield Murrah buffalo. Milk capacity should be 14+ liters daily.",                         budget:"₹80,000",   phone:"+91 9234567890", address:"Beed, MH",     posted:"2 days ago" },
  { id:4,  cat:"ELECTRONICS", title:"Need Second-hand Laptop for Online Cl...",  desc:"Looking for a basic, working laptop (Dell, HP, or Lenovo) with working webcam for student study purposes.",     budget:"₹12,000",   phone:"+91 9345678901", address:"Gadchiroli, MH",posted:"3 days ago" },
  { id:5,  cat:"PROPERTY",    title:"Need 2BHK Flat on Rent",                    desc:"Looking for a 2BHK flat near Karad city. Semi-furnished preferred. Budget ₹8,000-10,000/month.",                  budget:"₹10,000/mo",phone:"+91 9456789012", address:"Karad, MH",    posted:"Today"      },
  { id:6,  cat:"FURNITURE",   title:"Wanted: Wooden Dining Table Set",           desc:"Need a 6-seater wooden dining table set in good condition. Teak or sheesham wood preferred.",                    budget:"₹15,000",   phone:"+91 9567890123", address:"Pune, MH",     posted:"Yesterday"  },
  { id:7,  cat:"VEHICLES",    title:"Need Hatchback Car (Petrol)",               desc:"Looking for a petrol hatchback, 2018 or newer, first owner preferred. Maruti or Hyundai preferred.",             budget:"₹5,00,000", phone:"+91 9678901234", address:"Satara, MH",   posted:"4 days ago" },
  { id:8,  cat:"AGRICULTURE", title:"Wanted: Drip Irrigation Equipment",         desc:"Need complete drip irrigation setup for 2-acre farm. Pipes, emitters, and filter included.",                     budget:"₹25,000",   phone:"+91 9789012345", address:"Solapur, MH",  posted:"Today"      },
  { id:9,  cat:"LIVESTOCK",   title:"Looking for Goats (Osmanabadi Breed)",      desc:"Need 5-6 Osmanabadi goats for farming. Should be healthy and vaccinated.",                                       budget:"₹60,000",   phone:"+91 9890123456", address:"Osmanabad, MH",posted:"2 days ago" },
  { id:10, cat:"ELECTRONICS", title:"Need Refrigerator (Double Door)",           desc:"Looking for a working double-door refrigerator, 300L+. Samsung or LG preferred.",                                 budget:"₹18,000",   phone:"+91 9901234567", address:"Nashik, MH",   posted:"Yesterday"  },
];

const SELLING_LISTINGS = [
  { id:11, cat:"VEHICLES",    title:"Tata Tiago XT 2021 – First Owner",          desc:"Petrol, 28,000 km driven. All documents clear. Single owner, well maintained. Selling due to upgrade.",          budget:"₹4,85,000", phone:"+91 9012345678", address:"Karad, MH",    posted:"Today"      },
  { id:12, cat:"AGRICULTURE", title:"Organic Turmeric (Sangli) – 100 kg",        desc:"Fresh organic turmeric from Sangli farm. No chemicals used. Available in bulk. Direct from farmer.",             budget:"₹8,000",    phone:"+91 9123456789", address:"Sangli, MH",   posted:"Yesterday"  },
  { id:13, cat:"LIVESTOCK",   title:"Selling HF Cow – 18 Liters/Day",            desc:"Holstein Friesian cow, 4 years old, 18 liters milk daily. Healthy and vaccinated. Selling due to relocation.",   budget:"₹90,000",   phone:"+91 9234567890", address:"Kolhapur, MH", posted:"2 days ago" },
  { id:14, cat:"ELECTRONICS", title:'LG 43" Smart TV – 4K – 2 Years Old',        desc:"LG 43-inch 4K Smart TV in excellent condition. Remote and stand included. Selling due to upgrade.",             budget:"₹22,000",   phone:"+91 9345678901", address:"Mumbai, MH",   posted:"3 days ago" },
  { id:15, cat:"PROPERTY",    title:"500 sqft NA Plot – Ready to Build",          desc:"NA plot with clear title near Karad highway. Water and electricity connection available.",                        budget:"₹12,00,000",phone:"+91 9456789012", address:"Karad, MH",    posted:"Today"      },
  { id:16, cat:"FURNITURE",   title:"Sofa Set 5 Seater – Wood + Fabric",          desc:"5-seater sofa set in good condition. Wood frame with fabric cushions. Minor wear, fully functional.",           budget:"₹18,000",   phone:"+91 9567890123", address:"Pune, MH",     posted:"Yesterday"  },
  { id:17, cat:"VEHICLES",    title:"Honda Activa 6G – 2022 – 12,000 km",        desc:"Single owner Honda Activa 6G. Petrol, 12,000 km. All papers clear. Selling due to new purchase.",               budget:"₹68,000",   phone:"+91 9678901234", address:"Kolhapur, MH", posted:"4 days ago" },
  { id:18, cat:"AGRICULTURE", title:"2 Acre Farm Land – Water Source Available", desc:"2-acre agricultural land with borewell and road access. Suitable for all crops.",                                 budget:"₹28,00,000",phone:"+91 9789012345", address:"Karad, MH",    posted:"Today"      },
  { id:19, cat:"ELECTRONICS", title:"Washing Machine – Front Load – 7kg",        desc:"Samsung front-load washing machine, 7kg, 3 years old. Working perfectly. Selling due to relocation.",           budget:"₹14,000",   phone:"+91 9890123456", address:"Nashik, MH",   posted:"2 days ago" },
  { id:20, cat:"PROPERTY",    title:"2 BHK Flat – 750 sqft – 3rd Floor",         desc:"2BHK flat with lift and parking. 750 sqft, 3rd floor. Near school and market. Ready to move.",                  budget:"₹35,00,000",phone:"+91 9901234567", address:"Satara, MH",   posted:"Yesterday"  },
];

// ── 3 Pop/Zoom Images strip ───────────────────────────────────────────────────
function ImageStrip({ images }) {
  const [hov, setHov] = useState(null);
  if (!images || images.length === 0) return null;
  return (
    <div style={{ display: "flex", gap: 6, marginTop: 12, overflow: "visible" }}>
      {images.slice(0, 3).map((src, i) => (
        <div
          key={i}
          onMouseEnter={() => setHov(i)}
          onMouseLeave={() => setHov(null)}
          style={{
            flex: 1, height: 70,
            borderRadius: 8,
            cursor: "pointer", position: "relative",
            boxShadow: hov === i ? "0 8px 22px rgba(0,0,0,0.28)" : "0 2px 6px rgba(0,0,0,0.10)",
            transform: hov === i ? "scale(1.12) translateY(-5px)" : "scale(1) translateY(0)",
            transition: "transform 0.3s cubic-bezier(0.34,1.56,0.64,1), box-shadow 0.25s ease",
            zIndex: hov === i ? 10 : 1,
            overflow: "hidden",
          }}
        >
          <img src={src} alt={`img${i+1}`} style={{ width:"100%", height:"100%", objectFit:"cover", display:"block" }} />
          {hov === i && (
            <div style={{
              position:"absolute", inset:0, background:"rgba(233,30,140,0.22)",
              display:"flex", alignItems:"center", justifyContent:"center",
            }}>
              <span style={{ background:"rgba(0,0,0,0.6)", color:"#fff", fontSize:"0.6rem", fontWeight:700, padding:"2px 8px", borderRadius:8 }}>View</span>
            </div>
          )}
        </div>
      ))}
    </div>
  );
}

// ── Single Listing Card ───────────────────────────────────────────────────────
function ListingCard({ item, index }) {
  const [hov, setHov] = useState(false);
  const style = CAT_STYLE[item.cat] || CAT_STYLE.DEFAULT;
  const { Icon, bg, color } = style;
  const images = LISTING_IMAGES[item.id] || [];

  return (
    <div
      onMouseEnter={() => setHov(true)}
      onMouseLeave={() => setHov(false)}
      style={{
        background: "#fff",
        border: `1.5px solid ${hov ? color : "#e8e8e8"}`,
        borderRadius: 12,
        padding: "18px 20px",
        display: "flex", gap: 16, alignItems: "flex-start",
        boxShadow: hov
          ? `0 8px 28px rgba(0,0,0,0.10), 0 0 0 2px ${color}22`
          : "0 2px 8px rgba(0,0,0,0.06)",
        transform: hov ? "translateY(-2px)" : "translateY(0)",
        transition: "all 0.22s ease",
        cursor: "pointer",
        animation: `fadeUp 0.4s ease ${index * 0.05}s both`,
      }}
    >
      {/* Icon box */}
      <div style={{
        width: 80, height: 80, borderRadius: 12, flexShrink: 0,
        background: bg,
        display: "flex", alignItems: "center", justifyContent: "center",
      }}>
        <Icon color={color} />
      </div>

      {/* Content */}
      <div style={{ flex: 1, minWidth: 0 }}>
        {/* Title + category badge */}
        <div style={{ display: "flex", alignItems: "flex-start", justifyContent: "space-between", gap: 8, marginBottom: 6 }}>
          <div style={{ fontWeight: 800, fontSize: "1rem", color: "#1a1a3e", lineHeight: 1.3, flex: 1 }}>
            {item.title}
          </div>
          <span style={{
            flexShrink: 0, background: "#f5f5f5", color: "#555",
            fontSize: "0.65rem", fontWeight: 700, padding: "3px 9px", borderRadius: 6,
            letterSpacing: "0.5px", textTransform: "uppercase", border: "1px solid #e0e0e0",
          }}>
            {item.cat}
          </span>
        </div>

        {/* Description */}
        <p style={{
          margin: "0 0 10px", fontSize: "0.82rem", color: "#555", lineHeight: 1.55,
          display: "-webkit-box", WebkitLineClamp: 2, WebkitBoxOrient: "vertical", overflow: "hidden",
        }}>
          {item.desc}
        </p>

        {/* Budget */}
        <div style={{ marginBottom: 8 }}>
          <div style={{ fontSize: "0.65rem", fontWeight: 700, color: "#999", letterSpacing: "0.8px", textTransform: "uppercase", marginBottom: 2 }}>BUDGET</div>
          <div style={{ fontSize: "1.15rem", fontWeight: 900, color: "#e91e8c", lineHeight: 1 }}>{item.budget}</div>
        </div>

        {/* Phone + location + date */}
        <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", flexWrap: "wrap", gap: 6 }}>
          <div style={{ display: "flex", alignItems: "center", gap: 5 }}>
            <Phone size={13} color="#1a1a3e" strokeWidth={2} />
            <span style={{ fontSize: "0.8rem", fontWeight: 700, color: "#1a1a3e" }}>{item.phone}</span>
          </div>
          <div style={{ display: "flex", alignItems: "center", gap: 12 }}>
            <div style={{ display: "flex", alignItems: "center", gap: 4 }}>
              <MapPin size={12} color="#e91e8c" />
              <span style={{ fontSize: "0.75rem", color: "#888" }}>{item.address}</span>
            </div>
            <div style={{ display: "flex", alignItems: "center", gap: 4 }}>
              <Calendar size={12} color="#aaa" />
              <span style={{ fontSize: "0.75rem", color: "#aaa" }}>{item.posted}</span>
            </div>
          </div>
        </div>

        {/* 3 pop/zoom images */}
        <ImageStrip images={images} />
      </div>
    </div>
  );
}

// ── Sell Form Modal ───────────────────────────────────────────────────────────
function SellFormModal({ lang, onClose }) {
  const [form, setForm] = useState({ title: "", category: "Agriculture", price: "", desc: "", location: "", phone: "", photo: null });
  const [preview, setPreview] = useState(null);
  const fileRef = useRef();

  const set = (k, v) => setForm(f => ({ ...f, [k]: v }));

  const handlePhoto = (e) => {
    const file = e.target.files[0];
    if (!file) return;
    set("photo", file);
    setPreview(URL.createObjectURL(file));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    alert(lang === "mr" ? "लिस्टिंग यशस्वीरित्या पोस्ट केली!" : "Listing posted successfully!");
    onClose();
  };

  const inputStyle = {
    width: "100%", padding: "11px 14px",
    border: "1.5px solid #dde3f0", borderRadius: 8,
    fontSize: "0.9rem", color: "#333", outline: "none",
    fontFamily: "inherit", background: "#fff",
    transition: "border-color 0.18s",
  };
  const labelStyle = {
    fontSize: "0.7rem", fontWeight: 800, color: "#1a1a3e",
    letterSpacing: "0.8px", textTransform: "uppercase", marginBottom: 6, display: "block",
  };

  return (
    <div
      onClick={onClose}
      style={{
        position: "fixed", inset: 0, zIndex: 500,
        background: "rgba(0,0,0,0.45)",
        display: "flex", alignItems: "center", justifyContent: "center",
        padding: 16,
        animation: "fadeIn 0.2s ease",
      }}
    >
      <div
        onClick={e => e.stopPropagation()}
        style={{
          background: "#fff", borderRadius: 16,
          width: "100%", maxWidth: 560,
          maxHeight: "92vh", overflowY: "auto",
          boxShadow: "0 20px 60px rgba(0,0,0,0.22)",
          animation: "slideUp 0.25s ease",
        }}
      >
        {/* Header */}
        <div style={{ padding: "24px 28px 0", display: "flex", alignItems: "center", justifyContent: "space-between" }}>
          <h2 style={{ margin: 0, fontSize: "1.3rem", fontWeight: 900, color: "#1a1a3e", textAlign: "center", flex: 1 }}>
            {lang === "mr" ? "विक्रीसाठी आयटम पोस्ट करा" : "Post Your Item for Sale"}
          </h2>
          <button onClick={onClose} style={{ background: "none", border: "none", cursor: "pointer", padding: 4, marginLeft: 8 }}>
            <X size={20} color="#888" />
          </button>
        </div>

        <div style={{ height: 1, background: "#eee", margin: "18px 0 0" }} />

        <form onSubmit={handleSubmit} style={{ padding: "20px 28px 28px", display: "flex", flexDirection: "column", gap: 18 }}>

          {/* Item Title */}
          <div>
            <label style={labelStyle}>ITEM TITLE *</label>
            <input
              required value={form.title}
              onChange={e => set("title", e.target.value)}
              placeholder="e.g. Second Hand Rotavator / Tractor"
              style={inputStyle}
              onFocus={e => e.target.style.borderColor = "#1a1a3e"}
              onBlur={e => e.target.style.borderColor = "#dde3f0"}
            />
          </div>

          {/* Category + Price */}
          <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 14 }}>
            <div>
              <label style={labelStyle}>CATEGORY</label>
              <select
                value={form.category}
                onChange={e => set("category", e.target.value)}
                style={{ ...inputStyle, appearance: "none", backgroundImage: "url(\"data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='12' height='12' viewBox='0 0 24 24'%3E%3Cpath fill='%23555' d='M7 10l5 5 5-5z'/%3E%3C/svg%3E\")", backgroundRepeat: "no-repeat", backgroundPosition: "right 12px center", paddingRight: 32 }}
                onFocus={e => e.target.style.borderColor = "#1a1a3e"}
                onBlur={e => e.target.style.borderColor = "#dde3f0"}
              >
                {["Agriculture","Vehicles","Livestock","Electronics","Property","Furniture"].map(c => (
                  <option key={c}>{c}</option>
                ))}
              </select>
            </div>
            <div>
              <label style={labelStyle}>SELLING PRICE (₹) *</label>
              <input
                required value={form.price}
                onChange={e => set("price", e.target.value)}
                placeholder="Amount in Rupees"
                style={inputStyle}
                onFocus={e => e.target.style.borderColor = "#1a1a3e"}
                onBlur={e => e.target.style.borderColor = "#dde3f0"}
              />
            </div>
          </div>

          {/* Description */}
          <div>
            <label style={labelStyle}>DESCRIPTION / SPECIFICATIONS</label>
            <textarea
              value={form.desc}
              onChange={e => set("desc", e.target.value)}
              placeholder="Condition, year of purchase, usage hours, minor repairs needed, etc..."
              rows={4}
              style={{ ...inputStyle, resize: "vertical", lineHeight: 1.55 }}
              onFocus={e => e.target.style.borderColor = "#1a1a3e"}
              onBlur={e => e.target.style.borderColor = "#dde3f0"}
            />
          </div>

          {/* Location + Phone */}
          <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 14 }}>
            <div>
              <label style={labelStyle}>YOUR LOCATION *</label>
              <input
                required value={form.location}
                onChange={e => set("location", e.target.value)}
                placeholder="e.g. Pune, Nagpur, MH"
                style={inputStyle}
                onFocus={e => e.target.style.borderColor = "#1a1a3e"}
                onBlur={e => e.target.style.borderColor = "#dde3f0"}
              />
            </div>
            <div>
              <label style={labelStyle}>CONTACT NUMBER *</label>
              <input
                required value={form.phone}
                onChange={e => set("phone", e.target.value)}
                placeholder="+91 Phone number"
                style={inputStyle}
                onFocus={e => e.target.style.borderColor = "#1a1a3e"}
                onBlur={e => e.target.style.borderColor = "#dde3f0"}
              />
            </div>
          </div>

          {/* Photo upload */}
          <div>
            <label style={labelStyle}>UPLOAD ITEM PHOTO *</label>
            <div
              onClick={() => fileRef.current.click()}
              style={{
                border: "1.5px solid #dde3f0", borderRadius: 8,
                background: "#f8f9fc", cursor: "pointer",
                display: "flex", flexDirection: "column",
                alignItems: "center", justifyContent: "center",
                minHeight: 110, gap: 8,
                transition: "border-color 0.18s, background 0.18s",
                overflow: "hidden",
              }}
              onMouseEnter={e => { e.currentTarget.style.borderColor = "#1a1a3e"; e.currentTarget.style.background = "#f0f2f8"; }}
              onMouseLeave={e => { e.currentTarget.style.borderColor = "#dde3f0"; e.currentTarget.style.background = "#f8f9fc"; }}
            >
              {preview ? (
                <img src={preview} alt="preview" style={{ width: "100%", maxHeight: 160, objectFit: "cover", display: "block" }} />
              ) : (
                <>
                  <ImagePlus size={28} color="#aaa" strokeWidth={1.5} />
                  <span style={{ fontSize: "0.82rem", fontWeight: 700, color: "#888" }}>Click to upload 1:1 image</span>
                </>
              )}
            </div>
            <input ref={fileRef} type="file" accept="image/*" onChange={handlePhoto} style={{ display: "none" }} />
          </div>

          <div style={{ height: 1, background: "#eee" }} />

          {/* Submit */}
          <button
            type="submit"
            style={{
              width: "100%", padding: "14px",
              background: "none", border: "none",
              fontWeight: 900, fontSize: "0.9rem",
              color: "#1a1a3e", letterSpacing: "1.5px",
              textTransform: "uppercase", cursor: "pointer",
              transition: "color 0.18s",
            }}
            onMouseEnter={e => e.currentTarget.style.color = "#e91e8c"}
            onMouseLeave={e => e.currentTarget.style.color = "#1a1a3e"}
          >
            POST SELLING LISTING
          </button>
        </form>
      </div>
    </div>
  );
}

// ── Main ──────────────────────────────────────────────────────────────────────
export default function BuySell() {
  const { lang } = useLang();
  const [tab, setTab] = useState("BUY");
  const [activeCat, setActiveCat] = useState("ALL");
  const [search, setSearch] = useState("");
  const [showSellForm, setShowSellForm] = useState(false);

  const allListings = tab === "BUY" ? BUYING_LISTINGS : SELLING_LISTINGS;

  const filtered = allListings.filter(item => {
    const matchCat = activeCat === "ALL" || item.cat === activeCat;
    const q = search.toLowerCase();
    const matchSearch = !q || item.title.toLowerCase().includes(q) || item.desc.toLowerCase().includes(q) || item.address.toLowerCase().includes(q);
    return matchCat && matchSearch;
  });

  return (
    <div style={{ minHeight: "100vh", background: "#f4f4f6", fontFamily: "'Segoe UI', Arial, sans-serif" }}>
      <Navbar />

      {/* ── Hero Banner (Education portal style) ── */}
      <div style={{
        background: "linear-gradient(135deg, #0d1b2e 0%, #1a1a3e 50%, #2d1b4e 100%)",
        padding: "40px 24px 48px",
        position: "relative", overflow: "hidden",
      }}>
        {/* Decorative circles */}
        <div style={{ position:"absolute", top:-50, right:-50, width:220, height:220, borderRadius:"50%", background:"rgba(233,30,140,0.08)" }} />
        <div style={{ position:"absolute", bottom:-40, left:-40, width:180, height:180, borderRadius:"50%", background:"rgba(26,122,60,0.08)" }} />

        <div style={{ maxWidth:1200, margin:"0 auto", display:"flex", alignItems:"center", justifyContent:"space-between", flexWrap:"wrap", gap:24, position:"relative", zIndex:1 }}>
          {/* Left: text */}
          <div style={{ flex:1, minWidth:260 }}>
            <div style={{
              display:"inline-flex", alignItems:"center", gap:8,
              background:"rgba(255,255,255,0.1)", borderRadius:20, padding:"5px 14px",
              border:"1px solid rgba(255,255,255,0.2)", marginBottom:16,
            }}>
              <ShoppingBag size={14} color="rgba(255,255,255,0.85)" />
              <span style={{ color:"rgba(255,255,255,0.85)", fontSize:12, fontWeight:600 }}>
                {lang === "mr" ? "खुशहाल मुशायरा ट्रस्ट" : "Khushhal Mushayra Social Welfare Trust"}
              </span>
            </div>
            <h1 style={{
              margin:"0 0 10px", fontSize:"clamp(1.6rem,4vw,2.4rem)", fontWeight:900,
              background:"linear-gradient(90deg, #fff, #e91e8c)",
              WebkitBackgroundClip:"text", WebkitTextFillColor:"transparent",
              lineHeight:1.2,
            }}>
              {lang === "mr" ? "खरेदी व विक्री" : "Buy & Sell"}
            </h1>
            <p style={{ color:"rgba(255,255,255,0.7)", fontSize:"0.95rem", margin:"0 0 22px", maxWidth:480, lineHeight:1.6 }}>
              {lang === "mr"
                ? "तुमच्या परिसरातील वस्तू खरेदी करा, विका किंवा भाड्याने द्या. विश्वासार्ह व्यासपीठावर हजारो लिस्टिंग."
                : "Buy, sell or rent items in your locality. Thousands of trusted listings across Maharashtra."}
            </p>
            <div style={{ display:"flex", gap:12, flexWrap:"wrap" }}>
              <button
                onClick={() => setShowSellForm(true)}
                style={{
                  background:"linear-gradient(135deg, #e91e8c, #c2185b)",
                  color:"#fff", border:"none", borderRadius:10, padding:"12px 28px",
                  fontWeight:800, fontSize:"0.95rem", cursor:"pointer",
                  boxShadow:"0 6px 24px rgba(233,30,140,0.45)",
                  transition:"transform 0.2s, box-shadow 0.2s",
                }}
                onMouseEnter={e => { e.currentTarget.style.transform="scale(1.04)"; }}
                onMouseLeave={e => { e.currentTarget.style.transform="scale(1)"; }}
              >
                {lang === "mr" ? "🏷️ विक्री जाहिरात द्या" : "🏷️ Post Your Item"}
              </button>
              <button
                onClick={() => { setTab("BUY"); }}
                style={{
                  background:"rgba(255,255,255,0.12)", color:"#fff",
                  border:"1.5px solid rgba(255,255,255,0.3)", borderRadius:10, padding:"12px 24px",
                  fontWeight:600, fontSize:"0.9rem", cursor:"pointer",
                  transition:"background 0.2s",
                }}
                onMouseEnter={e => { e.currentTarget.style.background="rgba(255,255,255,0.2)"; }}
                onMouseLeave={e => { e.currentTarget.style.background="rgba(255,255,255,0.12)"; }}
              >
                {lang === "mr" ? "🔍 खरेदी शोधा" : "🔍 Browse Listings"}
              </button>
            </div>
          </div>

          {/* Right: stats */}
          <div style={{ display:"grid", gridTemplateColumns:"1fr 1fr", gap:10, minWidth:240 }}>
            {[
              { val:"10,000+", label: lang==="mr" ? "लिस्टिंग" : "Listings",       color:"#e91e8c" },
              { val:"5,000+",  label: lang==="mr" ? "विक्रेते" : "Sellers",         color:"#4ade80" },
              { val:"8+",      label: lang==="mr" ? "श्रेणी" : "Categories",        color:"#60a5fa" },
              { val:"Free",    label: lang==="mr" ? "नोंदणी" : "Registration",      color:"#fbbf24" },
            ].map((s,i) => (
              <div key={i} style={{
                background:"rgba(255,255,255,0.1)", borderRadius:12,
                border:"1px solid rgba(255,255,255,0.15)", padding:"14px 16px",
                textAlign:"center", backdropFilter:"blur(4px)",
              }}>
                <div style={{ fontSize:"1.4rem", fontWeight:900, color:s.color }}>{s.val}</div>
                <div style={{ color:"rgba(255,255,255,0.65)", fontSize:"0.72rem", marginTop:2 }}>{s.label}</div>
              </div>
            ))}
          </div>
        </div>
      </div>

      <main style={{ maxWidth: 1200, margin: "0 auto", padding: "32px 16px 80px" }}>

        {/* ── Toggle tabs ── */}
        <div style={{
          background: "#fff", borderRadius: 16,
          padding: "20px 24px", marginBottom: 20,
          boxShadow: "0 2px 12px rgba(0,0,0,0.07)",
          display: "flex", justifyContent: "center", alignItems: "center", gap: 12, flexWrap: "wrap",
        }}>
          {[
            { key: "BUY",  en: "WANTED TO BUY (BUYING)",   mr: "खरेदी हवी आहे" },
            { key: "SALE", en: "FOR SALE (SELLING)",        mr: "विक्रीसाठी"    },
          ].map(t => {
            const active = tab === t.key;
            return (
              <button
                key={t.key}
                onClick={() => { setTab(t.key); setActiveCat("ALL"); setSearch(""); }}
                style={{
                  padding: "14px 36px",
                  borderRadius: 50,
                  border: active ? "none" : "2px solid #ddd",
                  background: active
                    ? "linear-gradient(135deg, #e91e8c, #c2185b)"
                    : "#fff",
                  color: active ? "#fff" : "#555",
                  fontWeight: 800, fontSize: "clamp(0.8rem, 2vw, 0.95rem)",
                  letterSpacing: "1px", cursor: "pointer",
                  boxShadow: active ? "0 6px 20px rgba(233,30,140,0.35)" : "none",
                  transform: active ? "scale(1.03)" : "scale(1)",
                  transition: "all 0.22s ease",
                }}
                onMouseEnter={e => { if (!active) { e.currentTarget.style.borderColor = "#e91e8c"; e.currentTarget.style.color = "#e91e8c"; }}}
                onMouseLeave={e => { if (!active) { e.currentTarget.style.borderColor = "#ddd"; e.currentTarget.style.color = "#555"; }}}
              >
                {lang === "mr" ? t.mr : t.en}
              </button>
            );
          })}

          {/* Post Sell Ad button — only visible on SALE tab */}
          {tab === "SALE" && (
            <button
              onClick={() => setShowSellForm(true)}
              style={{
                padding: "14px 28px", borderRadius: 50,
                background: "linear-gradient(135deg, #1a1a3e, #2d2d6e)",
                border: "none", color: "#fff",
                fontWeight: 800, fontSize: "0.85rem",
                letterSpacing: "0.8px", cursor: "pointer",
                boxShadow: "0 4px 16px rgba(26,26,62,0.3)",
                transition: "all 0.22s ease",
              }}
              onMouseEnter={e => { e.currentTarget.style.transform = "scale(1.04)"; e.currentTarget.style.boxShadow = "0 6px 22px rgba(26,26,62,0.4)"; }}
              onMouseLeave={e => { e.currentTarget.style.transform = "scale(1)"; e.currentTarget.style.boxShadow = "0 4px 16px rgba(26,26,62,0.3)"; }}
            >
              + {lang === "mr" ? "विक्री जाहिरात द्या" : "POST YOUR ITEM"}
            </button>
          )}
        </div>

        {/* ── Category pills + Search ── */}
        <div style={{
          background: "#fff", borderRadius: 16,
          padding: "16px 20px", marginBottom: 24,
          boxShadow: "0 2px 12px rgba(0,0,0,0.07)",
          display: "flex", alignItems: "center",
          justifyContent: "space-between", flexWrap: "wrap", gap: 12,
        }}>
          <div style={{ display: "flex", flexWrap: "wrap", gap: 8 }}>
            {CATEGORIES.map(cat => {
              const active = activeCat === cat.key;
              return (
                <button
                  key={cat.key}
                  onClick={() => setActiveCat(cat.key)}
                  style={{
                    padding: "8px 18px", borderRadius: 50,
                    border: active ? "none" : "1.5px solid #ddd",
                    background: active ? "#1a1a3e" : "#fff",
                    color: active ? "#fff" : "#333",
                    fontWeight: active ? 700 : 500,
                    fontSize: "0.85rem", cursor: "pointer",
                    boxShadow: active ? "0 4px 14px rgba(26,26,62,0.25)" : "none",
                    transition: "all 0.18s ease",
                  }}
                  onMouseEnter={e => { if (!active) { e.currentTarget.style.borderColor = "#1a1a3e"; e.currentTarget.style.color = "#1a1a3e"; }}}
                  onMouseLeave={e => { if (!active) { e.currentTarget.style.borderColor = "#ddd"; e.currentTarget.style.color = "#333"; }}}
                >
                  {lang === "mr" ? cat.mr : cat.en}
                </button>
              );
            })}
          </div>

          {/* Search */}
          <div style={{
            display: "flex", alignItems: "center", gap: 8,
            border: "1.5px solid #e0e0e0", borderRadius: 50,
            padding: "8px 16px", background: "#fafafa",
            minWidth: 220,
          }}>
            <Search size={15} color="#aaa" />
            <input
              value={search}
              onChange={e => setSearch(e.target.value)}
              placeholder={lang === "mr" ? "शोधा..." : `Search ${tab === "BUY" ? "buy" : "sale"} requests...`}
              style={{
                border: "none", outline: "none", background: "transparent",
                fontSize: "0.85rem", color: "#333", width: "100%",
              }}
            />
          </div>
        </div>

        {/* ── Listings grid ── */}
        {filtered.length === 0 ? (
          <div style={{ textAlign: "center", padding: "60px 16px", color: "#bbb" }}>
            <div style={{ fontSize: "2.5rem", marginBottom: 12 }}>📭</div>
            <div style={{ fontSize: "1rem", fontWeight: 600 }}>
              {lang === "mr" ? "कोणतेही लिस्टिंग नाही" : "No listings found"}
            </div>
          </div>
        ) : (
          <div style={{
            display: "grid",
            gridTemplateColumns: "repeat(auto-fill, minmax(480px, 1fr))",
            gap: 16,
          }}>
            {filtered.map((item, i) => (
              <ListingCard key={item.id} item={item} index={i} />
            ))}
          </div>
        )}
      </main>

      <Footer />

      {showSellForm && <SellFormModal lang={lang} onClose={() => setShowSellForm(false)} />}

      <style>{`
        @keyframes fadeUp {
          from { opacity: 0; transform: translateY(18px); }
          to   { opacity: 1; transform: translateY(0); }
        }
        @keyframes fadeIn { from { opacity:0; } to { opacity:1; } }
        @keyframes slideUp { from { opacity:0; transform:translateY(20px); } to { opacity:1; transform:translateY(0); } }
        * { box-sizing: border-box; }
      `}</style>
    </div>
  );
}
