import Image from 'next/image';
import ScrollReveal from '@/components/ScrollReveal';

export default function AboutPage() {
  return (
    <div className="max-w-4xl mx-auto px-6 lg:px-12 py-16 lg:py-24 w-full">
      <ScrollReveal animation="slide-up">
        <h1 className="font-serif text-4xl md:text-5xl text-[#E8E4D8] mb-12 text-center text-balance">The Heritage of Axlans Store</h1>
      </ScrollReveal>
      
      <ScrollReveal animation="fade" delay={0.2}>
        <div className="relative aspect-[16/9] mb-16 overflow-hidden bg-[#2B3418]">
          <Image 
            src="https://images.unsplash.com/photo-1441986300917-64674bd600d8?q=80&w=1200&auto=format&fit=crop"
            alt="Axlans Store Heritage"
            fill
            className="object-cover opacity-80"
            referrerPolicy="no-referrer"
          />
        </div>
      </ScrollReveal>

      <div className="prose prose-invert prose-lg max-w-none text-[#A8A490]">
        <ScrollReveal animation="slide-up">
          <h2 className="font-serif text-[#E8E4D8] text-2xl mb-4">Our Story</h2>
          <p className="mb-8 leading-relaxed">
            Based in the heart of Fayoum, Egypt, Axlans Store was founded with a singular vision: to bring the world&apos;s most prestigious footwear brands to individuals who appreciate true craftsmanship and luxury. 
          </p>
        </ScrollReveal>

        <ScrollReveal animation="slide-up" delay={0.1}>
          <h2 className="font-serif text-[#E8E4D8] text-2xl mb-4">Why Choose Us?</h2>
          <ul className="mb-8 space-y-4">
            <li className="flex gap-4">
              <span className="text-[#E8E4D8]">—</span>
              <div>
                 <strong className="text-[#E8E4D8] font-medium block mb-1">Authenticity Guaranteed</strong>
                 We understand that trust is the foundation of luxury retail. Every piece in our collection is rigorously verified for authenticity.
              </div>
            </li>
            <li className="flex gap-4">
              <span className="text-[#E8E4D8]">—</span>
              <div>
                 <strong className="text-[#E8E4D8] font-medium block mb-1">Curated Selection</strong>
                 From limited edition sneakers to timeless formal wear, our inventory is handpicked to represent the best of global fashion.
              </div>
            </li>
            <li className="flex gap-4">
              <span className="text-[#E8E4D8]">—</span>
              <div>
                 <strong className="text-[#E8E4D8] font-medium block mb-1">Exceptional Service</strong>
                 Whether you shop online or visit our physical store in Fayoum, we provide a personalized shopping experience tailored to your unique style.
              </div>
            </li>
          </ul>
        </ScrollReveal>

        <ScrollReveal animation="slide-up" delay={0.2}>
          <h2 className="font-serif text-[#E8E4D8] text-2xl mb-4">Visit Us</h2>
          <p className="leading-relaxed">
            Experience luxury firsthand at our flagship store.<br/><br/>
            <strong className="text-[#E8E4D8]">Axlans Store</strong><br/>
            Al Fayoum — Al Masalla — In front of Tabтaba Cafe & Wasaya Restaurant<br/>
            Fayoum, Egypt
          </p>
        </ScrollReveal>
      </div>
    </div>
  );
}
