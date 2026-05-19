import { useState, useRef, useEffect } from "react";
import paracetamolImg from "./images/paracetamol.jpeg";

const medicine = {
  name: "Paracetamol 500mg",
  category: "Pain Reliever & Fever Reducer",
  inStock: true,
  stockPercent: 73,
  tabs: [
    {
      id: "details",
      label: "Details",
      iconColor: "text-teal-600",
      iconBg: "bg-teal-50",
      activeTab: "bg-teal-600 text-white",
      headerBg: "bg-teal-50",
      headerIcon: (
        <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
          <circle cx="12" cy="12" r="10" />
          <line x1="12" y1="8" x2="12" y2="12" />
          <line x1="12" y1="16" x2="12.01" y2="16" />
        </svg>
      ),
      tabIcon: (
        <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
          <circle cx="12" cy="12" r="10" />
          <line x1="12" y1="8" x2="12" y2="12" />
          <line x1="12" y1="16" x2="12.01" y2="16" />
        </svg>
      ),
      content:
        "Paracetamol (acetaminophen) is a widely used medication to treat mild to moderate pain and effectively reduce fever. It is commonly used for headaches, muscle aches, backaches, toothaches, colds, and fevers. It works by blocking chemical messengers in the brain that tell us we have pain.",
    },
    {
      id: "side-effects",
      label: "Side effects",
      iconColor: "text-red-600",
      iconBg: "bg-red-50",
      activeTab: "bg-red-500 text-white",
      headerBg: "bg-red-50",
      headerIcon: (
        <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
          <path d="M10.29 3.86L1.82 18a2 2 0 0 0 1.71 3h16.94a2 2 0 0 0 1.71-3L13.71 3.86a2 2 0 0 0-3.42 0z" />
          <line x1="12" y1="9" x2="12" y2="13" />
          <line x1="12" y1="17" x2="12.01" y2="17" />
        </svg>
      ),
      tabIcon: (
        <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
          <path d="M10.29 3.86L1.82 18a2 2 0 0 0 1.71 3h16.94a2 2 0 0 0 1.71-3L13.71 3.86a2 2 0 0 0-3.42 0z" />
          <line x1="12" y1="9" x2="12" y2="13" />
          <line x1="12" y1="17" x2="12.01" y2="17" />
        </svg>
      ),
      content:
        "Generally well tolerated at recommended doses. Rare side effects include skin rash or allergic reactions. Warning: Exceeding the daily dose or combining with other paracetamol-containing products may cause severe liver damage.",
    },
    {
      id: "content",
      label: "Content",
      iconColor: "text-blue-600",
      iconBg: "bg-blue-50",
      activeTab: "bg-blue-600 text-white",
      headerBg: "bg-blue-50",
      headerIcon: (
        <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
          <path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z" />
          <polyline points="14 2 14 8 20 8" />
          <line x1="16" y1="13" x2="8" y2="13" />
          <line x1="16" y1="17" x2="8" y2="17" />
        </svg>
      ),
      tabIcon: (
        <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
          <path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z" />
          <polyline points="14 2 14 8 20 8" />
          <line x1="16" y1="13" x2="8" y2="13" />
          <line x1="16" y1="17" x2="8" y2="17" />
        </svg>
      ),
      content:
        "Each unit contains 500 mg of paracetamol as the active pharmaceutical ingredient. It is formulated to be gentle on the stomach. Please check the specific packaging for exact excipients and inactive ingredients. Does not contain any artificial dyes.",
    },
  ],
};

