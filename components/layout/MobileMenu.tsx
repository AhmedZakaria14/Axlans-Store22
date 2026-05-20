'use client';

import { motion, AnimatePresence } from 'motion/react';
import { X, ChevronRight, Search, Heart, User, Instagram, Facebook, Twitter } from 'lucide-react';
import Link from 'next/link';

interface MobileMenuProps {
  isOpen: boolean;
  onClose: () => void;
}

const menuItems = [
  { name: 'Home', href: '/' },
  { name: 'Shop All', href: '/shop' },
  { name: 'New Arrivals', href: '/new-arrivals' },
  { name: 'Brands', href: '/brand', hasSubmenu: true },
  { name: 'Sale', href: '/sale', isSpecial: true },
  { name: 'Contact', href: '/contact' },
  { name: 'About Us', href: '/about' },
  { name: 'FAQ', href: '/faq' },
];

export default function MobileMenu({ isOpen, onClose }: MobileMenuProps) {
  return (
    <AnimatePresence>
      {isOpen && (
        <>
          {/* Overlay */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
            className="fixed inset-0 bg-[#0F1206]/80 backdrop-blur-sm z-[60]"
          />

          {/* Menu Panel */}
          <motion.div
            initial={{ x: '-100%' }}
            animate={{ x: 0 }}
            exit={{ x: '-100%' }}
            transition={{ type: 'spring', damping: 25, stiffness: 200 }}
            className="fixed top-0 left-0 bottom-0 w-[85%] max-w-[400px] bg-[#1A1F0E] z-[70] flex flex-col shadow-2xl border-r border-[#3D4A25]"
          >
            {/* Header */}
            <div className="flex items-center justify-between p-6 border-b border-[#3D4A25]">
              <div className="font-serif text-xl tracking-wider text-[#E8E4D8] uppercase font-bold">Menu</div>
              <button onClick={onClose} className="p-2 text-[#E8E4D8] hover:bg-[#3D4A25]/30 rounded-full transition-colors">
                <X className="w-6 h-6" />
              </button>
            </div>

            {/* Navigation */}
            <div className="flex-1 overflow-y-auto py-4">
              <nav className="flex flex-col">
                {menuItems.map((item, index) => (
                  <motion.div
                    key={item.href}
                    initial={{ opacity: 0, x: -20 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: 0.1 + index * 0.05 }}
                  >
                    <Link
                      href={item.href}
                      onClick={onClose}
                      className={`flex items-center justify-between px-8 py-4 text-sm tracking-[0.2em] uppercase transition-colors ${
                        item.isSpecial ? 'text-red-400' : 'text-[#E8E4D8] hover:text-[#A8A490]'
                      } border-b border-[#3D4A25]/30`}
                    >
                      <span>{item.name}</span>
                      <ChevronRight className="w-4 h-4 opacity-30" />
                    </Link>
                  </motion.div>
                ))}
              </nav>
              
              {/* Extra links */}
              <div className="p-8 mt-4 grid grid-cols-3 gap-4">
                <button className="flex flex-col items-center gap-2 text-[#A8A490] hover:text-[#E8E4D8]">
                  <div className="p-3 bg-[#3D4A25]/20 rounded-full">
                    <Search className="w-5 h-5" />
                  </div>
                  <span className="text-[10px] uppercase tracking-tighter">Search</span>
                </button>
                <button className="flex flex-col items-center gap-2 text-[#A8A490] hover:text-[#E8E4D8]">
                  <div className="p-3 bg-[#3D4A25]/20 rounded-full">
                    <Heart className="w-5 h-5" />
                  </div>
                  <span className="text-[10px] uppercase tracking-tighter">Wislist</span>
                </button>
                <button className="flex flex-col items-center gap-2 text-[#A8A490] hover:text-[#E8E4D8]">
                  <div className="p-3 bg-[#3D4A25]/20 rounded-full">
                    <User className="w-5 h-5" />
                  </div>
                  <span className="text-[10px] uppercase tracking-tighter">Account</span>
                </button>
              </div>
            </div>

            {/* Footer */}
            <div className="p-8 bg-[#0F1206]/50 border-t border-[#3D4A25]">
              <div className="flex justify-center gap-6 mb-6">
                <Instagram className="w-5 h-5 text-[#A8A490] hover:text-[#E8E4D8] cursor-pointer" />
                <Facebook className="w-5 h-5 text-[#A8A490] hover:text-[#E8E4D8] cursor-pointer" />
                <Twitter className="w-5 h-5 text-[#A8A490] hover:text-[#E8E4D8] cursor-pointer" />
              </div>
              <p className="text-[9px] text-[#A8A490] text-center uppercase tracking-[0.2em]">
                &copy; 2026 Axlans Store. Alexandria, Egypt.
              </p>
            </div>
          </motion.div>
        </>
      )}
    </AnimatePresence>
  );
}
