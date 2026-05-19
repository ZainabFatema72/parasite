// 🔴 ONLY UI UPDATED — LOGIC SAME

return (
  <div className="relative py-24 px-6 bg-gradient-to-br from-[#e6f4f1] to-white">

    {/* Floating Background Orbs (theme matched) */}
    <div className="absolute top-20 left-32 w-52 h-52 bg-[#0f766e] opacity-20 blur-[90px] rounded-full animate-pulse"></div>
    <div className="absolute bottom-20 right-20 w-64 h-64 bg-[#14b8a6] opacity-20 blur-[100px] rounded-full animate-pulse"></div>

    {/* Title */}
    <motion.div
      initial={{ opacity: 0, y: -40 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.8 }}
      className="text-center relative z-10"
    >
      <p className="text-xl font-semibold text-[#0f766e] tracking-widest mb-2">
        ✦ CONNECT WITH US ✦
      </p>
      <h2 className="text-6xl font-extrabold text-gray-900">
        Let's Connect
      </h2>
      <p className="text-gray-600 mt-4 max-w-2xl mx-auto text-lg">
        We'd love to hear from you. Reach out for inquiries or support.
      </p>
    </motion.div>

    <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-3 gap-14 mt-20 relative z-10">

      {/* LEFT INFO CARD */}
      <motion.div
        initial={{ opacity: 0, x: -50 }}
        animate={{ opacity: 1, x: 0 }}
        transition={{ duration: 0.8 }}
        className="space-y-10"
      >
        <div className="bg-white p-10 rounded-3xl shadow-xl border border-[#0f766e]/20 hover:shadow-2xl transition-all duration-300">
          <h3 className="text-3xl font-bold mb-6 text-[#0f766e]">Reach Us</h3>

          <div className="flex items-center gap-6">
            <div className="p-4 rounded-full bg-[#0f766e]/10">
              <FaPhoneAlt className="text-[#0f766e] text-2xl" />
            </div>
            <div>
              <p className="text-sm text-gray-500">Phone</p>
              <p className="text-xl font-semibold">+91 98765 43210</p>
            </div>
          </div>

          <div className="flex items-center gap-6 mt-6">
            <div className="p-4 rounded-full bg-[#0f766e]/10">
              <FaEnvelope className="text-[#0f766e] text-2xl" />
            </div>
            <div>
              <p className="text-sm text-gray-500">Email</p>
              <p className="text-xl font-semibold">
                paramhanstrade<br />@gmail.com
              </p>
            </div>
          </div>

          <div className="flex items-center gap-6 mt-6">
            <div className="p-4 rounded-full bg-[#0f766e]/10">
              <FaMapMarkerAlt className="text-[#0f766e] text-2xl" />
            </div>
            <div>
              <p className="text-sm text-gray-500">Location</p>
              <p className="text-xl font-semibold">
                Mumbai, Maharashtra, India
              </p>
            </div>
          </div>
        </div>
      </motion.div>

      {/* FORM */}
      <motion.form
        onSubmit={handleSubmit}
        initial={{ opacity: 0, x: 50 }}
        animate={{ opacity: 1, x: 0 }}
        transition={{ duration: 0.8 }}
        className="lg:col-span-2 relative z-20 bg-white border border-[#0f766e]/20 p-12 rounded-3xl shadow-xl"
      >
        <h3 className="text-4xl font-extrabold mb-10 text-[#0f766e]">
          Send Us a Message
        </h3>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">

          <input
            name="name"
            required
            placeholder="Full Name"
            className="input-theme"
          />

          <input
            name="email"
            type="email"
            required
            placeholder="Email"
            className="input-theme"
          />

          <PhoneInput
            country="in"
            value={phone}
            onChange={(value) => setPhone("+" + value)}
            enableSearch
            inputClass="!input-theme"
            buttonClass="!rounded-l-xl !border-gray-300 !bg-white"
            containerClass="!w-full"
            dropdownClass="!z-[9999]"
          />

          <input
            name="location"
            placeholder="Location"
            className="input-theme"
          />
        </div>

        <textarea
          name="message"
          required
          rows="6"
          placeholder="Write your message..."
          className="input-theme mt-8 resize-none"
        />

        <button
          type="submit"
          disabled={loading}
          className={`mt-10 w-full py-4 rounded-xl text-xl font-bold flex justify-center items-center gap-3 transition-all text-white
            ${
              loading
                ? "bg-gray-400 cursor-not-allowed"
                : "bg-[#0f766e] hover:bg-[#115e59] hover:scale-[1.02]"
            }`}
        >
          {loading ? "Sending..." : "Send Inquiry"}
          <FaRegPaperPlane />
        </button>

        {success && (
          <p className="mt-6 text-center text-[#0f766e] text-lg font-semibold">
            ✅ Inquiry sent successfully!
          </p>
        )}

        {error && (
          <p className="mt-6 text-center text-red-600 text-lg font-semibold">
            ❌ Failed to send inquiry.
          </p>
        )}
      </motion.form>
    </div>

    {/* UPDATED INPUT STYLE */}
    <style>{`
      .input-theme {
        width: 100%;
        padding: 16px;
        border-radius: 12px;
        border: 1px solid #d1d5db;
        background: #f9fafb;
        transition: all 0.25s ease;
      }

      .input-theme:focus {
        border-color: #0f766e;
        background: white;
        box-shadow: 0 0 0 2px rgba(15,118,110,0.15);
        transform: translateY(-1px);
      }

      .react-tel-input {
        width: 100%;
      }

      .react-tel-input .country-list {
        z-index: 9999;
      }
    `}</style>
  </div>
);