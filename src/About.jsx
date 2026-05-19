import aboutImg from "./images/home-about.jpg";
import { Link } from "react-router-dom"; // ✅ ADD THIS

export default function About() {
  return (
    <div className="bg-white py-14 px-6">

      {/* 🔹 Container */}
      <div className="max-w-6xl mx-auto flex flex-col md:flex-row items-center gap-10">

        {/* 🔹 Left Side (Text) */}
        <div className="md:w-1/2">
          <h2 className="text-3xl font-bold text-[#1a1a4b] mb-6">
            About Us
          </h2>

          <p className="text-gray-600 mb-4 leading-relaxed">
            We are a trusted medical exporter delivering high-quality medicines worldwide with commitment and transparency.
          </p>

          <p className="text-gray-600 mb-4 leading-relaxed">
            We are a global pharmaceutical sourcing and distribution company supplying high-quality generic medicines, specialty drugs, wellness products, and healthcare solutions.
          </p>

          <p className="text-gray-600 mb-4 leading-relaxed">
            Our team ensures verified sourcing, fast dispatch, secure packaging, and reliable worldwide delivery.
          </p>

          <p className="text-gray-700 font-medium mb-6">
            Trusted by thousands of customers, we focus on affordability, authenticity, and superior service.
          </p>

          {/* ✅ BUTTON FIXED */}
          <Link
            to="/about"
            className="bg-teal-600 text-white px-6 py-2 rounded-full hover:bg-teal-700 transition inline-block"
          >
            Learn More
          </Link>
        </div>

        {/* 🔹 Right Side (Image) */}
        <div className="md:w-1/2">
          <img
            src={aboutImg}
            alt="About Us"
            className="w-full h-[350px] object-cover rounded-lg shadow-md"
          />
        </div>

      </div>

    </div>
  );
}