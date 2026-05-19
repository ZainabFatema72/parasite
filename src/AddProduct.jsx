import { useState } from "react";

export default function AddProduct({ onClose, onAdd }) {
  const [form, setForm] = useState({
    name: "",
    category: "",
    availability: "",
    description: "",
    image: "",
  });

  const handleChange = (e) => {
    setForm({
      ...form,
      [e.target.name]: e.target.value,
    });
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    if (!form.name || !form.category) {
      alert("Please fill required fields");
      return;
    }

    onAdd(form);

    setForm({
      name: "",
      category: "",
      availability: "",
      description: "",
      image: "",
    });

    onClose();
  };

  return (
    <div className="fixed inset-0 bg-black/40 flex items-center justify-center">
      <div className="bg-white p-6 rounded-xl w-[400px]">
        <h2 className="text-xl font-bold mb-4">Add New Product</h2>

        <form onSubmit={handleSubmit} className="flex flex-col gap-3">

          {/* NAME */}
          <input
            name="name"
            placeholder="Product Name"
            value={form.name}
            onChange={handleChange}
            className="w-full p-2 border rounded"
          />

          {/* 🔥 CATEGORY DROPDOWN (UPDATED) */}
          <select
            name="category"
            value={form.category}
            onChange={handleChange}
            className="w-full p-2 border rounded"
          >
            <option value="">Select Category</option>
            <option value="Ivermectin">Ivermectin</option>
            <option value="Albendazole">Albendazole</option>
            <option value="Doxycycline">Doxycycline</option>
            <option value="Amoxycillin">Amoxycillin</option>
            <option value="Azithromycin">Azithromycin</option>
            <option value="Cephalexin">Cephalexin</option>
            <option value="Fenbendazole">Fenbendazole</option>
            <option value="Mebendazole">Mebendazole</option>
          </select>

          {/* AVAILABILITY */}
          <select
            name="availability"
            value={form.availability}
            onChange={handleChange}
            className="w-full p-2 border rounded"
          >
            <option value="">Select Availability</option>
            <option value="In stock">In stock</option>
            <option value="Out of stock">Out of stock</option>
          </select>

          {/* DESCRIPTION */}
          <textarea
            name="description"
            placeholder="Description"
            value={form.description}
            onChange={handleChange}
            className="w-full p-2 border rounded"
          />

          {/* IMAGE */}
          <input
            name="image"
            placeholder="Image URL (https://...)"
            value={form.image}
            onChange={handleChange}
            className="w-full p-2 border rounded"
          />

          <div className="flex justify-end gap-2 mt-2">
            <button
              type="button"
              onClick={onClose}
              className="px-4 py-2 border rounded"
            >
              Cancel
            </button>

            <button
              type="submit"
              className="bg-teal-600 text-white px-4 py-2 rounded"
            >
              Add
            </button>
          </div>

        </form>
      </div>
    </div>
  );
}