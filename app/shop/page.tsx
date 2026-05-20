'use client';

import { useState, Suspense } from 'react';
import { useSearchParams } from 'next/navigation';
import { getProducts, BRANDS, CATEGORIES, COLORS, MATERIALS, Product } from '@/lib/data';
import ProductCard from '@/components/ProductCard';
import { Filter, ChevronDown, Check, X } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';

function ShopContent() {
  const searchParams = useSearchParams();
  const searchQuery = searchParams.get('q') || '';
  
  const [products] = useState<Product[]>(getProducts());
  const [selectedBrands, setSelectedBrands] = useState<string[]>([]);
  const [selectedCategories, setSelectedCategories] = useState<string[]>([]);
  const [selectedColors, setSelectedColors] = useState<string[]>([]);
  const [selectedMaterials, setSelectedMaterials] = useState<string[]>([]);
  const [minPrice, setMinPrice] = useState<string>('');
  const [maxPrice, setMaxPrice] = useState<string>('');
  
  const toggleBrand = (brand: string) => {
    setSelectedBrands(prev => 
      prev.includes(brand) ? prev.filter(b => b !== brand) : [...prev, brand]
    );
  };

  const toggleCategory = (cat: string) => {
    setSelectedCategories(prev => 
      prev.includes(cat) ? prev.filter(c => c !== cat) : [...prev, cat]
    );
  };

  const toggleColor = (color: string) => {
    setSelectedColors(prev => 
      prev.includes(color) ? prev.filter(c => c !== color) : [...prev, color]
    );
  };

  const toggleMaterial = (material: string) => {
    setSelectedMaterials(prev => 
      prev.includes(material) ? prev.filter(m => m !== material) : [...prev, material]
    );
  };

  const filteredProducts = products.filter(p => {
    const brandMatch = selectedBrands.length === 0 || selectedBrands.includes(p.brand);
    const catMatch = selectedCategories.length === 0 || selectedCategories.includes(p.category);
    const colorMatch = selectedColors.length === 0 || selectedColors.includes(p.color);
    const materialMatch = selectedMaterials.length === 0 || selectedMaterials.includes(p.material);
    
    let priceMatch = true;
    const min = parseFloat(minPrice);
    const max = parseFloat(maxPrice);
    if (!isNaN(min) && p.price < min) priceMatch = false;
    if (!isNaN(max) && p.price > max) priceMatch = false;
    
    let searchMatch = true;
    if (searchQuery) {
      const keywords = searchQuery.toLowerCase().split(/\s+/).filter(Boolean);
      const nameLower = p.name.toLowerCase();
      const brandLower = p.brand.toLowerCase();
      const catLower = p.category.toLowerCase();
      
      searchMatch = keywords.every(kw => 
        nameLower.includes(kw) || brandLower.includes(kw) || catLower.includes(kw)
      );
    }
      
    return brandMatch && catMatch && colorMatch && materialMatch && priceMatch && searchMatch;
  });

  return (
    <div className="max-w-7xl mx-auto px-6 lg:px-12 py-12 lg:py-24 w-full">
      
      {/* Header */}
      <motion.div 
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
        className="flex flex-col md:flex-row justify-between items-end mb-12 border-b border-[#3D4A25] pb-8"
      >
        <div>
          <h1 className="font-serif text-4xl mb-4 text-[#E8E4D8]">
            {searchQuery ? `Search: ${searchQuery}` : 'All Footwear'}
          </h1>
          <p className="text-[#A8A490]">
            {searchQuery 
              ? `Showing results for "${searchQuery}"` 
              : 'Explore our complete collection of premium luxury shoes.'}
          </p>
        </div>
        <div className="mt-8 md:mt-0 flex items-center gap-4">
          <span className="text-sm text-[#A8A490]">{filteredProducts.length} Results</span>
          <div className="relative">
            <button className="flex items-center gap-2 text-sm border border-[#3D4A25] px-4 py-2 hover:bg-[#2B3418] transition-colors">
              Sort by: Newest <ChevronDown className="w-4 h-4 text-[#A8A490]" />
            </button>
          </div>
        </div>
      </motion.div>

      <div className="flex flex-col lg:flex-row gap-12">
        {/* Sidebar Filters */}
        <motion.div 
          initial={{ opacity: 0, x: -30 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.6, delay: 0.2 }}
          className="w-full lg:w-64 shrink-0"
        >
          <div className="flex items-center gap-2 mb-6 text-[#E8E4D8] font-serif text-xl border-b border-[#3D4A25] pb-4">
            <Filter className="w-5 h-5" /> 
            Filters
          </div>

          {searchQuery && (
             <div className="mb-8">
                <h3 className="font-medium tracking-widest uppercase text-xs text-[#E8E4D8] mb-4">Active Search</h3>
                <div className="flex items-center gap-2 bg-[#2B3418] px-3 py-2 text-[#E8E4D8] text-xs">
                  <span>{searchQuery}</span>
                  <button onClick={() => window.history.replaceState(null, '', '/shop')} className="ml-auto">
                    <X className="w-3 h-3" />
                  </button>
                </div>
             </div>
          )}
          
          <div className="mb-8">
            <h3 className="font-medium tracking-widest uppercase text-xs text-[#E8E4D8] mb-4">Category</h3>
            <div className="space-y-3">
              {CATEGORIES.map(cat => (
                <label key={cat} className="flex items-center gap-3 cursor-pointer group" onClick={() => toggleCategory(cat)}>
                  <div className={`w-4 h-4 border flex items-center justify-center transition-colors ${selectedCategories.includes(cat) ? 'bg-[#E8E4D8] border-[#E8E4D8]' : 'border-[#3D4A25] group-hover:border-[#A8A490]'}`}>
                   {selectedCategories.includes(cat) && <Check className="w-3 h-3 text-[#1A1F0E]" />}
                  </div>
                  <span className="text-sm text-[#A8A490] group-hover:text-[#E8E4D8] transition-colors">{cat}</span>
                </label>
              ))}
            </div>
          </div>

          <div className="mb-8 border-t border-[#3D4A25] pt-8">
            <h3 className="font-medium tracking-widest uppercase text-xs text-[#E8E4D8] mb-4">Brands</h3>
            <div className="space-y-3 max-h-64 overflow-y-auto pr-2 custom-scrollbar">
              {BRANDS.map(brand => (
                <label key={brand} className="flex items-center gap-3 cursor-pointer group" onClick={() => toggleBrand(brand)}>
                  <div className={`w-4 h-4 border flex items-center justify-center transition-colors ${selectedBrands.includes(brand) ? 'bg-[#E8E4D8] border-[#E8E4D8]' : 'border-[#3D4A25] group-hover:border-[#A8A490]'}`}>
                   {selectedBrands.includes(brand) && <Check className="w-3 h-3 text-[#1A1F0E]" />}
                  </div>
                  <span className="text-sm text-[#A8A490] group-hover:text-[#E8E4D8] transition-colors">{brand}</span>
                </label>
              ))}
            </div>
          </div>
          
          <div className="border-t border-[#3D4A25] pt-8 mb-8">
             <h3 className="font-medium tracking-widest uppercase text-xs text-[#E8E4D8] mb-4">Price Range</h3>
             <div className="flex gap-4">
                <input 
                  type="number" 
                  placeholder="Min" 
                  value={minPrice}
                  onChange={(e) => setMinPrice(e.target.value)}
                  className="w-full bg-[#1A1F0E] border border-[#3D4A25] px-3 py-2 text-sm text-[#E8E4D8] focus:outline-none focus:border-[#A8A490]" 
                />
                <input 
                  type="number" 
                  placeholder="Max" 
                  value={maxPrice}
                  onChange={(e) => setMaxPrice(e.target.value)}
                  className="w-full bg-[#1A1F0E] border border-[#3D4A25] px-3 py-2 text-sm text-[#E8E4D8] focus:outline-none focus:border-[#A8A490]" 
                />
             </div>
          </div>

          <div className="border-t border-[#3D4A25] pt-8 mb-8">
            <h3 className="font-medium tracking-widest uppercase text-xs text-[#E8E4D8] mb-4">Color</h3>
            <div className="flex flex-wrap gap-3">
              {COLORS.map(color => (
                <label key={color} className="flex items-center gap-2 cursor-pointer group" onClick={() => toggleColor(color)}>
                  <div className={`w-4 h-4 border flex items-center justify-center transition-colors ${selectedColors.includes(color) ? 'bg-[#E8E4D8] border-[#E8E4D8]' : 'border-[#3D4A25] group-hover:border-[#A8A490]'}`}>
                   {selectedColors.includes(color) && <Check className="w-3 h-3 text-[#1A1F0E]" />}
                  </div>
                  <span className="text-sm text-[#A8A490] group-hover:text-[#E8E4D8] transition-colors">{color}</span>
                </label>
              ))}
            </div>
          </div>

          <div className="border-t border-[#3D4A25] pt-8">
            <h3 className="font-medium tracking-widest uppercase text-xs text-[#E8E4D8] mb-4">Material</h3>
            <div className="flex flex-wrap gap-3">
              {MATERIALS.map(material => (
                <label key={material} className="flex items-center gap-2 cursor-pointer group" onClick={() => toggleMaterial(material)}>
                  <div className={`w-4 h-4 border flex items-center justify-center transition-colors ${selectedMaterials.includes(material) ? 'bg-[#E8E4D8] border-[#E8E4D8]' : 'border-[#3D4A25] group-hover:border-[#A8A490]'}`}>
                   {selectedMaterials.includes(material) && <Check className="w-3 h-3 text-[#1A1F0E]" />}
                  </div>
                  <span className="text-sm text-[#A8A490] group-hover:text-[#E8E4D8] transition-colors">{material}</span>
                </label>
              ))}
            </div>
          </div>
        </motion.div>

        {/* Product Grid */}
        <div className="flex-1">
          {filteredProducts.length > 0 ? (
            <motion.div layout className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-3 gap-x-6 gap-y-12">
              <AnimatePresence>
                {filteredProducts.map(product => (
                  <motion.div
                    layout
                    initial={{ opacity: 0, scale: 0.9 }}
                    animate={{ opacity: 1, scale: 1 }}
                    exit={{ opacity: 0, scale: 0.9 }}
                    transition={{ duration: 0.3 }}
                    key={product.id}
                  >
                    <ProductCard product={product} />
                  </motion.div>
                ))}
              </AnimatePresence>
            </motion.div>
          ) : (
            <motion.div 
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              className="text-center py-24"
            >
              <p className="text-[#A8A490] mb-4">No products found matching your criteria.</p>
              <button 
                onClick={() => { 
                  setSelectedBrands([]); 
                  setSelectedCategories([]); 
                  setSelectedColors([]);
                  setSelectedMaterials([]);
                  setMinPrice('');
                  setMaxPrice('');
                  window.history.replaceState(null, '', '/shop'); 
                }}
                className="text-sm tracking-widest uppercase text-[#E8E4D8] border-b border-[#3D4A25] pb-1 hover:border-[#E8E4D8] transition-colors"
                >
                Clear all filters
              </button>
            </motion.div>
          )}
        </div>
      </div>
    </div>
  );
}

export default function Shop() {
  return (
    <Suspense fallback={<div className="min-h-screen flex items-center justify-center text-[#E8E4D8]">Loading Boutique...</div>}>
      <ShopContent />
    </Suspense>
  );
}
