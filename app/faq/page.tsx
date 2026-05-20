export default function FaqPage() {
  const faqs = [
    {
      question: "Do you ship across Egypt?",
      answer: "Yes, we provide luxury shipping services to all governorates within Egypt. Orders are typically delivered within 2-5 business days, with complimentary shipping on orders over £E 30,000."
    },
    {
      question: "What is your returns policy?",
      answer: "We offer a 14-day return window from the date of delivery. Items must be returned in their original, unworn condition with all tags and designer packaging intact."
    },
    {
      question: "How do you guarantee authenticity?",
      answer: "Axlans Store sources directly from authorized distributors and verified international partners. Every item undergoes a rigorous multi-point inspection process by our luxury experts before reaching your hands."
    },
    {
      question: "Do you offer a sizing guide?",
      answer: "Yes, sizes are listed in EU standards with corresponding UK/US conversions available on every product page. If you need specific measurements for a brand, please contact our support team."
    },
    {
      question: "What payment methods do you accept?",
      answer: "We offer multiple secure payment options for your convenience: Cash on Delivery, Vodafone Cash, InstaPay, and all major Credit/Debit Cards."
    }
  ];

  return (
    <div className="max-w-3xl mx-auto px-6 lg:px-12 py-16 lg:py-24 w-full">
      <h1 className="font-serif text-4xl mb-4 text-[#E8E4D8] text-center">Frequently Asked Questions</h1>
      <p className="text-center text-[#A8A490] mb-16">Everything you need to know about shopping with Axlans Store.</p>
      
      <div className="space-y-6">
        {faqs.map((faq, i) => (
          <div key={i} className="border-b border-[#3D4A25] pb-6">
            <h3 className="font-serif text-xl text-[#E8E4D8] mb-3">{faq.question}</h3>
            <p className="text-[#A8A490] leading-relaxed text-sm">{faq.answer}</p>
          </div>
        ))}
      </div>

      <div className="mt-16 text-center">
        <p className="text-[#A8A490] mb-4">Still have questions?</p>
        <a href="/contact" className="inline-block btn-primary px-8 py-3 hover:bg-white transition-colors">
          Contact Support
        </a>
      </div>
    </div>
  );
}
