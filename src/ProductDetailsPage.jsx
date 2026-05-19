import { useState, useRef, useEffect } from "react";
import { useParams, useNavigate } from "react-router-dom";
import { supabase } from "./SupabaseClient";

// ── Fallback capsule illustration (used for related products without images) ──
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

// ── Related-product modal ────────────────────────────────────────────────────
function ProductModal({ product, onClose }) {
  const navigate = useNavigate();
  const [modalTab, setModalTab] = useState("description");

  useEffect(() => {
    const handler = (e) => { if (e.key === "Escape") onClose(); };
    window.addEventListener("keydown", handler);
    return () => window.removeEventListener("keydown", handler);
  }, [onClose]);

  const tabs = [
    { id: "description", label: "Details",      text: product.description },
    { id: "sideEffect",  label: "Side Effects", text: product.sideEffect  },
    { id: "content",     label: "Content",      text: product.content     },
  ];

  const active = tabs.find((t) => t.id === modalTab);

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/40 backdrop-blur-sm p-4"
      onClick={(e) => e.target === e.currentTarget && onClose()}
    >
      <div className="bg-white rounded-3xl border border-slate-200 shadow-2xl w-full max-w-md overflow-hidden">
        {/* Header */}
        <div className="flex items-start justify-between p-6 pb-4">
          <div className="flex items-center gap-4">
            <div className="w-14 h-14 rounded-2xl bg-slate-50 flex items-center justify-center flex-shrink-0 overflow-hidden">
              {product.imageUrl
                ? <img src={product.imageUrl} alt={product.name} className="w-full h-full object-cover" />
                : <CapsuleMini color="#0d9488" colorLight="#e2e8f0" />}
            </div>
            <div>
              <span className="text-xs font-medium px-2.5 py-0.5 rounded-full inline-block mb-1 bg-teal-50 text-teal-700">
                {product.category}
              </span>
              <h2 className="text-base font-medium text-slate-800 leading-tight">{product.name}</h2>
            </div>
          </div>
          <button
            onClick={onClose}
            className="w-8 h-8 rounded-full bg-slate-100 hover:bg-slate-200 flex items-center justify-center text-slate-500 transition-colors"
          >
            <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
              <line x1="18" y1="6" x2="6" y2="18" /><line x1="6" y1="6" x2="18" y2="18" />
            </svg>
          </button>
        </div>

        {/* Stock badge */}
        <div className="px-6 pb-4">
          <span className={`inline-flex items-center gap-1.5 text-xs font-medium px-3 py-1 rounded-full border ${
            product.stock
              ? "bg-teal-50 text-teal-700 border-teal-200"
              : "bg-red-50 text-red-600 border-red-200"
          }`}>
            {product.stock ? "✓ In Stock" : "✗ Out of Stock"}
          </span>
        </div>

        {/* Tab bar */}
        <div className="px-6 pb-4">
          <div className="flex bg-slate-100 border border-slate-200 rounded-xl p-1 gap-1">
            {tabs.map((tab) => (
              <button
                key={tab.id}
                onClick={() => setModalTab(tab.id)}
                className={`flex-1 py-2 px-2 text-xs font-medium rounded-lg transition-all duration-200 ${
                  modalTab === tab.id
                    ? "bg-teal-600 text-white shadow-sm"
                    : "bg-transparent text-slate-500 hover:text-slate-700"
                }`}
              >
                {tab.label}
              </button>
            ))}
          </div>
        </div>

        {/* Tab content */}
        <div className="px-6 pb-6">
          <div className="bg-slate-50 rounded-2xl p-4 min-h-[80px]">
            <p className="text-sm text-slate-600 leading-relaxed">
              {active?.text || <span className="text-slate-400 italic">No information available.</span>}
            </p>
          </div>
        </div>

        {/* View full page */}
        <div className="px-6 pb-6">
          <button
            onClick={() => { onClose(); navigate(`/product/${product.id}`); }}
            className="w-full py-3 rounded-2xl bg-teal-600 hover:bg-teal-700 text-white text-sm font-medium transition-colors"
          >
            View Full Details →
          </button>
        </div>
      </div>
    </div>
  );
}

