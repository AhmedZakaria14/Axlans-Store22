'use client';

import Image from 'next/image';
import { useState, useRef } from 'react';
import { ZoomIn, X, ChevronLeft, ChevronRight } from 'lucide-react';

interface ProductGalleryProps {
  images: string[];
  productName: string;
}

export default function ProductGallery({ images, productName }: ProductGalleryProps) {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [isZoomed, setIsZoomed] = useState(false);
  const zoomContainerRef = useRef<HTMLDivElement>(null);
  const zoomImgRef = useRef<HTMLImageElement>(null);

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    if (!isZoomed || !zoomContainerRef.current || !zoomImgRef.current) return;
    
    const { left, top, width, height } = zoomContainerRef.current.getBoundingClientRect();
    const x = ((e.clientX - left) / width) * 100;
    const y = ((e.clientY - top) / height) * 100;
    
    zoomImgRef.current.style.transformOrigin = `${x}% ${y}%`;
  };

  const nextImage = (e: React.MouseEvent) => {
    e.stopPropagation();
    setCurrentIndex((prev) => (prev === images.length - 1 ? 0 : prev + 1));
  };

  const prevImage = (e: React.MouseEvent) => {
    e.stopPropagation();
    setCurrentIndex((prev) => (prev === 0 ? images.length - 1 : prev - 1));
  };

  return (
    <div className="w-full flex flex-col gap-4">
      {/* Main Image */}
      <div 
        className={`relative aspect-[4/5] md:aspect-[3/4] bg-[#1A1F0E] overflow-hidden cursor-zoom-in border border-[#1A1F0E] ${isZoomed ? 'fixed inset-0 z-50 flex items-center justify-center bg-black/90 p-4 md:p-12 border-none' : ''}`}
        onClick={() => setIsZoomed(!isZoomed)}
        ref={zoomContainerRef}
        onMouseMove={handleMouseMove}
        onMouseLeave={() => {
          if (zoomImgRef.current) {
             zoomImgRef.current.style.transformOrigin = 'center center';
          }
        }}
      >
        {isZoomed && (
          <button 
            className="absolute top-4 right-4 md:top-8 md:right-8 z-50 p-3 bg-[#1A1F0E]/80 text-[#E8E4D8] rounded-full hover:bg-[#E8E4D8] hover:text-[#0F1206] transition-colors"
            onClick={(e) => {
              e.stopPropagation();
              setIsZoomed(false);
            }}
          >
            <X className="w-6 h-6" />
          </button>
        )}

        <Image 
          src={images[currentIndex]} 
          alt={`${productName} - View ${currentIndex + 1}`} 
          fill={!isZoomed}
          width={isZoomed ? 1200 : undefined}
          height={isZoomed ? 1200 : undefined}
          className={`object-cover transition-transform duration-300 ${isZoomed ? 'max-h-[90vh] w-auto h-auto object-contain cursor-zoom-out scale-[2]' : 'hover:scale-105'}`}
          referrerPolicy="no-referrer"
          ref={zoomImgRef}
        />

        {!isZoomed && (
          <div className="absolute top-4 right-4 z-10 bg-[#1A1F0E]/50 p-2 rounded-full backdrop-blur-sm pointer-events-none">
            <ZoomIn className="w-5 h-5 text-[#E8E4D8]" />
          </div>
        )}

        {/* Navigation Arrows for main view */}
        {!isZoomed && images.length > 1 && (
          <>
            <button 
              onClick={prevImage}
              className="absolute left-4 top-1/2 -translate-y-1/2 p-2 bg-[#1A1F0E]/50 text-[#E8E4D8] hover:bg-[#1A1F0E] transition-colors rounded-full z-10 opacity-0 group-hover:opacity-100 lg:opacity-100"
            >
              <ChevronLeft className="w-5 h-5" />
            </button>
            <button 
              onClick={nextImage}
              className="absolute right-4 top-1/2 -translate-y-1/2 p-2 bg-[#1A1F0E]/50 text-[#E8E4D8] hover:bg-[#1A1F0E] transition-colors rounded-full z-10 opacity-0 group-hover:opacity-100 lg:opacity-100"
            >
              <ChevronRight className="w-5 h-5" />
            </button>
          </>
        )}
      </div>

      {/* Thumbnails */}
      {images.length > 1 && !isZoomed && (
        <div className="flex gap-4 overflow-x-auto pb-2 scrollbar-hide">
          {images.map((img, i) => (
            <button 
              key={i}
              onClick={() => setCurrentIndex(i)}
              className={`relative aspect-square w-20 md:w-24 shrink-0 transition-all ${currentIndex === i ? 'ring-2 ring-offset-2 ring-offset-[#0F1206] ring-[#E8E4D8] opacity-100 border-[#1A1F0E]' : 'opacity-50 hover:opacity-100 border border-[#1A1F0E]'}`}
            >
              <Image 
                src={img} 
                alt={`${productName} thumbnail ${i + 1}`} 
                fill 
                className="object-cover"
                referrerPolicy="no-referrer"
              />
            </button>
          ))}
        </div>
      )}
    </div>
  );
}
