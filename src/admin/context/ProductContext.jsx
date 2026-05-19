import { createContext, useContext, useState } from "react";

const ProductContext = createContext();

export const ProductProvider = ({ children }) => {
  const [products, setProducts] = useState([]);

  // Add Product
  const addProduct = (newProduct) => {
    const id = newProduct && newProduct.id ? newProduct.id : Date.now();
    setProducts((prev) => [
      ...prev,
      { ...newProduct, id }
    ]);
  };

  // Update Product
  const updateProduct = (updatedProduct) => {
    setProducts((prev) =>
      prev.map((p) => (p.id === updatedProduct.id ? updatedProduct : p))
    );
  };

  // ❗ Delete Product (Fix)
  const deleteProduct = (id) => {
    setProducts((prev) => prev.filter((p) => p.id !== id));
  };

  return (
  <ProductContext.Provider
    value={{ products, setProducts, addProduct, updateProduct, deleteProduct }}
  >
    {children}
  </ProductContext.Provider>
);

};

export const useProducts = () => useContext(ProductContext);