const relatedProducts = [
  {
    id: 1,
    name: "Ampicillin 500mg",
    category: "BestSeller",
    color: "#0d9488",
    colorLight: "#e2e8f0",
    badge: "BestSeller",
    details: "Ampicillin is a broad-spectrum penicillin antibiotic used to treat bacterial infections including urinary tract infections, respiratory infections, meningitis, and more.",
    content: "Each capsule contains 500mg of Ampicillin trihydrate as the active ingredient, along with standard capsule shell excipients. Store below 25°C in a dry place.",
    sideEffects: "Common side effects include diarrhoea, nausea, and skin rash. Serious allergic reactions are rare but possible. Discontinue use and seek medical advice if a rash develops.",
  },
  {
    id: 2,
    name: "Azithromycin 250mg",
    category: "BestSeller",
    color: "#2563eb",
    colorLight: "#bfdbfe",
    badge: "BestSeller",
    details: "Azithromycin is a macrolide antibiotic effective against a wide range of bacterial infections including chest infections, throat infections, and sexually transmitted infections.",
    content: "Each tablet contains 250mg of Azithromycin dihydrate. Tablets are film-coated for ease of swallowing. Avoid taking with antacids containing aluminium or magnesium.",
    sideEffects: "Side effects may include stomach pain, nausea, vomiting, or diarrhoea. Rarely, it may cause irregular heart rhythm. Consult a doctor if symptoms persist.",
  },
  {
    id: 3,
    name: "Cloxacillin 500mg",
    category: "BestSeller",
    color: "#7c3aed",
    colorLight: "#ede9fe",
    badge: "BestSeller",
    details: "Cloxacillin is a narrow-spectrum penicillinase-resistant penicillin used primarily for infections caused by staphylococcal bacteria, including skin and soft tissue infections.",
    content: "Each capsule contains 500mg of Cloxacillin sodium. Must be taken on an empty stomach for optimal absorption. Store in a cool, dry place away from direct sunlight.",
    sideEffects: "May cause nausea, vomiting, diarrhoea, or abdominal discomfort. Hypersensitivity reactions including rash and anaphylaxis have been reported in penicillin-sensitive patients.",
  },
  {
    id: 4,
    name: "Doxycycline 100mg",
    category: "BestSeller",
    color: "#d97706",
    colorLight: "#fef3c7",
    badge: "BestSeller",
    details: "Doxycycline is a tetracycline-class antibiotic used to treat a wide variety of infections including acne, malaria prophylaxis, chlamydia, Lyme disease, and respiratory infections.",
    content: "Each capsule contains 100mg of Doxycycline hyclate. Take with a full glass of water and avoid lying down for 30 minutes after taking to prevent oesophageal irritation.",
    sideEffects: "Common side effects include sensitivity to sunlight, nausea, and stomach upset. Avoid use during pregnancy or in children under 8 years old as it may affect bone and tooth development.",
  },
  {
    id: 5,
    name: "Ciprofloxacin 500mg",
    category: "BestSeller",
    color: "#db2777",
    colorLight: "#fce7f3",
    badge: "BestSeller",
    details: "Ciprofloxacin is a fluoroquinolone antibiotic used for serious infections including urinary tract infections, bone and joint infections, respiratory tract infections, and anthrax exposure.",
    content: "Each tablet contains 500mg of Ciprofloxacin hydrochloride. Avoid taking with dairy products or calcium-fortified juices alone. Stay well hydrated during treatment.",
    sideEffects: "May cause nausea, diarrhoea, dizziness, or headache. Rare but serious side effects include tendon damage and peripheral neuropathy. Not recommended for patients under 18.",
  },
  {
    id: 6,
    name: "Metronidazole 400mg",
    category: "BestSeller",
    color: "#059669",
    colorLight: "#d1fae5",
    badge: "BestSeller",
    details: "Metronidazole is an antibiotic and antiprotozoal medication used to treat anaerobic bacterial infections, bacterial vaginosis, pelvic inflammatory disease, and protozoal infections.",
    content: "Each tablet contains 400mg of Metronidazole. Take with or after food to reduce stomach upset. Complete the full course even if you feel better before it is finished.",
    sideEffects: "Side effects include nausea, metallic taste, headache, and dizziness. Avoid alcohol during treatment and for 48 hours after, as it may cause severe nausea and vomiting.",
  },
];

const loopedProducts = [...relatedProducts, ...relatedProducts, ...relatedProducts];

const VISIBLE = 5;
const GAP = 24;

