import banner from "./images/banner.png";

function Hero() {
  return (
    <div className="w-full bg-gradient-to-r from-[#0f2027] via-[#203a43] to-[#2c5364] py-10 md:py-16 px-4 md:px-6">
      
      <div className="max-w-7xl mx-auto flex flex-col-reverse md:flex-row items-center gap-8 md:gap-0">

        {/* LEFT TEXT */}
        <div className="w-full md:w-1/2 text-white text-center md:text-left">
          
          <p className="inline-block bg-teal-500/20 text-teal-300 px-4 py-1 rounded-full text-xs md:text-sm mb-4">
            Trusted Health Care
          </p>

          <h1 className="text-2xl sm:text-3xl md:text-5xl font-bold leading-tight">
            <span className="text-teal-400">Reliable Parasite Care</span>
          </h1>

          <p className="mt-4 text-gray-300 text-sm md:text-base">
            Discover high-quality treatments designed to support your health
            and wellness with trusted solutions.
          </p>

          <button className="mt-6 bg-teal-500 hover:bg-teal-600 text-white px-5 md:px-6 py-2.5 md:py-3 rounded-lg transition text-sm md:text-base">
            Shop Now →
          </button>
        </div>

        {/* RIGHT IMAGE */}
        <div className="w-full md:w-1/2 flex justify-center">
          <img
            src={banner}
            alt="medicine"
            className="w-[80%] sm:w-[70%] md:w-full object-contain rounded-2xl shadow-2xl"
          />
        </div>

      </div>
    </div>
  );
}

export default Hero;