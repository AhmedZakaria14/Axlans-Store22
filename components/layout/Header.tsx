'use client';

import Link from 'next/link';
import { Search, Heart, ShoppingBag, User, Menu, ChevronDown, X } from 'lucide-react';
import { useState, useEffect, useRef, useMemo } from 'react';
import MobileMenu from './MobileMenu';
import { motion, AnimatePresence } from 'motion/react';
import { PRODUCTS, Product, BRANDS } from '@/lib/data';
import Image from 'next/image';

export default function Header() {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [isSearchOpen, setIsSearchOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');
  const searchInputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 20);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  useEffect(() => {
    if (isSearchOpen && searchInputRef.current) {
      searchInputRef.current.focus();
    }
  }, [isSearchOpen]);

  const searchResults = useMemo(() => {
    if (searchQuery.trim() === '') return { brands: [], products: [] };
    
    const keywords = searchQuery.toLowerCase().split(/\s+/).filter(Boolean);
    
    // Find matching brands
    const matchedBrands = BRANDS.filter(brand => 
      keywords.some(kw => brand.toLowerCase().includes(kw))
    ).slice(0, 3);

    // Find matching products with prioritization
    const matchedProducts = PRODUCTS.filter(product => {
      const nameLower = product.name.toLowerCase();
      const brandLower = product.brand.toLowerCase();
      const catLower = product.category.toLowerCase();
      
      return keywords.every(kw => 
        nameLower.includes(kw) || brandLower.includes(kw) || catLower.includes(kw)
      );
    }).sort((a, b) => {
      const aNameLower = a.name.toLowerCase();
      const bNameLower = b.name.toLowerCase();
      
      // Calculate match score
      const aScore = keywords.reduce((score, kw) => score + (aNameLower.includes(kw) ? 1 : 0), 0);
      const bScore = keywords.reduce((score, kw) => score + (bNameLower.includes(kw) ? 1 : 0), 0);
      
      return bScore - aScore;
    }).slice(0, 5);

    return { brands: matchedBrands, products: matchedProducts };
  }, [searchQuery]);

  const handleSearchSubmit = (e: React.KeyboardEvent<HTMLInputElement>) => {
    if (e.key === 'Enter' && searchQuery.trim()) {
      setIsSearchOpen(false);
      window.location.href = `/shop?q=${encodeURIComponent(searchQuery.trim())}`;
    }
  };

  const handleSearchClose = () => {
    setIsSearchOpen(false);
    setSearchQuery('');
  };

  const hasResults = searchResults.brands.length > 0 || searchResults.products.length > 0;

  return (
    <div className="fixed top-0 left-0 right-0 z-50 flex flex-col transition-all duration-300">
      <div className={`w-full text-center py-2 text-[10px] tracking-[0.2em] bg-[#1A1F0E] text-[#A8A490] border-b border-[#3D4A25] uppercase transition-all duration-500 ${scrolled ? 'opacity-0 h-0 py-0 overflow-hidden border-none' : 'opacity-90'}`}>
        Complimentary Delivery Across Egypt
      </div>
      <header className={`transition-all duration-500 border-b border-[#3D4A25] flex items-center justify-between px-6 lg:px-10 ${scrolled ? 'bg-[#1A1F0E]/98 py-3 lg:py-4 shadow-xl' : 'bg-[#1A1F0E]/90 backdrop-blur-md py-4 lg:py-8'}`}>
        {/* Mobile Menu Icon */}
        <div className="lg:hidden flex items-center flex-1">
          <button 
            onClick={() => setIsMobileMenuOpen(true)}
            className="p-2 -ml-2 text-[#E8E4D8] hover:text-[#A8A490] transition-colors"
          >
            <Menu className="w-6 h-6" />
          </button>
        </div>

        {/* Logo */}
        <div className={`flex flex-col items-center justify-center lg:flex-1 lg:items-start transition-all duration-500 ${scrolled ? 'scale-90' : 'scale-100'}`}>
          <Link href="/" className="flex flex-col items-center lg:items-start group">
            <div className="flex flex-col items-center lg:items-start gap-1">
              <div className="logo-oval text-[#E8E4D8] font-serif transition-colors group-hover:bg-[#E8E4D8] group-hover:text-[#0F1206]">Alx</div>
              <div className="font-serif text-xl lg:text-2xl font-semibold tracking-[0.2em] text-[#E8E4D8] leading-none uppercase">Axlans</div>
            </div>
          </Link>
        </div>

        {/* Desktop Navigation */}
        <nav className="hidden lg:flex flex-[2] items-center justify-center space-x-10 text-[11px] uppercase tracking-[0.25em] font-medium">
          <Link href="/" className="nav-link-elegant">Home</Link>
          <Link href="/shop" className="nav-link-elegant">Shop</Link>
          
          <div className="relative group">
            <Link href="/brand" className="nav-link-elegant flex items-center gap-1.5 py-4">
              Brands <ChevronDown className="w-3 h-3 transition-transform group-hover:rotate-180" />
            </Link>
            
            {/* Mega Menu Dropdown */}
            <div className="absolute top-full left-1/2 -translate-x-1/2 w-[800px] bg-[#0F1206] border border-[#3D4A25] p-10 opacity-0 invisible group-hover:opacity-100 group-hover:visible transition-all duration-300 shadow-[0_20px_50px_rgba(0,0,0,0.5)] transform translate-y-2 group-hover:translate-y-0">
              <div className="grid grid-cols-4 gap-x-12 gap-y-10">
                <div className="col-span-3 grid grid-cols-3 gap-y-6">
                  {[
                    "Alexander McQueen", "Gucci", "Zegna", "Moncler", 
                    "Prada", "Louis Vuitton", "Hermès", "Boss",
                    "Valentino", "Giuseppe Zanotti", "Balenciaga", "Nike"
                  ].map(brand => (
                    <Link key={brand} href={`/brand/${brand.toLowerCase()}`} className="text-[#A8A490] hover:text-[#E8E4D8] text-[12px] tracking-widest whitespace-nowrap transition-colors uppercase font-light">
                      {brand}
                    </Link>
                  ))}
                </div>
                <div className="col-span-1 border-l border-[#3D4A25] pl-10 flex flex-col justify-between">
                  <div>
                    <h4 className="text-[#E8E4D8] text-[10px] tracking-[0.3em] uppercase mb-4 font-bold border-b border-[#3D4A25] pb-2">Collections</h4>
                    <Link href="/new-arrivals" className="block text-[#A8A490] hover:text-[#E8E4D8] text-[10px] uppercase tracking-widest mb-3">Summer 2026</Link>
                    <Link href="/new-arrivals" className="block text-[#A8A490] hover:text-[#E8E4D8] text-[10px] uppercase tracking-widest">Heritage Edit</Link>
                  </div>
                  <Link href="/brand" className="text-[9px] tracking-widest text-[#E8E4D8] hover:text-[#A8A490] transition-colors uppercase underline underline-offset-8">Explore All</Link>
                </div>
              </div>
            </div>
          </div>

          <Link href="/new-arrivals" className="nav-link-elegant">New</Link>
          <Link href="/sale" className="text-red-500 hover:text-red-400 transition-colors nav-link-elegant">Sale</Link>
          <Link href="/contact" className="nav-link-elegant">Contact</Link>
        </nav>

        {/* Icons */}
        <div className="flex items-center space-x-6 lg:flex-1 justify-end text-[#E8E4D8]">
          <button 
            onClick={() => setIsSearchOpen(true)}
            className="p-2 hover:text-[#A8A490] transition-colors relative group"
          >
            <Search className="w-5 h-5 lg:w-4 lg:h-4" />
            <span className="absolute -bottom-1 left-1/2 w-0 h-[1px] bg-[#A8A490] transition-all group-hover:w-full group-hover:left-0"></span>
          </button>
          
          <Link href="/wishlist" className="hidden lg:block p-2 hover:text-[#A8A490] transition-colors relative group">
            <Heart className="w-4 h-4" />
            <span className="absolute -bottom-1 left-1/2 w-0 h-[1px] bg-[#A8A490] transition-all group-hover:w-full group-hover:left-0"></span>
          </Link>

          <div className="relative group">
            <button className="p-2 hover:text-[#A8A490] transition-colors">
              <ShoppingBag className="w-5 h-5 lg:w-4 lg:h-4" />
            </button>
            <span className="absolute -top-1 -right-1 bg-[#4A5A25] text-[8px] w-4 h-4 flex items-center justify-center rounded-full text-white font-bold border border-[#1A1F0E]">2</span>
          </div>

          <button className="hidden lg:block p-2 hover:text-[#A8A490] transition-colors">
            <User className="w-4 h-4" />
          </button>
        </div>
      </header>

      {/* Search Overlay */}
      <AnimatePresence>
        {isSearchOpen && (
          <motion.div 
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            className="absolute inset-0 bg-[#1A1F0E] z-[60] flex flex-col px-6 lg:px-10 py-4 lg:py-8"
          >
            <div className="flex items-center justify-between w-full max-w-7xl mx-auto border-b border-[#3D4A25] pb-4">
              <div className="flex items-center flex-1">
                <Search className="w-5 h-5 text-[#A8A490] mr-4" />
                <input 
                  ref={searchInputRef}
                  type="text"
                  placeholder="Search brands, products..."
                  className="bg-transparent border-none outline-none text-[#E8E4D8] font-serif text-xl lg:text-3xl placeholder-[#4A5A25] w-full"
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  onKeyDown={handleSearchSubmit}
                />
              </div>
              <button 
                onClick={handleSearchClose}
                className="p-2 text-[#E8E4D8] hover:text-white transition-colors"
              >
                <X className="w-6 h-6" />
              </button>
            </div>

            {/* Search Results Dropdown */}
            {hasResults && (
              <motion.div 
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                className="mt-6 w-full max-w-4xl mx-auto bg-[#0F1206] border border-[#3D4A25] p-8 shadow-2xl overflow-y-auto max-h-[70vh] custom-scrollbar"
              >
                <div className="grid grid-cols-1 md:grid-cols-4 gap-10">
                  {/* Left Column: Brands & Suggestions */}
                  <div className="md:col-span-1 border-r border-[#1A1F0E] pr-6">
                    {searchResults.brands.length > 0 && (
                      <div className="mb-8">
                        <h3 className="text-[#4A5A25] text-[9px] tracking-[0.3em] uppercase mb-4 font-bold">Suggested Brands</h3>
                        <div className="flex flex-col gap-3">
                          {searchResults.brands.map(brand => (
                            <Link 
                              key={brand}
                              href={`/brand/${brand.toLowerCase()}`}
                              onClick={handleSearchClose}
                              className="text-[#E8E4D8] text-sm hover:text-white transition-colors flex items-center gap-2 group"
                            >
                              <span className="w-1.5 h-1.5 bg-[#4A5A25] rounded-full group-hover:bg-[#E8E4D8] transition-colors"></span>
                              {brand}
                            </Link>
                          ))}
                        </div>
                      </div>
                    )}
                    
                    <div>
                      <h3 className="text-[#4A5A25] text-[9px] tracking-[0.3em] uppercase mb-4 font-bold">Quick Links</h3>
                      <div className="flex flex-col gap-3">
                        <Link href="/new-arrivals" onClick={handleSearchClose} className="text-[#A8A490] text-xs hover:text-[#E8E4D8]">New Arrivals</Link>
                        <Link href="/sale" onClick={handleSearchClose} className="text-[#A8A490] text-xs hover:text-[#E8E4D8]">Luxury Sale</Link>
                        <Link href="/shop" onClick={handleSearchClose} className="text-[#A8A490] text-xs hover:text-[#E8E4D8]">All Collections</Link>
                      </div>
                    </div>
                  </div>

                  {/* Right Column: Products */}
                  <div className="md:col-span-3">
                    <h3 className="text-[#4A5A25] text-[9px] tracking-[0.3em] uppercase mb-6 font-bold flex justify-between items-center">
                      Products 
                      <span className="text-[8px] font-normal lowercase tracking-normal text-[#2B3418]">{searchResults.products.length} matches found</span>
                    </h3>
                    <div className="flex flex-col gap-4">
                      {searchResults.products.map((product) => (
                        <Link 
                          key={product.id} 
                          href={`/product/${product.id}`}
                          onClick={handleSearchClose}
                          className="flex items-center gap-6 group hover:bg-[#1A1F0E]/50 p-3 -m-3 transition-all duration-300 border border-transparent hover:border-[#3D4A25] rounded-sm"
                        >
                          <div className="relative w-20 h-20 bg-[#1A1F0E] overflow-hidden shrink-0">
                            <Image 
                              src={product.images[0]} 
                              alt={product.name}
                              fill
                              className="object-cover transition-transform duration-700 group-hover:scale-110"
                              referrerPolicy="no-referrer"
                            />
                            {product.isNewArrival && (
                              <div className="absolute top-0 right-0 bg-[#E8E4D8] text-[#1A1F0E] text-[7px] uppercase tracking-[0.2em] px-1.5 py-0.5 font-bold">
                                New
                              </div>
                            )}
                          </div>
                          <div className="flex flex-col flex-1 min-w-0">
                            <div className="flex items-center gap-3 mb-1">
                              <span className="text-[#A8A490] text-[9px] uppercase tracking-[0.2em] font-medium">{product.brand}</span>
                              <span className="text-[#4A5A25] text-[8px] uppercase tracking-[0.1em] border border-[#3D4A25] px-1.5 py-0.5 rounded-sm">{product.category}</span>
                            </div>
                            <h4 className="text-[#E8E4D8] text-sm lg:text-base font-serif tracking-wide truncate group-hover:text-white transition-colors">{product.name}</h4>
                          </div>
                          <div className="text-[#E8E4D8] text-[12px] font-mono font-medium whitespace-nowrap bg-[#1A1F0E] px-3 py-1.5 border border-[#3D4A25]">
                            {product.price.toLocaleString()} EGP
                          </div>
                        </Link>
                      ))}

                      <div className="pt-6 mt-4 border-t border-[#1A1F0E] flex justify-center">
                        <Link 
                          href={`/shop?q=${searchQuery}`}
                          onClick={handleSearchClose}
                          className="group flex items-center gap-3 text-[10px] uppercase tracking-[0.3em] text-[#E8E4D8] bg-[#1A1F0E] border border-[#3D4A25] px-10 py-4 hover:bg-[#E8E4D8] hover:text-[#1A1F0E] transition-all duration-500 shadow-lg"
                        >
                          View All {searchResults.products.length > 0 ? `(${searchResults.products.length}+)` : ''} Results
                          <Search className="w-3 h-3 group-hover:scale-110 transition-transform" />
                        </Link>
                      </div>
                    </div>
                  </div>
                </div>
              </motion.div>
            )}

            {searchQuery && !hasResults && (
              <div className="mt-20 text-center">
                <p className="text-[#A8A490] font-serif text-lg">No results found for &quot;{searchQuery}&quot;</p>
                <p className="text-[#4A5A25] text-[11px] uppercase tracking-widest mt-2">Try checking the spelling or use more general terms</p>
              </div>
            )}
          </motion.div>
        )}
      </AnimatePresence>

      <MobileMenu 
        isOpen={isMobileMenuOpen} 
        onClose={() => setIsMobileMenuOpen(false)} 
      />
    </div>
  );
}

