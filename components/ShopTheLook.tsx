'use client';

import { useState } from 'react';
import Image from 'next/image';
import { motion, AnimatePresence } from 'motion/react';
import { Product } from '@/lib/data';
import { Look } from '@/lib/looks';
import ProductCard from './ProductCard';

interface ShopTheLookProps {
  looks: Look[];
  products: Product[];
  className?: string;
}

export default function ShopTheLook({ looks, products, className = "py-24 max-w-7xl mx-auto px-6 lg:px-12" }: ShopTheLookProps) {
  const [activeLookIndex, setActiveLookIndex] = useState(0);
  
  if (!looks || looks.length === 0) return null;
  
  const activeLook = looks[activeLookIndex];
  const lookProducts = products.filter(p => activeLook.productIds.includes(p.id));

  return (
    <section className={className}>
      <div className="flex flex-col md:flex-row justify-between items-end mb-16 px-2">
        <div>
          <h2 className="font-serif text-3xl md:text-4xl mb-2 text-[#E8E4D8]">Shop The Look</h2>
          <p className="text-[#A8A490] tracking-wide text-sm md:text-base">Curated styles combining our finest pieces.</p>
        </div>
        {looks.length > 1 && (
          <div className="flex gap-4 mt-6 md:mt-0">
            {looks.map((look, idx) => (
              <button 
                key={look.id}
                onClick={() => setActiveLookIndex(idx)}
                className={`text-xs uppercase tracking-widest pb-1 border-b-2 transition-all ${activeLookIndex === idx ? 'border-[#E8E4D8] text-[#E8E4D8]' : 'border-transparent text-[#A8A490] hover:text-[#E8E4D8]'}`}
              >
                Look {idx + 1}
              </button>
            ))}
          </div>
        )}
      </div>

      <div className="flex flex-col lg:flex-row gap-12 lg:gap-16">
        <div className="lg:w-1/2 relative aspect-[3/4] overflow-hidden ml-2 md:ml-0 bg-[#101309]">
          <AnimatePresence mode="popLayout" initial={false}>
            <motion.div
              key={activeLook.id}
              initial={{ opacity: 0, scale: 1.05 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.95 }}
              transition={{ duration: 0.8, ease: "easeInOut" }}
              className="absolute inset-0"
            >
              <Image 
                src={activeLook.image}
                alt={activeLook.title}
                fill
                className="object-cover"
                referrerPolicy="no-referrer"
                priority
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent"></div>
              <div className="absolute bottom-8 left-8 text-white z-10 w-full pr-8">
                <span className="text-xs uppercase tracking-[0.2em] mb-2 block text-[#A8A490]">{activeLook.subtitle}</span>
                <h3 className="font-serif text-3xl md:text-4xl text-[#E8E4D8]">{activeLook.title}</h3>
              </div>
            </motion.div>
          </AnimatePresence>
        </div>

        <div className="lg:w-1/2 flex flex-col justify-center">
          <h4 className="flex items-center gap-4 text-[10px] font-medium uppercase tracking-[0.2em] text-[#A8A490] mb-8">
            <span>Featured Selection</span>
            <div className="h-px bg-[#3D4A25] flex-1"></div>
          </h4>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-x-6 gap-y-8">
            <AnimatePresence mode="popLayout">
              {lookProducts.map((product, i) => (
                <motion.div 
                  key={`${activeLook.id}-${product.id}`}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -20, transition: { duration: 0.3 } }}
                  transition={{ duration: 0.5, delay: i * 0.1 }}
                >
                   <ProductCard product={product} />
                </motion.div>
              ))}
            </AnimatePresence>
          </div>
        </div>
      </div>
    </section>
  );
}
