import { useParams, useNavigate } from "react-router-dom";
import { useEffect, useState } from "react";
import { supabase } from "./supabase";

export default function MedicineDetail() {
  const { name } = useParams();
  const navigate = useNavigate();
  const [products, setProducts] = useState([]);

  useEffect(() => {
    fetchProducts();
  }, [name]);

  async function fetchProducts() {
    const { data, error } = await supabase
      .from("products")
      .select("*")
      .ilike("category", name); // 🔥 FILTER

    if (error) {
      console.log("❌ Error:", error);
    } else {
      setProducts(data);
    }
  }

  return (
    <div className="bg-white min-h-screen px-4 py-8 max-w-6xl mx-auto">

      <button
        onClick={() => navigate(-1)}
        className="mb-6 text-sm text-blue-600"
      >
        ← Back
      </button>

      <h1 className="text-2xl font-bold text-center mb-6">
        {name}
      </h1>

      {products.length === 0 ? (
        <p className="text-center text-gray-500">
          No products found
        </p>
      ) : (
        <div className="grid grid-cols-2 md:grid-cols-4 gap-6">

          {products.map((item) => (
            <div
              key={item.id}
              className="border rounded-xl p-4 text-center shadow-sm"
            >

              <img
                src={item.image}
                alt={item.name}
                className="w-full h-32 object-contain mb-3"
              />

              <h3 className="font-semibold text-sm mb-2">
                {item.name}
              </h3>

              <p className="text-xs text-gray-500 mb-3">
                {item.description}
              </p>

              <button className="bg-teal-600 text-white px-3 py-1 rounded-full text-xs">
                Buy Now
              </button>

            </div>
          ))}

        </div>
      )}

    </div>
  );
}