import { Product } from '@/lib/data';
import Image from 'next/image';
import Link from 'next/link';
import { X } from 'lucide-react';
import { useEffect } from 'react';

interface QuickViewModalProps {
  product: Product;
  onClose: () => void;
}

export default function QuickViewModal({ product, onClose }: QuickViewModalProps) {
  useEffect(() => {
    // Prevent scrolling when modal is open
    document.body.style.overflow = 'hidden';
    return () => {
      document.body.style.overflow = 'unset';
    };
  }, []);

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-sm" onClick={onClose}>
      {/* Modal Content */}
      <div 
        className="bg-[#0F1206] border border-[#1A1F0E] w-full max-w-4xl max-h-[90vh] overflow-y-auto flex flex-col md:flex-row shadow-2xl relative"
        onClick={(e) => e.stopPropagation()} // Prevent clicks inside from closing
      >
        <button 
          onClick={onClose}
          className="absolute top-4 right-4 z-10 p-2 bg-[#1A1F0E]/80 hover:bg-[#A8A490] text-[#E8E4D8] hover:text-[#0F1206] transition-colors rounded-full"
        >
          <X className="w-5 h-5" />
        </button>

        {/* Image Section */}
        <div className="w-full md:w-1/2 relative aspect-square md:aspect-auto">
          <Image
            src={product.images[0]}
            alt={product.name}
            fill
            className="object-cover"
            referrerPolicy="no-referrer"
          />
          <div className="absolute top-4 left-4 flex flex-col gap-2 z-10">
            <span className="text-[10px] bg-black/60 px-3 py-1 text-[#E8E4D8] uppercase tracking-widest backdrop-blur-md">
              {product.brand}
            </span>
            {product.isNewArrival && (
              <span className="text-[10px] bg-[#E8E4D8] text-[#0F1206] px-3 py-1 uppercase tracking-widest">
                New Arrival
              </span>
            )}
          </div>
        </div>

        {/* Details Section */}
        <div className="w-full md:w-1/2 p-8 md:p-12 flex flex-col">
          <div className="mb-6">
            <h2 className="font-serif text-3xl text-[#E8E4D8] mb-2">{product.name}</h2>
            <p className="text-xl text-[#A8A490]">£E {product.price.toLocaleString()}</p>
          </div>

          <div className="prose prose-invert prose-sm text-[#A8A490] mb-8 mt-2">
            <p>{product.description}</p>
          </div>

          <div className="mt-auto space-y-4">
            <button className="w-full btn-primary py-4 uppercase tracking-widest text-sm">
              Add to Cart
            </button>
            <Link 
              href={`/product/${product.id}`}
              className="block w-full text-center border border-[#1A1F0E] py-4 uppercase tracking-widest text-sm text-[#E8E4D8] hover:border-[#A8A490] transition-colors"
            >
              View Full Details
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}
