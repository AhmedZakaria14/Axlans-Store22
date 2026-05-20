'use client';

import Image from 'next/image';
import Link from 'next/link';
import { getProducts, BRANDS } from '@/lib/data';
import { getLooks } from '@/lib/looks';
import ProductCard from '@/components/ProductCard';
import ShopTheLook from '@/components/ShopTheLook';
import { motion } from 'motion/react';

export default function Home() {
  const newArrivals = getProducts().filter(p => p.isNewArrival).slice(0, 6);
  const looks = getLooks();
  const allProducts = getProducts();
  
  return (
    <div>
      {/* Hero Section */}
      <section className="relative h-screen flex items-center overflow-hidden bg-[#2B3418] -mt-[116px]">
        <div className="absolute inset-0 z-0">
          <Image 
            src="https://images.unsplash.com/photo-1543163521-1bf539c55dd2?q=80&w=2000&auto=format&fit=crop"
            alt="Luxury Shoes Background"
            fill
            className="object-cover opacity-40 mix-blend-overlay"
            referrerPolicy="no-referrer"
            priority
          />
          <div className="absolute inset-0 bg-gradient-to-t from-[#1A1F0E] via-[#1A1F0E]/80 to-transparent"></div>
        </div>
        
        <div className="relative z-10 w-full max-w-7xl mx-auto px-6 lg:px-12 pt-[116px]">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, ease: "easeOut" }}
          >
            <span className="text-xs uppercase tracking-[0.3em] font-light mb-4 block text-[#A8A490]">Spring / Summer 2025</span>
            <h1 className="font-serif text-5xl md:text-7xl mb-8 text-[#E8E4D8] leading-[1.1] font-light italic max-w-2xl">
              Wear the Legacy
            </h1>
            <Link href="/shop" className="btn-primary px-10 py-4 inline-block hover:bg-white transition-colors">
              Shop New Arrivals
            </Link>
          </motion.div>
        </div>
      </section>

      {/* Featured Brands Carousel/Grid */}
      <section className="py-16 md:py-24 bg-[#101309] border-y border-[#3D4A25]">
        <motion.div 
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 1 }}
          className="max-w-7xl mx-auto px-6 overflow-hidden"
        >
          <p className="text-center text-xs uppercase tracking-[0.25em] text-[#A8A490] mb-8">Featured Partners</p>
          <div className="flex flex-wrap justify-center items-center gap-8 md:gap-16 opacity-70">
            {BRANDS.slice(0, 6).map((brand, idx) => (
              <motion.span 
                key={brand}
                initial={{ opacity: 0, y: 10 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: idx * 0.1 }}
                className="font-serif text-xl md:text-2xl text-[#E8E4D8] whitespace-nowrap"
              >
                {brand.toUpperCase()}
              </motion.span>
            ))}
          </div>
        </motion.div>
      </section>

      {/* New Arrivals */}
      <section className="py-24 max-w-7xl mx-auto px-6 lg:px-12">
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="flex flex-col md:flex-row justify-between items-end mb-16 px-2"
        >
          <div>
            <h2 className="font-serif text-3xl font-light mb-2 italic text-[#E8E4D8]">Curated Selection</h2>
            <p className="text-xs text-[#A8A490] tracking-wide">Exclusive pieces from world-class designers.</p>
          </div>
          <div className="flex gap-4 text-[10px] uppercase tracking-widest font-semibold mt-6 md:mt-0 text-[#E8E4D8]">
            <Link href="/new-arrivals" className="border-b-2 border-[#E8E4D8] pb-1 cursor-pointer hover:opacity-80 transition-opacity">
              View All Newest
            </Link>
          </div>
        </motion.div>
        
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {newArrivals.map((product, idx) => (
            <motion.div
              key={product.id}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-50px" }}
              transition={{ duration: 0.6, delay: idx * 0.1 }}
            >
              <ProductCard product={product} />
            </motion.div>
          ))}
        </div>
      </section>

      {/* Shop by Category */}
      <section className="py-24 bg-[#2B3418]">
        <div className="max-w-7xl mx-auto px-6 lg:px-12 text-center">
          <motion.h2 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="font-serif text-4xl mb-16 text-[#E8E4D8]"
          >
            Shop by Category
          </motion.h2>
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-6">
            {[
              { name: 'Men', img: 'https://images.unsplash.com/photo-1560769629-975ec94e6a86?q=80&w=600&auto=format&fit=crop' },
              { name: 'Women', img: 'https://images.unsplash.com/photo-1543163521-1bf539c55dd2?q=80&w=600&auto=format&fit=crop' },
              { name: 'Sneakers', img: 'https://images.unsplash.com/photo-1595950653106-6c9ebd614d3a?q=80&w=600&auto=format&fit=crop' },
              { name: 'Formal', img: 'https://images.unsplash.com/photo-1533867617858-e7b97e060509?q=80&w=600&auto=format&fit=crop' },
            ].map((cat, idx) => (
              <motion.div
                key={cat.name}
                initial={{ opacity: 0, scale: 0.9 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: idx * 0.1 }}
              >
                <Link href={`/shop?category=${cat.name.toLowerCase()}`} className="group relative aspect-[3/4] overflow-hidden block">
                  <Image src={cat.img} alt={cat.name} fill className="object-cover group-hover:scale-110 transition-transform duration-700" referrerPolicy="no-referrer" />
                  <div className="absolute inset-0 bg-black/30 group-hover:bg-black/50 transition-colors"></div>
                  <div className="absolute inset-0 flex flex-col items-center justify-center">
                    <span className="font-serif text-2xl text-white tracking-wide">{cat.name}</span>
                    <span className="text-white text-xs tracking-[0.2em] uppercase mt-2 opacity-0 group-hover:opacity-100 transition-opacity transform translate-y-4 group-hover:translate-y-0 duration-300">Explore</span>
                  </div>
                </Link>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Shop The Look */}
      <ShopTheLook looks={looks} products={allProducts} />

      {/* Brand Spotlight */}
      <section className="py-24 max-w-7xl mx-auto px-6 lg:px-12">
        <motion.div 
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="flex flex-col lg:flex-row items-stretch gap-12 bg-[#101309] border border-[#3D4A25]"
        >
          <div className="lg:w-1/2 relative min-h-[400px] lg:minh-auto flex-1 overflow-hidden">
             <motion.div
               initial={{ scale: 1.1 }}
               whileInView={{ scale: 1 }}
               viewport={{ once: true }}
               transition={{ duration: 1.2, ease: "easeOut" }}
               className="absolute inset-0 w-full h-full"
             >
               <Image src="https://images.unsplash.com/photo-1514989940723-e8e51635b782?q=80&w=1200&auto=format&fit=crop" alt="Gucci Collection" fill className="object-cover" referrerPolicy="no-referrer" />
             </motion.div>
          </div>
          <div className="lg:w-1/2 p-12 lg:p-24 flex flex-col justify-center">
            <span className="text-xs tracking-[0.3em] uppercase text-[#A8A490] mb-4">Spotlight</span>
            <h2 className="font-serif text-4xl mb-6 text-[#E8E4D8]">Gucci</h2>
            <p className="text-[#A8A490] leading-relaxed mb-8">
              Discover the latest iconic pieces from Gucci. Combining traditional craftsmanship with contemporary design, the new collection brings an unparalleled level of sophistication to your wardrobe.
            </p>
            <Link href="/brand/gucci" className="self-start text-sm tracking-widest uppercase text-[#E8E4D8] border-b border-[#3D4A25] pb-1 hover:border-[#E8E4D8] transition-colors">
              Discover Collection
            </Link>
          </div>
        </motion.div>
      </section>

    </div>
  );
}
