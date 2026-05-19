import { useNavigate } from "react-router-dom";
import { useState, useEffect } from "react";
import AddProduct from "./AddProduct";
import { supabase } from "./supabase";

export default function Dashboard() {
  const navigate = useNavigate();

  const [showModal, setShowModal] = useState(false);
  const [products, setProducts] = useState([]);

  useEffect(() => {
    fetchProducts();
  }, []);

  async function fetchProducts() {
    const { data, error } = await supabase
      .from("products")
      .select("*");

    if (error) {
      console.log("❌ Error:", error);
    } else {
      setProducts(data);
    }
  }

  const handleAddProduct = async (newProduct) => {
  console.log("🔥 New Product:", newProduct);

  const { error } = await supabase
    .from("products")
    .insert([newProduct]);

  if (error) {
    console.log("❌ Insert Error:", error);
  } else {
    fetchProducts();
    setShowModal(false);

    // 🔥 AUTO REDIRECT TO CATEGORY PAGE
    navigate(`/medicine/${newProduct.category}`);
  }
};

  const handleDelete = async (id) => {
    const { error } = await supabase
      .from("products")
      .delete()
      .eq("id", id);

    if (error) {
      console.log("❌ Delete Error:", error);
    } else {
      fetchProducts();
    }
  };

  const handleLogout = () => {
    localStorage.removeItem("admin");
    navigate("/admin");
  };

  return (
    <div className="min-h-screen bg-[#f6fbfa]">

      {/* HEADER */}
      <div className="flex justify-between items-center px-8 py-5 bg-white shadow-sm border-b">
        <h1 className="text-2xl font-bold text-gray-800">Admin Panel</h1>

        <div className="flex items-center gap-4">
          <div className="text-right">
            <p className="font-semibold text-gray-800">Admin</p>
            <p className="text-sm text-gray-500">Online</p>
          </div>

          <button
            onClick={handleLogout}
            className="bg-red-500 hover:bg-red-600 px-4 py-2 rounded-lg text-white shadow"
          >
            Logout
          </button>
        </div>
      </div>

      {/* CONTENT */}
      <div className="p-8">

        {/* TITLE */}
        <div className="mb-6">
          <h2 className="text-3xl font-bold text-teal-700">
            📦 Product Dashboard
          </h2>
          <p className="text-gray-500 mt-1">
            Manage all products from one place.
          </p>
        </div>

        {/* SEARCH + BUTTON */}
        <div className="flex justify-between items-center mb-6">

          <div className="w-[350px] relative">
            <input
              type="text"
              placeholder="Search products..."
              className="w-full px-4 py-2 pl-10 border border-teal-200 rounded-lg shadow-sm focus:outline-none focus:ring-2 focus:ring-teal-500"
            />
            <span className="absolute left-3 top-2.5 text-gray-400">
              🔍
            </span>
          </div>

          <button
            onClick={() => setShowModal(true)}
            className="bg-teal-600 hover:bg-teal-700 text-white px-6 py-2 rounded-lg shadow-md"
          >
            + Add New Product
          </button>

        </div>

        {/* TABLE */}
        <div className="bg-white rounded-xl shadow border border-gray-100 overflow-hidden">

          <table className="w-full text-sm">

            {/* HEADER */}
            <thead className="bg-gray-50 text-gray-600 uppercase text-xs">
              <tr>
                <th className="p-4 text-left">Image</th>
                <th className="p-4 text-left">Name</th>
                <th className="p-4 text-left">Category</th>
                <th className="p-4 text-left">Availability</th>
                <th className="p-4 text-left">Description</th>
                <th className="p-4 text-left">Actions</th>
              </tr>
            </thead>

            {/* BODY */}
            <tbody>
              {products.map((item) => (
                <tr key={item.id} className="border-t hover:bg-gray-50 transition">

                  {/* IMAGE */}
                  <td className="p-4">
                    <img
                      src={item.image || "https://via.placeholder.com/50"}
                      alt={item.name}
                      className="w-12 h-12 object-cover rounded-lg border"
                    />
                  </td>

                  {/* NAME */}
                  <td className="p-4 font-medium text-gray-800">
                    {item.name}
                  </td>

                  {/* CATEGORY */}
                  <td className="p-4 text-gray-600">
                    {item.category}
                  </td>

                  {/* AVAILABILITY */}
                  <td className="p-4">
                    <span
                      className={`px-2 py-1 text-xs rounded-full ${
                        item.availability === "In stock"
                          ? "bg-green-100 text-green-600"
                          : "bg-red-100 text-red-500"
                      }`}
                    >
                      {item.availability}
                    </span>
                  </td>

                  {/* DESCRIPTION */}
                  <td className="p-4 text-gray-500 max-w-[200px] truncate">
                    {item.description || "-"}
                  </td>

                  {/* ACTIONS */}
                  <td className="p-4 flex gap-2">
                    <button className="border border-teal-500 text-teal-600 px-3 py-1 rounded-lg hover:bg-teal-50">
                      Edit
                    </button>

                    <button
                      onClick={() => handleDelete(item.id)}
                      className="border border-red-500 text-red-500 px-3 py-1 rounded-lg hover:bg-red-50"
                    >
                      Delete
                    </button>
                  </td>

                </tr>
              ))}
            </tbody>

          </table>
        </div>

      </div>

      {/* MODAL */}
      {showModal && (
        <AddProduct
          onClose={() => setShowModal(false)}
          onAdd={handleAddProduct}
        />
      )}

    </div>
  );
}