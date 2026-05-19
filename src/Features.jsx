import supportIcon from "./images/24-7.png";
import bestIcon from "./images/best-celler.png";
import pharmacyIcon from "./images/pharmacy.png";

export default function Features() {
  return (
    <div className="bg-white py-10 px-6">

      {/* Dark Blue Rounded Bar */}
      <div className="max-w-6xl mx-auto bg-[#0b3c53] rounded-2xl px-8 py-6">

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 text-white items-center">

          {/* 1 */}
          <div className="flex items-center gap-4 border-b md:border-b-0 md:border-r border-white/20 pb-4 md:pb-0">
            <img src={supportIcon} alt="24/7" className="w-14 h-14 object-contain" />
            <div>
              <h3 className="font-semibold text-lg tracking-wide">
                24/7 SUPPORT
              </h3>
              <p className="text-sm text-teal-300">
                Our team is available anytime to assist your needs
              </p>
            </div>
          </div>

          {/* 2 */}
          <div className="flex items-center gap-4 border-b md:border-b-0 md:border-r border-white/20 pb-4 md:pb-0">
            <img src={bestIcon} alt="Best Price" className="w-14 h-14 object-contain" />
            <div>
              <h3 className="font-semibold text-lg tracking-wide">
                PRICE MATCH GUARANTEE
              </h3>
              <p className="text-sm text-teal-300">
                High-quality products at the most reasonable price.
              </p>
            </div>
          </div>

          {/* 3 */}
          <div className="flex items-center gap-4">
            <img src={pharmacyIcon} alt="Pharmacy" className="w-14 h-14 object-contain" />
            <div>
              <h3 className="font-semibold text-lg tracking-wide">
                CERTIFIED PHARMACY
              </h3>
              <p className="text-sm text-teal-300">
                100% genuine products with secure payments.
              </p>
            </div>
          </div>

        </div>
      </div>
    </div>



  );
}