function CapsuleMini({ color, colorLight }) {
  return (
    <svg viewBox="0 0 120 80" className="w-32 h-24" xmlns="http://www.w3.org/2000/svg">
      <g transform="rotate(-20,60,40)">
        <rect x="14" y="22" width="46" height="26" fill={color} />
        <ellipse cx="14" cy="35" rx="13" ry="13" fill={color} />
        <rect x="60" y="22" width="46" height="26" fill={colorLight} />
        <ellipse cx="106" cy="35" rx="13" ry="13" fill={colorLight} />
        <rect x="58" y="22" width="3" height="26" fill="rgba(0,0,0,0.08)" />
        <ellipse cx="35" cy="27" rx="10" ry="3.5" fill="rgba(255,255,255,0.3)" transform="rotate(-8,35,27)" />
      </g>
    </svg>
  );
}

function ProductModal({ product, onClose }) {
  const [modalTab, setModalTab] = useState("details");

  const handleBackdrop = (e) => {
    if (e.target === e.currentTarget) onClose();
  };

  useEffect(() => {
    const handler = (e) => { if (e.key === "Escape") onClose(); };
    window.addEventListener("keydown", handler);
    return () => window.removeEventListener("keydown", handler);
  }, [onClose]);

  const tabs = [
    { id: "details", label: "Details", text: product.details },
    { id: "side-effects", label: "Side effects", text: product.sideEffects },
    { id: "content", label: "Content", text: product.content },
  ];

  const activeModalTab = tabs.find((t) => t.id === modalTab);

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/40 backdrop-blur-sm p-4"
      onClick={handleBackdrop}
    >
      <div className="bg-white rounded-3xl border border-slate-200 shadow-2xl w-full max-w-md overflow-hidden">
        <div className="flex items-start justify-between p-6 pb-4">
          <div className="flex items-center gap-4">
            <div className="flex items-center justify-center w-14 h-14 rounded-2xl bg-slate-50 flex-shrink-0">
              <CapsuleMini color={product.color} colorLight={product.colorLight} />
            </div>
            <div>
              <span
                className="text-xs font-medium px-2.5 py-0.5 rounded-full inline-block mb-1"
                style={{ background: product.colorLight, color: product.color }}
              >
                {product.badge}
              </span>
              <h2 className="text-base font-medium text-slate-800 leading-tight">{product.name}</h2>
              <p className="text-xs text-slate-400 mt-0.5">{product.category}</p>
            </div>
          </div>
          <button
            onClick={onClose}
            className="w-8 h-8 rounded-full bg-slate-100 hover:bg-slate-200 flex items-center justify-center text-slate-500 transition-colors flex-shrink-0 mt-0.5"
          >
            <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
              <line x1="18" y1="6" x2="6" y2="18" />
              <line x1="6" y1="6" x2="18" y2="18" />
            </svg>
          </button>
        </div>

        <div className="px-6 pb-4">
          <span className="inline-flex items-center gap-1.5 text-xs font-medium px-3 py-1 rounded-full border bg-teal-50 text-teal-700 border-teal-200">
            <svg width="11" height="11" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3">
              <polyline points="20 6 9 17 4 12" />
            </svg>
            In Stock
          </span>
        </div>

        <div className="px-6 pb-4">
          <div className="flex bg-slate-100 border border-slate-200 rounded-xl p-1 gap-1">
            {tabs.map((tab) => (
              <button
                key={tab.id}
                onClick={() => setModalTab(tab.id)}
                className={`flex-1 py-2 px-2 text-xs font-medium rounded-lg transition-all duration-200 ${modalTab === tab.id ? "text-white shadow-sm" : "bg-transparent text-slate-500 hover:text-slate-700"
                  }`}
                style={modalTab === tab.id ? { backgroundColor: product.color } : {}}
              >
                {tab.label}
              </button>
            ))}
          </div>
        </div>

        <div className="px-6 pb-6">
          <div className="bg-slate-50 rounded-2xl p-4">
            <p className="text-sm text-slate-600 leading-relaxed">{activeModalTab.text}</p>
          </div>
        </div>

        <div className="px-6 pb-6">
          <button
            className="w-full py-3 rounded-2xl text-white text-sm font-medium flex items-center justify-center gap-2 transition-colors"
            style={{ backgroundColor: product.color }}
          >
            <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
              <path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z" />
              <polyline points="22,6 12,13 2,6" />
            </svg>
            Inquire now
          </button>
        </div>
      </div>
    </div>
  );
}

