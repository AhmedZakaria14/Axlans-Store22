import Link from 'next/link';
import { BRANDS } from '@/lib/data';

export default function BrandsIndexPage() {
  return (
    <div className="max-w-7xl mx-auto px-6 lg:px-12 py-16 lg:py-24 w-full">
      <h1 className="font-serif text-4xl mb-4 text-[#E8E4D8] text-center">Our Brands</h1>
      <p className="text-center text-[#A8A490] mb-16">Discover collections from the world&apos;s most prestigious designers.</p>
      
      <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-8">
        {BRANDS.map(brand => (
          <Link 
            key={brand} 
            href={`/brand/${brand.toLowerCase()}`}
            className="flex items-center justify-center border border-[#3D4A25] p-8 min-h-[160px] text-center hover:bg-[#2B3418] hover:border-[#A8A490] transition-colors group"
          >
            <span className="font-serif text-xl tracking-wide text-[#E8E4D8] group-hover:scale-105 transition-transform">
              {brand}
            </span>
          </Link>
        ))}
      </div>
    </div>
  );
}