// ── Main page ────────────────────────────────────────────────────────────────
const VISIBLE = 5;
const GAP     = 24;

const COLORS = [
  { color: "#0d9488", colorLight: "#e2e8f0" },
  { color: "#2563eb", colorLight: "#bfdbfe" },
  { color: "#7c3aed", colorLight: "#ede9fe" },
  { color: "#d97706", colorLight: "#fef3c7" },
  { color: "#db2777", colorLight: "#fce7f3" },
  { color: "#059669", colorLight: "#d1fae5" },
];

export default function ProductDetailsPage() {
  const { id } = useParams();
  const navigate = useNavigate();

  const [product,         setProduct]         = useState(null);
  const [related,         setRelated]         = useState([]);
  const [loading,         setLoading]         = useState(true);
  const [error,           setError]           = useState(null);
  const [activeTab,       setActiveTab]       = useState("description");
  const [selectedProduct, setSelectedProduct] = useState(null);
  const [currentIndex,    setCurrentIndex]    = useState(0);
  const [isTransitioning, setIsTransitioning] = useState(true);

  const autoRef  = useRef(null);
  const outerRef = useRef(null);

  // ── Fetch main product ───────────────────────────────────────────────────
  useEffect(() => {
    if (!id) return;
    setLoading(true);
    setError(null);

    (async () => {
      const { data, error } = await supabase
        .from("products")
        .select("*")
        .eq("id", id)
        .single();

      if (error) { setError(error.message); setLoading(false); return; }
      setProduct(data);
      setLoading(false);
    })();
  }, [id]);

  // ── Fetch related products (same category, exclude current) ─────────────
  useEffect(() => {
    if (!product) return;

    (async () => {
      const { data } = await supabase
        .from("products")
        .select("*")
        .eq("category", product.category)
        .neq("id", product.id)
        .limit(12);

      setRelated(data || []);
    })();
  }, [product]);

  // ── Carousel logic ───────────────────────────────────────────────────────
  const looped    = [...related, ...related, ...related];
  const total     = related.length;

  const getCardWidth = () => {
    if (!outerRef.current) return 280;
    return (outerRef.current.offsetWidth - GAP * (VISIBLE - 1)) / VISIBLE;
  };

  const cardWidth  = getCardWidth();
  const translateX = currentIndex * (cardWidth + GAP);

  const stepForward = () => { setIsTransitioning(true); setCurrentIndex((p) => p + 1); };

  const handleTransitionEnd = () => {
    setCurrentIndex((p) => {
      if (p >= total) { setIsTransitioning(false); return p - total; }
      return p;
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
    if (total > 0) autoRef.current = setInterval(stepForward, 3000);
  };

  useEffect(() => { startAuto(); return () => clearInterval(autoRef.current); }, [total]);

  const handleNext = () => { clearInterval(autoRef.current); stepForward(); startAuto(); };
  const handlePrev = () => {
    clearInterval(autoRef.current);
    setIsTransitioning(true);
    setCurrentIndex((p) => (p - 1 + total) % total);
    startAuto();
  };

  // ── Tab definitions ──────────────────────────────────────────────────────
  const tabs = [
    {
      id: "description", label: "Details",
      activeTab: "bg-teal-600 text-white",
      headerBg: "bg-teal-50", iconColor: "text-teal-600",
      content: product?.description,
      icon: (
        <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
          <circle cx="12" cy="12" r="10"/><line x1="12" y1="8" x2="12" y2="12"/><line x1="12" y1="16" x2="12.01" y2="16"/>
        </svg>
      ),
    },
    {
      id: "sideEffect", label: "Side Effects",
      activeTab: "bg-red-500 text-white",
      headerBg: "bg-red-50", iconColor: "text-red-600",
      content: product?.sideEffect,
      icon: (
        <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
          <path d="M10.29 3.86L1.82 18a2 2 0 0 0 1.71 3h16.94a2 2 0 0 0 1.71-3L13.71 3.86a2 2 0 0 0-3.42 0z"/>
          <line x1="12" y1="9" x2="12" y2="13"/><line x1="12" y1="17" x2="12.01" y2="17"/>
        </svg>
      ),
    },
    {
      id: "content", label: "Content",
      activeTab: "bg-blue-600 text-white",
      headerBg: "bg-blue-50", iconColor: "text-blue-600",
      content: product?.content,
      icon: (
        <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
          <path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"/>
          <polyline points="14 2 14 8 20 8"/><line x1="16" y1="13" x2="8" y2="13"/><line x1="16" y1="17" x2="8" y2="17"/>
        </svg>
      ),
    },
  ];

  const active = tabs.find((t) => t.id === activeTab);

  // ── States ───────────────────────────────────────────────────────────────
  if (loading) return (
    <div className="min-h-screen bg-slate-100 flex items-center justify-center">
      <div className="flex flex-col items-center gap-3">
        <div className="w-10 h-10 border-4 border-teal-600 border-t-transparent rounded-full animate-spin" />
        <p className="text-slate-500 text-sm">Loading product...</p>
      </div>
    </div>
  );

  if (error || !product) return (
    <div className="min-h-screen bg-slate-100 flex items-center justify-center">
      <div className="text-center">
        <p className="text-red-500 font-medium mb-2">Product not found</p>
        <p className="text-slate-400 text-sm mb-4">{error}</p>
        <button onClick={() => navigate(-1)} className="px-4 py-2 bg-teal-600 text-white rounded-xl text-sm">
          ← Go Back
        </button>
      </div>
    </div>
  );

  // ── Render ───────────────────────────────────────────────────────────────
  return (
    <div className="min-h-screen bg-slate-100 font-sans">
      {selectedProduct && (
        <ProductModal product={selectedProduct} onClose={() => setSelectedProduct(null)} />
      )}

      <div className="max-w-[1440px] mx-auto px-8 py-10 grid grid-cols-1 lg:grid-cols-2 gap-12 items-start">

        {/* LEFT — image */}
        <div className="lg:sticky lg:top-8">
          <div className="bg-white rounded-2xl border border-slate-200 p-6 text-center">
            <div className="flex items-center justify-center py-7 min-h-[200px]">
              {product.imageUrl
                ? (
                  <img
                    src={product.imageUrl}
                    alt={product.name}
                    className="w-full max-w-[400px] h-auto object-contain drop-shadow-xl hover:scale-105 transition-transform duration-300"
                  />
                ) : (
                  <div className="flex flex-col items-center gap-3 text-slate-300">
                    <svg width="80" height="80" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1">
                      <rect x="3" y="3" width="18" height="18" rx="2"/><circle cx="8.5" cy="8.5" r="1.5"/>
                      <polyline points="21 15 16 10 5 21"/>
                    </svg>
                    <p className="text-sm">No image</p>
                  </div>
                )
              }
            </div>
            <div className="flex justify-center mt-1">
              
            </div>
          </div>
        </div>

        {/* RIGHT — info */}
        <div>
          <div className="mb-5">
            <h1 className="text-3xl font-medium text-slate-800 leading-tight">{product.name}</h1>
            <p className="text-sm text-slate-400 mt-1">{product.category}</p>
          </div>

          <div className="mb-6 flex flex-col gap-3">
            {/* Stock */}
            <div className="bg-white rounded-2xl border border-slate-200 p-4">
              <div className="flex items-center gap-2">
                {product.stock ? (
                  <>
                    <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="#0d9488" strokeWidth="3">
                      <polyline points="20 6 9 17 4 12"/>
                    </svg>
                    <span className="text-sm font-medium text-teal-700">In Stock</span>
                  </>
                ) : (
                  <>
                    <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="#ef4444" strokeWidth="3">
                      <line x1="18" y1="6" x2="6" y2="18"/><line x1="6" y1="6" x2="18" y2="18"/>
                    </svg>
                    <span className="text-sm font-medium text-red-500">Out of Stock</span>
                  </>
                )}
              </div>
            </div>

            {/* Inquire */}
            <button className="w-full py-3.5 rounded-2xl bg-teal-600 hover:bg-teal-700 text-white text-sm font-medium flex items-center justify-center gap-2 transition-colors shadow-sm">
              <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                <path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z"/>
                <polyline points="22,6 12,13 2,6"/>
              </svg>
              Inquire now
            </button>
          </div>

          {/* Tab bar */}
          <div className="flex bg-slate-100 border border-slate-200 rounded-xl p-1 gap-1 mb-4">
            {tabs.map((tab) => (
              <button
                key={tab.id}
                onClick={() => setActiveTab(tab.id)}
                className={`flex-1 flex items-center justify-center gap-1.5 py-2 px-2 text-xs font-medium rounded-lg transition-all duration-200 ${
                  activeTab === tab.id ? tab.activeTab : "bg-transparent text-slate-500 hover:text-slate-700"
                }`}
              >
                {tab.icon}
                {tab.label}
              </button>
            ))}
          </div>

          {/* Tab panel */}
          {active && (
            <div className="bg-white rounded-2xl border border-slate-200 p-5">
              <div className={`flex items-center gap-2.5 mb-3`}>
                <div className={`w-8 h-8 rounded-lg ${active.headerBg} ${active.iconColor} flex items-center justify-center flex-shrink-0`}>
                  {active.icon}
                </div>
                <span className="text-sm font-medium text-slate-700">{active.label}</span>
              </div>
              <p className="text-sm text-slate-500 leading-relaxed">
                {active.content || <span className="italic text-slate-300">No information available.</span>}
              </p>
            </div>
          )}
        </div>
      </div>

      {/* Related Products */}
      {related.length > 0 && (
        <div className="max-w-[1440px] mx-auto px-8 pb-12">
          <div className="border-t border-slate-200 mb-8" />

          <div className="mb-5">
            <h2 className="text-xl font-medium text-slate-800">Related products</h2>
            <p className="text-xs text-slate-600 mt-0.5">More from the same category</p>
          </div>

          <div className="flex items-center gap-3">
            <button
              onClick={handlePrev}
              className="flex-shrink-0 w-9 h-9 rounded-full bg-white border border-slate-200 flex items-center justify-center text-slate-500 hover:bg-slate-50 transition-colors"
            >
              <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                <polyline points="15 18 9 12 15 6"/>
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
                {looped.map((p, i) => {
                  const { color, colorLight } = COLORS[i % COLORS.length];
                  return (
                    <div
                      key={`${p.id}-${i}`}
                      className="flex-shrink-0 bg-white rounded-2xl border border-slate-200 p-6 flex flex-col gap-4 cursor-pointer hover:border-slate-300 hover:shadow-sm transition-all duration-200"
                      style={{ width: `${cardWidth}px` }}
                    >
                      <div className="flex items-center justify-center h-28 bg-slate-50 rounded-2xl p-2 overflow-hidden">
                        {p.imageUrl
                          ? <img src={p.imageUrl} alt={p.name} className="h-full object-contain" />
                          : <CapsuleMini color={color} colorLight={colorLight} />
                        }
                      </div>
                      <div className="flex flex-col gap-0.5">
                        <span className="text-xs font-medium text-slate-800 leading-tight">{p.name}</span>
                        <span className="text-xs text-teal-600">{p.category}</span>
                      </div>
                      <button
                        onClick={() => setSelectedProduct(p)}
                        className="w-full py-1.5 rounded-lg bg-teal-600 hover:bg-teal-700 text-white text-xs font-medium transition-colors"
                      >
                        Details
                      </button>
                    </div>
                  );
                })}
              </div>
            </div>

            <button
              onClick={handleNext}
              className="flex-shrink-0 w-9 h-9 rounded-full bg-white border border-slate-200 flex items-center justify-center text-slate-500 hover:bg-slate-50 transition-colors"
            >
              <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                <polyline points="9 18 15 12 9 6"/>
              </svg>
            </button>
          </div>
        </div>
      )}
    </div>
  );
}