import React, { useState, useEffect } from "react";
import { useLocation, useNavigate } from "react-router-dom";
import Header from "../components/header";

import { useProducts } from "../context/ProductContext";
import { supabase } from "../../SupabaseClient";
import { categories } from "../../data/categories"; 

const AddProduct = () => {
  const { products, setProducts } = useProducts();
  const { deleteProduct, addProduct, updateProduct } = useProducts();

  const handleDelete = (id) => {
    if (window.confirm("Are you sure you want to delete this product?")) {
      deleteProduct(id);
    }
  };

  const navigate = useNavigate();
  const location = useLocation();

  const productToEdit = location.state?.product;

  const [productData, setProductData] = useState({
    name: "",
    category: "",
    stock: true,
    description: "",
    content: "",
    sideEffects: "",
    image: null,
    imageFile: null,
  });

  useEffect(() => {
    if (productToEdit) {
      setProductData({
        name: productToEdit.name || "",
        category: productToEdit.category || "",
        stock: productToEdit.stock ?? true,
        description: productToEdit.description || "",
        content: productToEdit.content || "",
        sideEffects: productToEdit.sideEffects || "",
        image: productToEdit.image || null,
      });
    }
  }, [productToEdit]);

  const handleChange = (e) => {
    const { name, type, files, value, checked } = e.target;
    if (type === "file" && files[0]) {
      setProductData({
        ...productData,
        image: URL.createObjectURL(files[0]),
        imageFile: files[0],
      });
    } else if (type === "checkbox") {
      setProductData({ ...productData, [name]: checked });
    } else {
      setProductData({ ...productData, [name]: value });
    }
  };

  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);

    try {
      let imageUrl = productData.image || null;

      // ⬅ Upload new image if selected
      if (productData.imageFile) {
        const file = productData.imageFile;
        const fileName = `${Date.now()}_${file.name}`;

        const { data: uploadData, error: uploadError } = await supabase.storage
          .from("product-images")
          .upload(fileName, file);

        if (uploadError) throw uploadError;

        const publicUrlRes = supabase.storage
          .from("product-images")
          .getPublicUrl(fileName);

        imageUrl = publicUrlRes?.data?.publicUrl || null;
      }

      // 🔥 Prepare data for DB
      const payload = {
        name: productData.name,
        category: productData.category, // slug
        description: productData.description || null,
        content: productData.content || null,
        imageUrl: imageUrl,
        stock: productData.stock,
        sideEffect: productData.sideEffects || null,
      };


      // UPDATE PRODUCT
      if (productToEdit && productToEdit.id) {
        const { data, error } = await supabase
          .from("products")
          .update(payload)
          .eq("id", productToEdit.id)
          .select();

        if (error) throw error;

        updateProduct({ ...data[0] });
        alert("Product updated!");
      }

      // ADD PRODUCT
      else {
        const { data, error } = await supabase
          .from("products")
          .insert([payload])
          .select();

        if (error) throw error;

        addProduct(data[0]);
        alert("Product added!");
      }

      navigate("/dashboard");
    } catch (err) {
      console.error(err);
      alert("Error saving product: " + err.message);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-gray-50">
      <Header />

      <div className="p-6 md:p-10 max-w-7xl mx-auto">

        {/* Back Button */}
        <button
          type="button"
          onClick={() => navigate("/dashboard")}
          className="flex items-center gap-2 px-4 py-2 bg-teal-600 text-white rounded-xl shadow-md hover:bg-teal-700 transition mb-6"
        >
          ← Back
        </button>

        <h1 className="text-2xl md:text-3xl font-bold text-gray-800 mb-8 border-b pb-3">
          {productToEdit ? "✏️ Edit Product" : "➕ Add New Product"}
        </h1>

        <form
          onSubmit={handleSubmit}
          className="bg-white shadow-lg rounded-2xl p-6 md:p-10 space-y-8"
        >
          {/* INPUT GRID */}
          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-6">

            {/* Product Name */}
            <div>
              <label className="font-semibold text-gray-700 mb-1 block">Product Name</label>
              <input
                type="text"
                name="name"
                value={productData.name}
                onChange={handleChange}
                placeholder="Enter product name"
                className="w-full p-3 border bg-white border-gray-300 rounded-xl focus:ring-2 focus:ring-teal-500 shadow-sm"
                required
              />
            </div>

            {/* Category */}
            <div>
              <label className="font-semibold text-gray-700 mb-1 block">Category</label>
              <select
                name="category"
                value={productData.category}
                onChange={handleChange}
                className="w-full p-3 border bg-white border-gray-300 rounded-xl focus:ring-2 focus:ring-teal-500 shadow-sm"
                required
              >
                <option value="">Select Category</option>

                {/* 🔥 Load categories from shared categories.js */}
                {categories.map((cat) => (
                  <option key={cat.slug} value={cat.slug}>
                    {cat.name}
                  </option>
                ))}
              </select>
            </div>

            {/* Image */}
            <div>
              <label className="font-semibold text-gray-700 mb-1 block">Product Image</label>
              <input
                type="file"
                name="image"
                onChange={handleChange}
                className="w-full p-2 border bg-white border-gray-300 rounded-xl shadow-sm"
              />
              {productData.image && (
                <img
                  src={productData.image}
                  alt="Preview"
                  className="mt-3 w-32 h-32 object-cover bg-white rounded-xl border shadow-sm"
                />
              )}
            </div>

          </div>

          {/* TEXTAREAS */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">

            <div>
              <label className="font-semibold text-gray-700 mb-1 block">Description</label>
              <textarea
                name="description"
                value={productData.description}
                onChange={handleChange}
                rows="3"
                className="w-full p-3 border bg-white rounded-xl focus:ring-2 focus:ring-teal-500 shadow-sm"
              ></textarea>
            </div>

            <div>
              <label className="font-semibold text-gray-700 mb-1 block">Content</label>
              <textarea
                name="content"
                value={productData.content}
                onChange={handleChange}
                rows="3"
                className="w-full p-3 border bg-white rounded-xl focus:ring-2 focus:ring-teal-500 shadow-sm"
              ></textarea>
            </div>

            <div>
              <label className="font-semibold text-gray-700 mb-1 block">Side Effects</label>
              <textarea
                name="sideEffects"
                value={productData.sideEffects}
                onChange={handleChange}
                rows="3"
                className="w-full p-3 border bg-white rounded-xl focus:ring-2 focus:ring-teal-500 shadow-sm"
              ></textarea>
            </div>

          </div>

          {/* STOCK */}
          <div className="flex items-center gap-3 mt-2">
            <input
              type="checkbox"
              name="stock"
              checked={productData.stock}
              onChange={handleChange}
              className="w-6 h-6 accent-teal-600"
            />
            <label className="font-medium text-gray-700">Available in stock</label>
          </div>

          {/* SUBMIT BUTTON */}
          <button
            type="submit"
            disabled={loading}
            className={`w-full py-3 text-white font-semibold rounded-2xl shadow-md text-lg transition ${
              loading
                ? "bg-gray-400 cursor-not-allowed"
                : "bg-teal-600 hover:bg-teal-700"
            }`}
          >
            {loading ? "Saving..." : productToEdit ? "Update Product" : "Add Product"}
          </button>

        </form>
      </div>
    </div>
  );
};

export default AddProduct;
