import { BrowserRouter as Router, Routes, Route, useLocation } from "react-router-dom";
import { useEffect } from "react";
import { supabase } from "./supabase";

import Navbar from "./components/Navbar";
import Hero from "./Hero";
import Features from "./Features";
import Product from "./Product";
import About from "./About";
import AboutPg from "./AboutPg";
import Footer from "./components/Footer";
import Blogs from "./Blogs";
import ScrollToTop from "./components/ScrollToTop";
import ProductDetails from "./ProductDetailsPage";
import FAQ from "./FAQ";

// 🔥 Medicine Detail Page
import MedicineDetail from "./CategoryPage"

// ✅ Admin imports (from copied admin folder)
import Login from "./admin/pages/login";
import Dashboard from "./admin/pages/Dashboard";
import AddProduct from "./admin/components/AddProduct";
import ProtectedRoute from "./admin/components/ProtectedRoute";
import { ProductProvider } from "./admin/context/ProductContext";

// 🔹 Home Page Layout
function Home() {
  return (
    <>
      <Hero />
      <About />
      <Features />
      <Product />
    </>
  );
}

// 🔥 Layout control
function Layout() {
  const location = useLocation();

  const hidePrefixes = ["/login", "/dashboard", "/admin", "/addproduct"];
  const hideLayout = hidePrefixes.some(
    (p) => location.pathname === p || location.pathname.startsWith(p + "/")
  );

  // 🔥 SUPABASE FETCH
  useEffect(() => {
    getData();
  }, []);

  async function getData() {
    const { data, error } = await supabase.from("products").select("*");

    if (error) {
      console.log("❌ Error:", error);
    } else {
      console.log("✅ Data:", data);
    }
  }

  return (
    <>
      <ScrollToTop />

      {!hideLayout && <Navbar />}

      <Routes>
        {/* Home */}
        <Route path="/" element={<Home />} />

        {/* Blogs */}
        <Route path="/blogs" element={<Blogs />} />

        {/* Product Details */}
        <Route path="/product/:id" element={<ProductDetails />} />

        {/* About */}
        <Route path="/about" element={<AboutPg />} />

        {/* FAQ */}
        <Route path="/faq" element={<FAQ />} />

        

        {/* 🔥 Dynamic Medicine Page */}
        <Route path="/category/:name" element={<MedicineDetail />} />

        {/* 🔐 Admin Login */}
        <Route path="/login" element={<Login />} />

        {/* 🔒 Dashboard */}
        <Route
          path="/dashboard"
          element={
            <ProtectedRoute>
              <Dashboard />
            </ProtectedRoute>
          }
        />

        {/* ➕ Add Product */}
        <Route
          path="/addproduct"
          element={
            <ProtectedRoute>
              <AddProduct />
            </ProtectedRoute>
          }
        />
      </Routes>

      {!hideLayout && <Footer />}
    </>
  );
}

function App() {
  return (
    <Router>
      <ProductProvider>
        <Layout />
      </ProductProvider>
    </Router>
  );
}

export default App;