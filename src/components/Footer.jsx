import { FaWhatsapp } from "react-icons/fa";
import { Link } from "react-router-dom";

export default function Footer() {
  return (
    <footer className="bg-[#0b3d59] text-white px-6 md:px-16 py-12">
      <div className="flex flex-col md:flex-row justify-between gap-10">

        {/* Logo + Info */}
        <div className="flex-1 min-w-[250px]">
          <h2 className="text-2xl font-semibold mb-4 text-white">
            Parasite Medicine
          </h2>

          <p className="text-sm leading-7 text-gray-200">
            We are a trusted medical exporter delivering high-quality medicines worldwide with commitment and transparency.
          </p>
        </div>

        {/* Information */}
        <div className="flex-1 min-w-[200px]">
          <h3 className="text-lg font-semibold mb-4">Information</h3>

          <ul className="space-y-2 text-gray-200 text-sm">
            <li>
              <Link to="/blogs" className="hover:text-teal-400 transition">
                Blogs
              </Link>
            </li>

            <li>
              <Link to="/about" className="hover:text-teal-400 transition">
                About Us
              </Link>
            </li>

            <li>
              <Link to="/FAQ" className="hover:text-teal-400 transition">
                FAQ
              </Link>
            </li>

            <li>
              <Link to="/Contact" className="hover:text-teal-400 transition">
                Contact Us
              </Link>
            </li>

            <li>
              
            </li>
          </ul>
        </div>

        {/* Contact */}
        <div className="flex-1 min-w-[250px]">
          <h3 className="text-lg font-semibold mb-4">Contact</h3>

          <div className="space-y-3 text-sm text-gray-200">
            <p className="flex items-center gap-2">
              📞 <span>+91 8149260174</span>
            </p>

            <p className="flex items-center gap-2">
              ✉️ <span>parasitemedicine@gmail.com</span>
            </p>

            {/* WhatsApp */}
            <a
              href="https://wa.me/918149260174"
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-2 hover:text-green-400 transition"
            >
              <FaWhatsapp className="text-green-400 text-lg" />
              <span>WhatsApp to Order</span>
            </a>
          </div>

          {/* Footer Bottom */}
          <div className="border-t border-white/10 mt-12 pt-6 flex justify-center items-center">
            <p className="text-sm text-gray-400 text-center">
              © 2026 SaturnX Digital Solution. All rights reserved.
            </p>
          </div>
        </div>

      </div>
    </footer>
  );
}