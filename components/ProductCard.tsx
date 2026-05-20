'use client';

import Image from 'next/image';
import Link from 'next/link';
import { Product } from '@/lib/data';
import { Heart, Eye } from 'lucide-react';
import { useState } from 'react';
import QuickViewModal from './QuickViewModal';

interface ProductCardProps {
  product: Product;
}

export default function ProductCard({ product }: ProductCardProps) {
  const [isQuickViewOpen, setIsQuickViewOpen] = useState(false);

  return (
    <>
      <div className="product-card group relative flex flex-col h-full">
        <div className="relative aspect-[3/4] overflow-hidden m-3 bg-[#1A1F0E]">
          <Link href={`/product/${product.id}`} className="block w-full h-full">
            <div className="absolute z-10 top-2 left-2 text-[9px] bg-black/50 px-2 py-0.5 text-[#E8E4D8] uppercase tracking-widest">{product.brand}</div>
            {product.isNewArrival && (
              <div className="absolute z-10 top-2 right-2 text-[9px] bg-[#E8E4D8] text-[#1A1F0E] px-2 py-0.5 uppercase tracking-widest">
                New
              </div>
            )}
            <Image
              src={product.images[0]}
              alt={product.name}
              fill
              className="object-cover grayscale opacity-80 group-hover:scale-105 group-hover:grayscale-0 transition-all duration-500"
              referrerPolicy="no-referrer"
            />
          </Link>
          
          <button 
            onClick={() => setIsQuickViewOpen(true)}
            className="absolute bottom-4 left-1/2 -translate-x-1/2 translate-y-4 opacity-0 group-hover:translate-y-0 group-hover:opacity-100 transition-all duration-300 z-20 bg-[#E8E4D8] text-[#0F1206] px-6 py-2 uppercase tracking-wider text-xs font-semibold flex items-center gap-2"
          >
            <Eye className="w-4 h-4" />
            Quick View
          </button>
        </div>
        <button className="absolute top-6 right-6 p-2 bg-[#1A1F0E]/50 hover:bg-[#1A1F0E] rounded-full text-[#E8E4D8] opacity-0 group-hover:opacity-100 transition-opacity z-20">
          <Heart className="w-4 h-4" />
        </button>
        <div className="text-left px-4 pb-4 flex-1 flex flex-col justify-end">
          <Link href={`/product/${product.id}`} className="block">
            <h3 className="font-serif text-sm italic text-[#E8E4D8] mb-1 group-hover:text-[#A8A490] transition-colors">{product.name}</h3>
            <p className="text-[#E8E4D8] text-[11px] font-bold mt-1">£E {product.price.toLocaleString()}</p>
          </Link>
        </div>
      </div>

      {isQuickViewOpen && (
        <QuickViewModal 
          product={product} 
          onClose={() => setIsQuickViewOpen(false)} 
        />
      )}
    </>
  );
}
