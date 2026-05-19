import { FaPhoneAlt, FaWhatsapp, FaTelegramPlane } from "react-icons/fa";
import { useState } from "react";
import { HiMenu, HiX } from "react-icons/hi";
import { Link } from "react-router-dom";
import logo from "../images/Parasite Drug Logo.png";

function Navbar() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [searchTerm, setSearchTerm] = useState("");

  const handleSearch = () => {
    if (!searchTerm.trim()) return;
    window.location.href = `/category/${searchTerm}`;
  };

  return (
    <>
      {/* Top Bar */}
      <div className="w-full bg-teal-600 text-white text-xs py-3 px-3 flex justify-between items-center gap-2">
        <p className="truncate">📧 parasitemedicine@gmail.com</p>
        <p className="flex items-center gap-2 whitespace-nowrap">
          <FaPhoneAlt /> +918149260174
        </p>
      </div>

      {/* Header */}
      <div className="w-full bg-white border-b">
        <div className="max-w-7xl mx-auto px-4 py-0 flex items-center justify-between">

          <Link to="/" className="flex items-center flex-shrink-0">
            <img
              src={logo}
              alt="Parasite Medicine Logo"
              className="h-28 w-auto max-w-[500px] object-contain"
            />
          </Link>

          {/* Search */}
          <div className="hidden md:flex flex-1 justify-center px-4">
            <div className="flex w-full max-w-xl border-2 border-teal-500 rounded-lg overflow-hidden">
              <input
                type="text"
                placeholder="Search medicine..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                onKeyDown={(e) => {
                  if (e.key === "Enter") handleSearch();
                }}
                className="w-full px-4 py-2 outline-none"
              />
              <button
                onClick={handleSearch}
                className="bg-teal-600 text-white px-6"
              >
                Search
              </button>
            </div>
          </div>

          {/* Right */}
          <div className="flex items-center gap-5 flex-shrink-0">
            <FaWhatsapp className="text-green-500 text-2xl sm:text-3xl cursor-pointer hover:scale-110 transition" />
            <FaTelegramPlane className="text-blue-400 text-2xl sm:text-3xl cursor-pointer hover:scale-110 transition" />

            <button
              className="md:hidden text-2xl text-teal-600"
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            >
              {mobileMenuOpen ? <HiX /> : <HiMenu />}
            </button>
          </div>
        </div>

        {/* Mobile Search */}
        <div className="md:hidden px-3 pb-3">
          <div className="flex w-full border-2 border-teal-500 rounded-lg overflow-hidden">
            <input
              type="text"
              placeholder="Search..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              onKeyDown={(e) => {
                if (e.key === "Enter") handleSearch();
              }}
              className="w-full px-3 py-2 text-sm outline-none"
            />
            <button
              onClick={handleSearch}
              className="bg-teal-600 text-white px-3 text-sm"
            >
              Search
            </button>
          </div>
        </div>
      </div>

      {/* Desktop Nav */}
      <div className="hidden md:flex w-full bg-[#0b3d4f] text-white justify-center items-center gap-6 py-3 text-sm font-medium flex-wrap">

        <Link to="/" className="hover:text-teal-300">Home</Link>
        <Link to="/about" className="hover:text-teal-300">About Us</Link>

        {/* Parasitic */}
        <div className="relative group">
          <div className="hover:text-teal-300 cursor-pointer py-2">
            Parasitic Infections
          </div>
          <div className="absolute left-0 top-full hidden group-hover:block bg-[#0b3d4f] rounded shadow-lg z-50 min-w-[180px]">
            <Link to="/category/Ivermectin" className="block px-4 py-2 hover:bg-teal-100 hover:text-black">
              Ivermectin
            </Link>
          </div>
        </div>

        {/* Bacterial */}
        <div className="relative group">
          <div className="hover:text-teal-300 cursor-pointer py-2">
            Bacterial Infections
          </div>
          <div className="absolute left-0 top-full hidden group-hover:block bg-[#0b3d4f] rounded shadow-lg z-50 min-w-[180px]">
            <Link to="/category/Amoxycillin" className="block px-4 py-2 hover:bg-teal-100 hover:text-black">Amoxycillin</Link>
            <Link to="/category/Doxycycline" className="block px-4 py-2 hover:bg-teal-100 hover:text-black">Doxycycline</Link>
            <Link to="/category/Cephalexin" className="block px-4 py-2 hover:bg-teal-100 hover:text-black">Cephalexin</Link>
            <Link to="/category/Azithromycin" className="block px-4 py-2 hover:bg-teal-100 hover:text-black">Azithromycin</Link>
          </div>
        </div>

        {/* Anti Worms */}
        <div className="relative group">
          <div className="hover:text-teal-300 cursor-pointer py-2">
            Anti Worms
          </div>
          <div className="absolute left-0 top-full hidden group-hover:block bg-[#0b3d4f] rounded shadow-lg z-50 min-w-[180px]">
            <Link to="/category/Fenbendazole" className="block px-4 py-2 hover:bg-teal-100 hover:text-black">Fenbendazole</Link>
            <Link to="/category/Albendazole" className="block px-4 py-2 hover:bg-teal-100 hover:text-black">Albendazole</Link>
            <Link to="/category/Mebendazole" className="block px-4 py-2 hover:bg-teal-100 hover:text-black">Mebendazole</Link>
          </div>
        </div>

        {/* Others */}
        <div className="relative group">
          <div className="hover:text-teal-300 cursor-pointer py-2">
            Others
          </div>

          <div className="absolute left-0 top-full hidden group-hover:block bg-[#0b3d4f] rounded-xl shadow-lg z-50 min-w-[240px] py-2">

            <Link to="/category/Muscle-Spasm" className="block px-5 py-3 hover:bg-teal-100 hover:text-black">
              Muscle Spasm
            </Link>

            {/* Skin Care */}
            <div className="relative group/sub">
              <div className="flex justify-between items-center px-5 py-3 cursor-pointer hover:bg-teal-100 hover:text-black">
                Skin Care <span>›</span>
              </div>
              <div className="absolute left-full top-0 hidden group-hover/sub:block bg-[#0b3d4f] rounded-xl shadow-lg min-w-[200px]">
                <Link to="/category/Isotretinoin" className="block px-4 py-2 hover:bg-teal-100 hover:text-black">Isotretinoin</Link>
                <Link to="/category/Tretinoin" className="block px-4 py-2 hover:bg-teal-100 hover:text-black">Tretinoin</Link>
              </div>
            </div>

          <div className="relative group/sub">
              <div className="flex justify-between items-center px-5 py-3 cursor-pointer hover:bg-teal-100 hover:text-black">
                Hair Care <span>›</span>
              </div>
              <div className="absolute left-full top-0 hidden group-hover/sub:block bg-[#0b3d4f] rounded-xl shadow-lg min-w-[200px]">
                <Link to="/category/Minoxidil Solution" className="block px-4 py-2 hover:bg-teal-100 hover:text-black">Minoxidil Solution</Link>
                <Link to="/category/Minoxidil Tablets" className="block px-4 py-2 hover:bg-teal-100 hover:text-black">Minoxidil Tablets</Link>
                <Link to="/category/Dutasteride" className="block px-4 py-2 hover:bg-teal-100 hover:text-black">Dutasteride</Link>
                <Link to="/category/Finasteride" className="block px-4 py-2 hover:bg-teal-100 hover:text-black">Finasteride</Link>
              </div>
            </div>

            <Link to="/category/Hypertension" className="block px-5 py-3 hover:bg-teal-100 hover:text-black">
              Hypertension
            </Link>

            {/* Breast Cancer */}
