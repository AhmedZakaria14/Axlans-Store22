import Image from 'next/image';
import { notFound } from 'next/navigation';
import { getProductsByBrand, BRANDS } from '@/lib/data';
import ProductCard from '@/components/ProductCard';
import ScrollReveal from '@/components/ScrollReveal';

export async function generateStaticParams() {
  return BRANDS.map((brand) => ({
    id: brand.toLowerCase(),
  }));
}

export default async function BrandPage({ params }: { params: Promise<{ id: string }> }) {
  const resolvedParams = await params;
  const brandId = resolvedParams.id;
  const originalBrand = BRANDS.find(b => b.toLowerCase() === brandId.toLowerCase());
  
  if (!originalBrand) {
    notFound();
  }

  const products = getProductsByBrand(brandId);

  return (
    <div>
      {/* Brand Hero */}
      <div className="relative h-[40vh] md:h-[50vh] flex items-center justify-center border-b border-[#3D4A25] -mt-[116px]">
        <Image 
          src="https://images.unsplash.com/photo-1445205170230-053b83016050?q=80&w=2000&auto=format&fit=crop" 
          alt={`${originalBrand} cover`}
          fill
          className="object-cover opacity-30 mix-blend-overlay"
          referrerPolicy="no-referrer"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-[#1A1F0E] to-transparent"></div>
        <ScrollReveal animation="slide-up" className="relative z-10 text-center px-6 pt-[116px]">
          <h1 className="font-serif text-5xl md:text-7xl text-[#E8E4D8] mb-4">{originalBrand}</h1>
          <p className="text-[#A8A490] max-w-2xl mx-auto text-sm md:text-base">
            Explore the latest collection from {originalBrand}. A symphony of design, heritage, and uncompromising quality.
          </p>
        </ScrollReveal>
      </div>

      {/* Product Grid */}
      <div className="max-w-7xl mx-auto px-6 lg:px-12 py-16 w-full">
        <ScrollReveal animation="fade" className="flex justify-between items-end mb-12">
           <span className="text-sm text-[#A8A490]">{products.length} Products</span>
        </ScrollReveal>
        
        {products.length > 0 ? (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-x-6 gap-y-12">
            {products.map((product, i) => (
              <ScrollReveal key={product.id} delay={i * 0.1}>
                <ProductCard product={product} />
              </ScrollReveal>
            ))}
          </div>
        ) : (
          <ScrollReveal animation="fade" className="text-center py-24">
            <p className="text-[#A8A490]">No products currently available for {originalBrand}.</p>
          </ScrollReveal>
        )}
      </div>
    </div>
  );
}