export default function MedicineDetail() {
  const [activeTab, setActiveTab] = useState("details");
  const [selectedProduct, setSelectedProduct] = useState(null);
  const [currentIndex, setCurrentIndex] = useState(0);
  const [isTransitioning, setIsTransitioning] = useState(true);
  const autoRef = useRef(null);
  const outerRef = useRef(null);

  const active = medicine.tabs.find((t) => t.id === activeTab);
  const total = relatedProducts.length;

  const getCardWidth = () => {
    if (!outerRef.current) return 280;
    return (outerRef.current.offsetWidth - GAP * (VISIBLE - 1)) / VISIBLE;
  };

  const cardWidth = getCardWidth();
  const translateX = currentIndex * (cardWidth + GAP);

  const stepForward = () => {
    setIsTransitioning(true);
    setCurrentIndex((prev) => prev + 1);
  };

  const handleTransitionEnd = () => {
    setCurrentIndex((prev) => {
      if (prev >= total) {
        setIsTransitioning(false);
        return prev - total;
      }
      return prev;
    });
  };

  useEffect(() => {
    if (!isTransitioning) {
      const raf = requestAnimationFrame(() => setIsTransitioning(true));
      return () => cancelAnimationFrame(raf);
    }
  }, [isTransitioning]);

  const startAuto = () => {
    clearInterval(autoRef.current);
    autoRef.current = setInterval(stepForward, 3000);
  };

  useEffect(() => {
    startAuto();
    return () => clearInterval(autoRef.current);
  }, []);

  const handleNext = () => { clearInterval(autoRef.current); stepForward(); startAuto(); };
  const handlePrev = () => { clearInterval(autoRef.current); stepForward(); startAuto(); };

  return (
    <div className="min-h-screen bg-slate-100 font-sans">
      {selectedProduct && (
        <ProductModal product={selectedProduct} onClose={() => setSelectedProduct(null)} />
      )}

      <div className="max-w-[1440px] mx-auto px-8 py-10 grid grid-cols-1 lg:grid-cols-2 gap-12 items-start">

        {/* LEFT */}
        <div className="lg:sticky lg:top-8">
          <div className="bg-white rounded-2xl border border-slate-200 p-6 text-center">
            <div className="flex items-center justify-center py-7 min-h-[200px]">
              <img
                src={paracetamolImg}
                alt="Product box"
                className="w-full max-w-[400px] h-auto object-contain drop-shadow-xl hover:scale-105 transition-transform duration-300"
              />
            </div>
            <div className="flex justify-center mt-1">
              <div className="w-12 h-12 rounded-xl border-2 border-teal-500 bg-teal-50 flex items-center justify-center text-xl">
                💊
              </div>
            </div>
          </div>
        </div>

        {/* RIGHT */}
        <div>
          <div className="mb-5">
            <h1 className="text-3xl font-medium text-slate-800 leading-tight">{medicine.name}</h1>
            <p className="text-sm text-slate-400 mt-1">{medicine.category}</p>
          </div>

          <div className="mb-6 flex flex-col gap-3">
            {/* In Stock */}
            <div className="bg-white rounded-2xl border border-slate-200 p-4">
              <div className="flex items-center gap-2">
                <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="#0d9488" strokeWidth="3">
                  <polyline points="20 6 9 17 4 12" />
                </svg>
                <span className="text-sm font-medium text-teal-700">In Stock</span>
              </div>
            </div>

            {/* Inquire now */}
            <button className="w-full py-3.5 rounded-2xl bg-teal-600 hover:bg-teal-700 text-white text-sm font-medium flex items-center justify-center gap-2 transition-colors shadow-sm">
              <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                <path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z" />
                <polyline points="22,6 12,13 2,6" />
              </svg>
              Inquire now
            </button>
          </div>

          {/* Tab bar */}
          <div className="flex bg-slate-100 border border-slate-200 rounded-xl p-1 gap-1 mb-4">
            {medicine.tabs.map((tab) => (
              <button
                key={tab.id}
                onClick={() => setActiveTab(tab.id)}
                className={`flex-1 flex items-center justify-center gap-1.5 py-2 px-2 text-xs font-medium rounded-lg transition-all duration-200 ${activeTab === tab.id ? tab.activeTab : "bg-transparent text-slate-500 hover:text-slate-700"
                  }`}
              >
                {tab.tabIcon}
                {tab.label}
              </button>
            ))}
          </div>

          {/* Tab panel */}
          {active && (
            <div className="bg-white rounded-2xl border border-slate-200 p-5">
              <div className="flex items-center gap-2.5 mb-3">
                <div className={`w-8 h-8 rounded-lg ${active.headerBg} ${active.iconColor} flex items-center justify-center flex-shrink-0`}>
                  {active.headerIcon}
                </div>
                <span className="text-sm font-medium text-slate-700">{active.label}</span>
              </div>
              <p className="text-sm text-slate-500 leading-relaxed">{active.content}</p>
            </div>
          )}
        </div>
      </div>

      {/* Related Products */}
      <div className="max-w-[1440px] mx-auto px-8 pb-12">
        <div className="border-t border-slate-200 mb-8" />

        <div className="mb-5">
          <h2 className="text-xl font-medium text-slate-800">Related products</h2>
          <p className="text-xs text-slate-600 mt-0.5">More antibiotics you may need</p>
        </div>

        <div className="flex items-center gap-3">
          <button
            onClick={handlePrev}
            className="flex-shrink-0 w-9 h-9 rounded-full bg-white border border-slate-200 flex items-center justify-center text-slate-500 hover:bg-slate-50 hover:border-slate-300 transition-colors"
          >
            <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
              <polyline points="15 18 9 12 15 6" />
            </svg>
          </button>

          <div ref={outerRef} className="overflow-hidden flex-1">
            <div
              className="flex"
              style={{
                gap: `${GAP}px`,
                transform: `translateX(-${translateX}px)`,
                transition: isTransitioning ? "transform 0.5s ease-in-out" : "none",
              }}
              onTransitionEnd={handleTransitionEnd}
            >
              {loopedProducts.map((product, i) => (
                <div
                  key={`${product.id}-${i}`}
                  className="flex-shrink-0 bg-white rounded-2xl border border-slate-200 p-6 flex flex-col gap-4 cursor-pointer hover:border-slate-300 hover:shadow-sm transition-all duration-200"
                  style={{ width: `${cardWidth}px` }}
                >
                  <div className="flex items-center justify-center h-28 bg-slate-50 rounded-2xl p-2">
                    <img
                      src={paracetamolImg}
                      alt={product.name}
                      className="h-full object-contain"
                    />
                  </div>
                  <div className="flex flex-col gap-0.5">
                    <span className="text-xs font-medium text-slate-800 leading-tight">{product.name}</span>
                    <span className="text-xs text-teal-600">{product.category}</span>
                  </div>
                  <button
                    onClick={() => setSelectedProduct(product)}
                    className="w-full py-1.5 rounded-lg bg-teal-600 hover:bg-teal-700 text-white text-xs font-medium transition-colors"
                  >
                    Details
                  </button>
                </div>
              ))}
            </div>
          </div>

          <button
            onClick={handleNext}
            className="flex-shrink-0 w-9 h-9 rounded-full bg-white border border-slate-200 flex items-center justify-center text-slate-500 hover:bg-slate-50 hover:border-slate-300 transition-colors"
          >
            <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
              <polyline points="9 18 15 12 9 6" />
            </svg>
          </button>
        </div>
      </div>
    </div>
  );
}