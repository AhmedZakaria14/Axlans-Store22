import Image from 'next/image';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import { getProductById, getProducts, PRODUCTS } from '@/lib/data';
import { getLooks } from '@/lib/looks';
import { Heart, Truck, RefreshCw, ShieldCheck, ChevronRight } from 'lucide-react';
import ProductCard from '@/components/ProductCard';
import ProductGallery from '@/components/ProductGallery';
import ScrollReveal from '@/components/ScrollReveal';
import ShopTheLook from '@/components/ShopTheLook';

export async function generateStaticParams() {
  return PRODUCTS.map((product) => ({
    id: product.id,
  }));
}

export default async function ProductPage({ params }: { params: Promise<{ id: string }> }) {
  const resolvedParams = await params;
  const product = getProductById(resolvedParams.id);
  
  if (!product) {
    notFound();
  }

  // Related products placeholder
  const relatedProducts = getProducts()
    .filter(p => p.brand === product.brand && p.id !== product.id)
    .slice(0, 4);
    
  if (relatedProducts.length < 4) {
    const more = getProducts().filter(p => p.id !== product.id).slice(0, 4 - relatedProducts.length);
    relatedProducts.push(...more);
  }

  const productLooks = getLooks().filter(look => look.productIds.includes(product.id));
  const looksToShow = productLooks.length > 0 ? productLooks : getLooks().slice(0, 2);

  return (
    <div className="max-w-7xl mx-auto px-6 lg:px-12 py-12 w-full">
      
      {/* Breadcrumbs */}
      <ScrollReveal animation="fade" className="flex items-center text-xs tracking-widest uppercase text-[#A8A490] mb-8 gap-2">
        <Link href="/" className="hover:text-[#E8E4D8] transition-colors">Home</Link>
        <ChevronRight className="w-3 h-3" />
        <Link href="/shop" className="hover:text-[#E8E4D8] transition-colors">Shop</Link>
        <ChevronRight className="w-3 h-3" />
        <Link href={`/brand/${product.brand.toLowerCase()}`} className="hover:text-[#E8E4D8] transition-colors">{product.brand}</Link>
      </ScrollReveal>

      <div className="flex flex-col lg:flex-row gap-12 lg:gap-24 mb-24">
        {/* Gallery */}
        <ScrollReveal animation="slide-up" delay={0.1} className="w-full lg:w-[55%]">
          <ProductGallery images={product.images} productName={product.name} />
        </ScrollReveal>

        {/* Product Info */}
        <div className="w-full lg:w-[45%] flex flex-col">
          <ScrollReveal animation="slide-up" delay={0.2}>
            <Link href={`/brand/${product.brand.toLowerCase()}`} className="text-sm uppercase tracking-widest text-[#A8A490] hover:text-[#E8E4D8] transition-colors mb-2 inline-block">
              {product.brand}
            </Link>
            <h1 className="font-serif text-3xl md:text-4xl text-[#E8E4D8] mb-4">{product.name}</h1>
            <p className="text-2xl text-[#E8E4D8] mb-8">£E {product.price.toLocaleString()}</p>
          </ScrollReveal>
          
          <ScrollReveal animation="slide-up" delay={0.3} className="mb-8 border-y border-[#3D4A25] py-6">
            <p className="text-[#A8A490] leading-relaxed text-sm">
              {product.description}
            </p>
          </ScrollReveal>

          {/* Sizing */}
          <ScrollReveal animation="slide-up" delay={0.4} className="mb-8">
            <div className="flex justify-between items-center mb-4">
              <span className="text-sm font-medium tracking-widest uppercase text-[#E8E4D8]">Select Size</span>
              <button className="text-xs text-[#A8A490] underline underline-offset-4 hover:text-[#E8E4D8]">Size Guide</button>
            </div>
            <div className="grid grid-cols-4 gap-3">
              {['39', '40', '41', '42', '43', '44', '45'].map(size => (
                <button key={size} className="border border-[#3D4A25] py-3 text-sm hover:border-[#E8E4D8] hover:bg-[#E8E4D8] hover:text-[#1A1F0E] transition-all">
                  {size} EU
                </button>
              ))}
            </div>
          </ScrollReveal>

          <ScrollReveal animation="slide-up" delay={0.5} className="flex gap-4 mb-12">
            <button className="flex-1 btn-primary py-4 hover:bg-white transition-colors">
              Add to Cart
            </button>
            <button className="flex-none border border-[#3D4A25] px-6 flex items-center justify-center hover:bg-[#2B3418] transition-colors text-[#E8E4D8]">
              <Heart className="w-5 h-5" />
            </button>
          </ScrollReveal>

          {/* Features */}
          <ScrollReveal animation="slide-up" delay={0.6} className="space-y-4 text-sm text-[#A8A490]">
            <div className="flex flex-col gap-1 border-b border-[#3D4A25] pb-4">
               <span className="text-[#E8E4D8] flex items-center gap-2"><Truck className="w-4 h-4"/> Shipping</span>
               <span className="pl-6 text-xs">Complimentary shipping on orders over £E 30,000 within Egypt.</span>
            </div>
            <div className="flex flex-col gap-1 border-b border-[#3D4A25] pb-4">
               <span className="text-[#E8E4D8] flex items-center gap-2"><RefreshCw className="w-4 h-4"/> Returns</span>
               <span className="pl-6 text-xs">14-day return window. Items must be in original condition.</span>
            </div>
            <div className="flex flex-col gap-1 pb-4">
               <span className="text-[#E8E4D8] flex items-center gap-2"><ShieldCheck className="w-4 h-4"/> Authenticity</span>
               <span className="pl-6 text-xs">Axlans Store guarantees the authenticity of every single item.</span>
            </div>
          </ScrollReveal>

        </div>
      </div>

      {/* Styled With / Shop The Look */}
      <div className="mb-24 pt-16 border-t border-[#3D4A25]">
        <ShopTheLook looks={looksToShow} products={getProducts()} className="py-8" />
      </div>

      {/* You may also like */}
      <section className="pt-16 border-t border-[#3D4A25]">
        <ScrollReveal animation="fade">
          <h2 className="font-serif text-3xl mb-12 text-[#E8E4D8] text-center">You May Also Like</h2>
        </ScrollReveal>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-x-6 gap-y-12">
          {relatedProducts.map((prod, i) => (
            <ScrollReveal key={prod.id} delay={i * 0.1}>
              <ProductCard product={prod} />
            </ScrollReveal>
          ))}
        </div>
      </section>

    </div>
  );
}