<div className="relative group/sub">
  <div className="flex justify-between items-center px-5 py-3 cursor-pointer hover:bg-teal-100 hover:text-black">
    Breast Cancer <span>›</span>
  </div>

  <div className="absolute left-full top-0 hidden group-hover/sub:block bg-[#0b3d4f] rounded-xl shadow-lg min-w-[200px]">
    <Link
      to="/category/Letrozole"
      className="block px-4 py-3 hover:bg-teal-100 hover:text-black"
    >
      Letrozole
    </Link>

    <Link
      to="/category/Xmalons"
      className="block px-4 py-3 hover:bg-teal-100 hover:text-black"
    >
      Xmalons
    </Link>
  </div>
</div>

            <Link to="/category/Hyperprolactinemia" className="block px-5 py-3 hover:bg-teal-100 hover:text-black">
              Hyperprolactinemia
            </Link>

          </div>
        </div>

        <Link to="/blogs" className="hover:text-teal-300">Blogs</Link>
      </div>

      {/* Mobile Drawer */}
      <div
        className={`fixed top-0 left-0 h-full w-[75%] max-w-[280px] bg-[#0b3d4f] text-white transform ${
          mobileMenuOpen ? "translate-x-0" : "-translate-x-full"
        } transition duration-300 z-50`}
      >
        <div className="flex justify-between items-center px-4 py-4 border-b border-teal-700">
          <h2 className="text-lg font-semibold">Menu</h2>
          <HiX
            onClick={() => setMobileMenuOpen(false)}
            className="text-2xl cursor-pointer"
          />
        </div>

        <Link to="/" className="block px-4 py-3 border-b border-teal-700">Home</Link>
        <Link to="/about" className="block px-4 py-3 border-b border-teal-700">About</Link>
        <Link to="/blogs" className="block px-4 py-3 border-b border-teal-700">Blogs</Link>
      </div>

      {mobileMenuOpen && (
        <div
          className="fixed inset-0 bg-black/40 z-40"
          onClick={() => setMobileMenuOpen(false)}
        />
      )}
    </>
  );
}

export default Navbar;