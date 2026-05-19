import React, { useState, useMemo, useEffect } from "react";
import Header from "../components/header";
import { FiPlus, FiEdit, FiTrash2, FiSearch } from "react-icons/fi";
import { useNavigate } from "react-router-dom";
import { useProducts } from "../context/ProductContext";
import { supabase } from "../../SupabaseClient";

const ProductDashboard = () => {
  const { products, deleteProduct, setProducts } = useProducts();

  const [searchTerm, setSearchTerm] = useState("");
  const navigate = useNavigate();
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    // fetch products from Supabase on mount
    const fetchProducts = async () => {
      setLoading(true);
      try {
        const { data, error } = await supabase
          .from("products")
          .select("*")
          .order("created_at", { ascending: false });

        if (error) {
          console.error("Error fetching products:", error);
          setLoading(false);
          return;
        }

        const mapped = (data || []).map((r) => ({
          id: r.id,
          name: r.name || "",
          category: r.category,
          description: r.description,
          content: r.content || "",
          // handle different possible column names for side effects
          sideEffects: r.sideEffect,
          image: r.imageUrl || null,
          stock: r.stock ?? true,
        }));

        setProducts(mapped);
      } catch (e) {
        console.error("Unexpected error fetching products:", e);
      } finally {
        setLoading(false);
      }
    };

    fetchProducts();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

 const filteredProducts = useMemo(() => {
  if (!searchTerm) return products ?? [];

  const term = searchTerm.toLowerCase();

  return (products ?? []).filter((p) => {
    const name = (p?.name || "").toLowerCase();
    const content = (p?.content || "").toLowerCase();
    return name.includes(term) || content.includes(term);
  });
}, [searchTerm, products]);


  const handleDelete = (id) => {
    if (!window.confirm("Are you sure you want to delete this product?")) return;

    // delete from Supabase then remove locally
    (async () => {
      try {
        const { error } = await supabase.from("products").delete().eq("id", id);
        if (error) {
          console.error("Supabase delete error:", error);
          alert("Failed to delete product: " + (error.message || JSON.stringify(error)));
          return;
        }

        deleteProduct(id);
      } catch (e) {
        console.error(e);
        alert("Unexpected error deleting product");
      }
    })();
  };

  const handleEdit = (product) => {
    // pass the same mapped product shape to the AddProduct page
    navigate("/addproduct", { state: { product } });
  };

  const handleAdd = () => {
    navigate("/addproduct");
  };


  return (
    <div className="min-h-screen bg-gray-100">
      <Header />
      <div className="p-6 md:p-10">
        <div className="mb-8">
          <h1 className="text-3xl font-extrabold text-gray-800 tracking-tight">
            📦 Product Dashboard
          </h1>
          <p className="text-gray-500 mt-1">
            Manage all products from one place.
          </p>
        </div>

        {/* Search + Add */}
        <div className="flex flex-col md:flex-row md:justify-between md:items-center gap-4 mb-6">
          <div className="relative w-full md:w-96">
            <FiSearch className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400 text-xl" />
            <input
              type="text"
              placeholder="Search products by name or content..."
              className="w-full pl-12 pr-4 py-3 rounded-xl border border-gray-300 bg-white shadow-sm focus:ring-2 focus:ring-teal-500 outline-none transition"
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
            />
          </div>

          <button
            onClick={handleAdd}
            className="flex items-center justify-center gap-2 px-5 py-3 rounded-xl bg-teal-600 text-white font-semibold shadow-md hover:bg-teal-700 active:scale-95 transition"
          >
            <FiPlus className="text-xl" />
            Add New Product
          </button>
        </div>

        {/* Table for medium+ screens */}
        <div className="hidden md:block bg-white rounded-xl shadow-lg overflow-x-auto border border-gray-200">
          <table className="min-w-full divide-y divide-gray-200">
            <thead className="bg-gray-100">
              <tr>
                <th className="px-6 py-3 text-left text-xs font-semibold text-gray-600 uppercase tracking-wide">
                  Image
                </th>
                <th className="px-6 py-3 text-left text-xs font-semibold text-gray-600 uppercase tracking-wide">
                  Name
                </th>
                <th className="px-6 py-3 text-left text-xs font-semibold text-gray-600 uppercase tracking-wide">
                  Category
                </th>
                <th className="px-6 py-3 text-left text-xs font-semibold text-gray-600 uppercase tracking-wide">
                  Availability
                </th>
                <th className="px-6 py-3 text-left text-xs font-semibold text-gray-600 uppercase tracking-wide">
                  Description
                </th>
                <th className="px-6 py-3 text-left text-xs font-semibold text-gray-600 uppercase tracking-wide">
                  Content
                </th>
                <th className="px-6 py-3 text-left text-xs font-semibold text-gray-600 uppercase tracking-wide">
                  Side Effects
                </th>
               
                <th className="px-6 py-3 text-right text-xs  font-semibold text-gray-600 uppercase tracking-wide">
                  Actions
                </th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-100">
              {filteredProducts.length > 0 ? (
                filteredProducts.map((p) => (
                  <tr key={p.id} className="hover:bg-teal-50 transition">
                    <td className="px-6 py-4 flex items-center gap-3">
                      <img
                        src={p.image}
                        alt={p.name}
                        className="w-20 h-20 object-cover rounded-lg border border-gray-200"
                      />
                    </td>
                    <td className="px-6 py-4 text-sm font-medium text-gray-900">
                      {p.name}
                    </td>
                    <td className="px-6 py-4 text-sm text-gray-900">
                      {p.category}
                    </td>
                    <td className="px-6 py-4 text-sm text-gray-900">
                      {p.stock ? "In stock" : "Out of stock"}
                    </td>
                    <td className="px-6 py-4 text-sm text-gray-900">
                      {p.description}
                    </td>
                    <td className="px-6 py-4 text-sm text-gray-900">
                      {p.content}
                    </td>
                    <td className="px-6 py-4 text-sm text-gray-900">
                      {p.sideEffects}
                    </td>
                    
                    <td className="px-6 py-4 text-right flex justify-end gap-2">
                      <button
                        onClick={() => handleEdit(p)}
                        className="text-indigo-600 hover:text-indigo-900 flex items-center gap-1
                        border border-indigo-600 px-3 py-1 rounded-lg hover:bg-indigo-50 transition"
                      >
                        <FiEdit /> Edit
                      </button>
                    <button
  onClick={() => handleDelete(p.id)}
  className="text-red-600 hover:text-red-900 flex items-center gap-1 
             border border-red-600 px-3 py-1 rounded-lg hover:bg-red-50 transition"
>
  <FiTrash2 /> Delete
</button>

                    </td>
                  </tr>
                ))
              ) : (
                <tr>
                  <td
                    colSpan="9"
                    className="py-10 text-center text-gray-500 italic"
                  >
                    No products found
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>

        {/* Card view for small screens */}
        <div className="md:hidden flex flex-col gap-4">
          {filteredProducts.length > 0 ? (
            filteredProducts.map((p) => (
              <div
                key={p.id}
                className="bg-white rounded-xl shadow p-4 flex flex-col sm:flex-row sm:items-center gap-4"
              >
                <img
                  src={p.image}
                  alt={p.name}
                  className="w-20 h-20 object-cover rounded-lg border border-gray-200"
                />
                <div className="flex-1">
                  <h2 className="text-lg font-semibold text-gray-800">
                    {p.name}
                  </h2>
                  <p className="text-gray-600 text-sm">
                    {p.category} | {p.stock ? "In stock" : "Out of stock"}
                  </p>
                  <p className="text-gray-700 text-sm mt-1">{p.description}</p>
                  <p className="text-gray-500 text-sm mt-1">
                    <strong>Content:</strong> {p.content}
                  </p>
                  <p className="text-gray-500 text-sm">
                    <strong>Side Effects:</strong> {p.sideEffects}
                  </p>
                 
                </div>
                <div className="flex gap-2 mt-2 sm:mt-0">
                  <button
                    onClick={() => handleEdit(p)}
                    className="text-indigo-600 hover:text-indigo-900 flex items-center gap-1
                    border border-indigo-600 px-3 py-1 rounded-lg hover:bg-indigo-50 transition"
                  >
                    <FiEdit /> Edit
                  </button>
                  <button
                    onClick={() => handleDelete(p.id)}
                    className="text-red-600 hover:text-red-900 flex items-center gap-1 
                    border border-red-600 px-3 py-1 rounded-lg hover:bg-red-50 transition"
                  >
                    <FiTrash2 /> Delete
                  </button>
                </div>
              </div>
            ))
          ) : (
            <p className="text-center text-gray-500 italic py-10">
              No products found
            </p>
          )}
        </div>
      </div>
    </div>
  );
};

export default ProductDashboard;
