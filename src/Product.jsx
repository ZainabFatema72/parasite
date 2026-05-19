import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { supabase } from "./supabaseClient";
import { categories } from "./data/categories";

import paracetemol from "./images/paracetamol.jpeg";

import albendazole from "./images/albendazole.WEBP";
import amoxycillin from "./images/Amoxycillin.WEBP";
import azithromycin from "./images/Azithromycin.WEBP";
import cephalexin from "./images/Cephalexin.WEBP";
import doxycycline from "./images/Doxycycline.WEBP";
import fenbendazole from "./images/Fenbendazole.WEBP";
import ivermectin from "./images/Ivermectin.WEBP";
import mebendazole from "./images/mebendazole.WEBP";

const antiInfectiveSlugs = [
  "ivermectin",
  "amoxycillin",
  "doxycycline",
  "cephalexin",
  "azithromycin",
  "fenbendazole",
  "albendazole",
  "mebendazole",
];

// ✅ Map slugs directly to imported images
const slugImageMap = {
  ivermectin,
  amoxycillin,
  doxycycline,
  cephalexin,
  azithromycin,
  fenbendazole,
  albendazole,
  mebendazole,
};

const antiInfectiveCategories = categories.filter((c) =>
  antiInfectiveSlugs.includes(c.slug.trim())
);

export default function Product() {
  const [bestSellers, setBestSellers] = useState([]);

  const [index, setIndex] = useState(0);
  const [transition, setTransition] = useState(true);

  const [topIndex, setTopIndex] = useState(0);
  const [topTransition, setTopTransition] = useState(true);

  useEffect(() => {
    fetchBestSellers();
  }, []);

  // Fetch best seller products
  const fetchBestSellers = async () => {
    const { data } = await supabase
      .from("products")
      .select("*")
      .eq("category", "best-seller");
    setBestSellers(data || []);
  };

  // 🔁 TOP SLIDER
  const topItems = [...antiInfectiveCategories, ...antiInfectiveCategories];

  useEffect(() => {
    const interval = setInterval(() => {
      setTopIndex((prev) => prev + 1);
      setTopTransition(true);
    }, 2000);
    return () => clearInterval(interval);
  }, []);

  useEffect(() => {
    if (topIndex === antiInfectiveCategories.length) {
      setTimeout(() => {
        setTopTransition(false);
        setTopIndex(0);
      }, 600);
    }
  }, [topIndex]);

  // 🔁 BEST SELLERS SLIDER
  const trendingItems = [...bestSellers, ...bestSellers];

  useEffect(() => {
    if (bestSellers.length === 0) return;
    const interval = setInterval(() => {
      setIndex((prev) => prev + 1);
      setTransition(true);
    }, 2500);
    return () => clearInterval(interval);
  }, [bestSellers]);

  useEffect(() => {
    if (index === bestSellers.length && bestSellers.length > 0) {
      setTimeout(() => {
        setTransition(false);
        setIndex(0);
      }, 700);
    }
  }, [index, bestSellers]);

  return (
    <div className="bg-white min-h-screen">
      <div className="px-4 py-8 max-w-7xl mx-auto">

        {/* 🔥 ANTI-INFECTIVES SLIDER */}
        <h2 className="text-xl font-bold text-center mb-6">Anti-infectives</h2>

        <div className="overflow-hidden mb-12">
          <div
            className={`flex ${topTransition ? "transition-transform duration-700" : ""}`}
            style={{
              transform: `translateX(-${
                topIndex * (100 / (window.innerWidth < 768 ? 2 : 5))
              }%)`,
            }}
          >
            {topItems.map((cat, i) => {
              const slug = cat.slug.trim();
              // ✅ Use local imported image, fallback to paracetamol
              const imgSrc = slugImageMap[slug] || paracetemol;

              return (
                <div
                  key={i}
                  className="min-w-[70%] sm:min-w-[40%] md:min-w-[25%] px-3"
                >
                  <Link to={`/category/${slug}`}>
                    <div className="  text-center  hover:shadow-lg transition">
                      <img
                        src={imgSrc}
                        alt={cat.name}
                        className="w-full h-32 object-contain mb-4"
                      />
                      <h3 className="text-sm font-semibold">{cat.name.trim()}</h3>
                    </div>
                  </Link>
                </div>
              );
            })}
          </div>
        </div>

        {/* 🔥 BEST SELLERS */}
        <h2 className="text-xl font-bold text-center mb-6">Best Sellers</h2>

        {bestSellers.length === 0 ? (
          <p className="text-center text-slate-400 text-sm py-10">
            No best seller products found.
          </p>
        ) : (
          <div className="overflow-hidden">
            <div
              className={`flex ${transition ? "transition-transform duration-700" : ""}`}
              style={{
                transform: `translateX(-${
                  index * (100 / (window.innerWidth < 768 ? 2 : 5))
                }%)`,
              }}
            >
              {trendingItems.map((item, i) => {
                const imageUrl =
                  item.imageUrl && item.imageUrl.startsWith("http")
                    ? item.imageUrl
                    : paracetemol;

                return (
                  <div
                    key={i}
                    className="min-w-[50%] sm:min-w-[33.33%] md:min-w-[20%] px-2"
                  >
                    <div className="border rounded-2xl p-3 text-center bg-white">
                      <img
                        src={imageUrl}
                        alt={item.name}
                        className="w-full h-24 object-contain mb-3"
                      />
                      <h3 className="font-semibold text-sm mb-2">
                        {item.name || "No Name"}
                      </h3>
                      <Link to={`/product/${item.id}`}>
                        <button className="bg-teal-600 text-white px-3 py-1 rounded-full text-xs">
                          View
                        </button>
                      </Link>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        )}

      </div>
    </div>
  );
}