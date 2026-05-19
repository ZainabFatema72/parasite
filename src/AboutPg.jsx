import React from 'react'
import pharmaImage from './images/Modern Pharmacuetical Lab.jpeg'

function AboutPg() {
  return (
 <>
      {/* Company Overview */}
      <section className="py-12 px-6 md:px-12 lg:px-24 bg-white">
        <div className="max-w-7xl mx-auto grid md:grid-cols-2 gap-10 items-center">
          
          {/* LEFT CONTENT */}
          <div>
            <span className="inline-block bg-teal-600 text-white text-sm font-semibold px-6 py-2 rounded-full mb-4">
              About Parasite Medicine
            </span>

            <h2 className="text-3xl md:text-4xl font-bold text-teal-800 mb-4">
              Who We Are
            </h2>

            {/* ✅ NEW CONTENT ADDED */}
            <div className="space-y-4 text-gray-600 leading-relaxed">
              <p>
                We are a trusted medical exporter delivering high-quality medicines worldwide 
                with commitment and transparency.
              </p>

              <p>
                We are a global pharmaceutical sourcing and distribution company supplying 
                high-quality generic medicines, specialty drugs, wellness products, and 
                healthcare solutions.
              </p>

              <p>
                Our team ensures verified sourcing, fast dispatch, secure packaging, 
                and reliable worldwide delivery.
              </p>

              <p>
                Trusted by thousands of customers, we focus on affordability, authenticity, 
                and superior service.
              </p>
            </div>

            {/* STATS */}
            <div className="grid grid-cols-2 gap-4 mt-6">
              <div className="p-6 bg-teal-50 rounded-xl text-center shadow-sm">
                <div className="text-2xl font-bold text-teal-700">500+</div>
                <div className="text-sm text-gray-600">Medicines</div>
              </div>

              <div className="p-6 bg-teal-50 rounded-xl text-center shadow-sm">
                <div className="text-2xl font-bold text-teal-700">25K+</div>
                <div className="text-sm text-gray-600">Customers</div>
              </div>
            </div>
          </div>

          {/* RIGHT IMAGE */}
          <div className="relative">
            <img 
              src={pharmaImage} 
              alt="Pharma Lab"
              className="w-full h-80 object-cover rounded-xl shadow-lg"
            />

            {/* Badge */}
            {/* <div className="absolute bottom-4 left-4 bg-white px-4 py-2 rounded-lg shadow text-sm font-semibold text-teal-700">
              Trusted Worldwide 🌍
            </div> */}
          </div>
        </div>
      </section>

      {/* Products */}
      <section className="py-12 px-6 md:px-12 lg:px-24 bg-gray-50">
        <div className="max-w-7xl mx-auto text-center mb-10">
          <h2 className="text-3xl font-bold text-teal-800 mb-2">
            Our Offerings
          </h2>
          <p className="text-gray-600">
            Quality healthcare products for every need
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
          {[
            { icon: '💊', title: 'Tablets' },
            { icon: '💊', title: 'Capsules' },
            { icon: '🍯', title: 'Syrups' },
            { icon: '🛡️', title: 'Wellness' }
          ].map((item, idx) => (
            <div key={idx} className="p-6 bg-white rounded-xl shadow-sm text-center hover:shadow-md transition">
              <div className="text-3xl mb-3">{item.icon}</div>
              <h3 className="font-semibold text-teal-700">{item.title}</h3>
            </div>
          ))}
        </div>
      </section>

      {/* R&D */}
      <section className="py-12 px-6 md:px-12 lg:px-24 bg-white">
        <div className="max-w-7xl mx-auto grid md:grid-cols-2 gap-10 items-center">
          
          <div>
            <h2 className="text-3xl font-bold text-teal-800 mb-4">
              Research & Development
            </h2>
            <p className="text-gray-600 mb-4">
              Our advanced laboratories ensure continuous innovation and quality.
            </p>

            <ul className="space-y-2 text-gray-700">
              <li>✔ Modern research facilities</li>
              <li>✔ Continuous innovation</li>
              <li>✔ Patient-focused development</li>
            </ul>
          </div>

          <div>
            <img 
              src="https://images.unsplash.com/photo-1559757148-5c350d0d3c56"
              alt="Lab"
              className="w-full h-72 object-cover rounded-xl shadow-md"
            />
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-16 px-6 text-center bg-teal-700 text-white">
        <h2 className="text-3xl font-bold mb-4">
          Partner With Us
        </h2>
        <p className="mb-6">
          Join thousands who trust Parasite Medicine
        </p>

        <button className="bg-white text-teal-700 px-6 py-3 rounded-full font-semibold hover:scale-105 transition">
          Contact Us
        </button>
      </section>
    </> 
  )
}

export default AboutPg