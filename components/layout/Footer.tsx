import Link from 'next/link';

export default function Footer() {
  return (
    <footer className="bg-[#101309] pt-16 pb-8 border-t border-[#3D4A25] mt-auto">
      <div className="max-w-7xl mx-auto px-6 lg:px-12">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-12 mb-16">
          
          <div className="col-span-1 md:col-span-2 lg:col-span-1">
            <div className="flex flex-col gap-1 mb-6">
              <div className="logo-oval text-[#E8E4D8] font-serif w-min">Alx</div>
              <h3 className="font-serif text-xl font-semibold tracking-[0.15em] text-[#E8E4D8] leading-none uppercase">Axlans Store</h3>
            </div>
            <p className="text-[#A8A490] text-sm leading-relaxed mb-6 font-light">
              Wear the Legacy. Discover the finest collection of luxury footwear. Authentic, premium brands curated for the discerning individual.
            </p>
            <div className="flex space-x-4 text-[#E8E4D8] text-[10px] uppercase tracking-widest font-semibold">
              <span className="cursor-pointer hover:opacity-60 transition-opacity">Ig</span>
              <span className="cursor-pointer hover:opacity-60 transition-opacity">Tk</span>
              <span className="cursor-pointer hover:opacity-60 transition-opacity">Wa</span>
              <span className="cursor-pointer hover:opacity-60 transition-opacity">Fb</span>
            </div>
          </div>

          <div>
            <h4 className="font-medium mb-6 text-[#E8E4D8] tracking-[0.1em] uppercase text-[11px] border-b border-[#3D4A25] pb-2 inline-block">Customer Care</h4>
            <ul className="space-y-4 text-xs tracking-wide text-[#A8A490]">
              <li><Link href="/faq" className="hover:text-[#E8E4D8] transition-colors">FAQ</Link></li>
              <li><Link href="/returns" className="hover:text-[#E8E4D8] transition-colors">Returns Policy</Link></li>
              <li><Link href="/privacy" className="hover:text-[#E8E4D8] transition-colors">Privacy Policy</Link></li>
              <li><Link href="/contact" className="hover:text-[#E8E4D8] transition-colors">Contact Us</Link></li>
            </ul>
          </div>

          <div>
            <h4 className="font-medium mb-6 text-[#E8E4D8] tracking-[0.1em] uppercase text-[11px] border-b border-[#3D4A25] pb-2 inline-block">The Store</h4>
            <ul className="space-y-4 text-xs tracking-wide text-[#A8A490]">
              <li><Link href="/about" className="hover:text-[#E8E4D8] transition-colors">About Us</Link></li>
              <li><span className="block mb-1 font-medium text-[#E8E4D8]">Location:</span> Al Fayoum — Al Masalla — In front of Tabтaba Cafe & Wasaya Restaurant <br/>Fayoum, Egypt</li>
            </ul>
          </div>

          <div>
            <h4 className="font-medium mb-6 text-[#E8E4D8] tracking-[0.1em] uppercase text-[11px] border-b border-[#3D4A25] pb-2 inline-block">Newsletter</h4>
            <p className="text-xs tracking-wide text-[#A8A490] mb-4">Subscribe for exclusive offers and updates.</p>
            <div className="flex">
              <input type="email" placeholder="Email Address" className="bg-[#1A1F0E] border border-[#3D4A25] px-4 py-3 text-xs w-full focus:outline-none focus:border-[#A8A490]" />
              <button className="btn-primary px-4 py-3">
                Subscribe
              </button>
            </div>
          </div>

        </div>

        <div className="border-t border-[#3D4A25] pt-6 pb-2 text-[10px] uppercase tracking-[0.05em] text-[#A8A490] flex flex-col md:flex-row justify-between items-center gap-4">
          <p>© 2025 Axlans Store. All rights reserved.</p>
          <div className="flex space-x-6 opacity-80 font-semibold">
            <span>Cash on Delivery</span>
            <span>Vodafone Cash</span>
            <span>InstaPay</span>
            <span>Credit Card</span>
          </div>
        </div>
      </div>
    </footer>
  );
}
