import { useState } from "react";

const faqs = [
  {
    question: "What types of medicines do you offer?",
    answer:
      "We offer anti-parasitic, anti-worm, skin care, and general healthcare medicines.",
  },
  {
    question: "Are your products authentic?",
    answer:
      "Yes, all our medicines are sourced from trusted and verified suppliers.",
  },
  {
    question: "Do you provide home delivery?",
    answer:
      "Yes, we provide fast and reliable delivery across India.",
  },
  {
    question: "How can I place an order?",
    answer:
      "You can order directly from our website or contact us via WhatsApp.",
  },
  {
    question: "Is prescription required for all medicines?",
    answer:
      "Only certain medicines require a valid prescription as per guidelines.",
  },
  {
    question: "What payment methods do you accept?",
    answer:
      "We accept UPI, debit/credit cards, and other secure payment methods.",
  },
  {
    question: "How long does delivery take?",
    answer:
      "Delivery usually takes 3–7 working days depending on your location.",
  },
  {
    question: "Can I return or replace a product?",
    answer:
      "Yes, we offer replacement for damaged or incorrect products.",
  },
  {
    question: "Do you offer customer support?",
    answer:
      "Yes, our support team is available via WhatsApp and email.",
  },
  {
    question: "Are there any discounts available?",
    answer:
      "Yes, we regularly offer discounts on selected products.",
  },
];

export default function FAQ() {
  const [activeIndex, setActiveIndex] = useState(null);

  const toggleFAQ = (index) => {
    setActiveIndex(activeIndex === index ? null : index);
  };

  return (
    <div className="min-h-screen bg-gray-50 py-12 px-4">
      
      {/* Heading */}
      <h1 className="text-3xl md:text-4xl font-bold text-center text-teal-700 mb-10">
        Frequently Asked Questions
      </h1>

      {/* FAQ Container */}
      <div className="max-w-3xl mx-auto space-y-4">
        {faqs.map((faq, index) => (
          <div
            key={index}
            className="bg-white rounded-xl border transition-all duration-300 hover:shadow-md"
          >
            {/* Question */}
            <button
              onClick={() => toggleFAQ(index)}
              className="w-full flex justify-between items-center px-5 py-4 text-left"
            >
              <span className="font-medium text-gray-800">
                {faq.question}
              </span>

              {/* Icon */}
              <span
                className={`text-2xl font-light transform transition-all duration-300 ${
                  activeIndex === index
                    ? "rotate-180 text-teal-600"
                    : "rotate-0 text-gray-500"
                }`}
              >
                {activeIndex === index ? "×" : "+"}
              </span>
            </button>

            {/* Answer */}
            <div
              className={`px-5 text-gray-600 text-sm transition-all duration-300 ease-in-out ${
                activeIndex === index
                  ? "max-h-40 opacity-100 pb-4 translate-y-0"
                  : "max-h-0 opacity-0 -translate-y-2"
              } overflow-hidden`}
            >
              {faq.answer}
            </div>
          </div>
        ))}
      </div>

      {/* Bottom CTA */}
      <div className="text-center mt-10">
        <p className="text-gray-600 mb-3">
          Still have questions?
        </p>
       <a
  href="https://wa.me/918149260174?text=Hello%20I%20have%20a%20question%20about%20your%20medicines"
  target="_blank"
  rel="noopener noreferrer"
  className="inline-block bg-teal-600 text-white px-6 py-2 rounded-lg hover:bg-teal-700 transition"
>
  Contact on WhatsApp
</a>
      </div>
    </div>
  );
}