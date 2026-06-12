'use client';

import { useState, useEffect } from 'react';
import Link from 'next/link';
import { ShoppingBag, Search, User, Menu, X } from 'lucide-react';
import { useCartStore } from '../../store/cartStore';
import { motion, AnimatePresence } from 'framer-motion';

export default function Navbar() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const toggleCart = useCartStore((state) => state.toggleCart);
  const cartItems = useCartStore((state) => state.items);
  
  const cartItemCount = cartItems.reduce((acc, item) => acc + item.quantity, 0);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <header
      className={`fixed top-0 left-0 w-full z-50 transition-all duration-300 ${
        isScrolled ? 'bg-white shadow-md py-4' : 'bg-transparent py-6'
      }`}
    >
      <div className="container mx-auto px-4 md:px-8 flex items-center justify-between">
        {/* Logo */}
        <Link href="/" className="text-2xl font-bold tracking-widest uppercase">
          L U X E
        </Link>

        {/* Desktop Navigation */}
        <nav className="hidden md:flex space-x-8">
          <Link href="/#men" className="text-sm font-medium hover:text-[#D4AF37] transition-colors">Men</Link>
          <Link href="/#women" className="text-sm font-medium hover:text-[#D4AF37] transition-colors">Women</Link>
          <Link href="/#offers" className="text-sm font-medium hover:text-[#D4AF37] transition-colors">Offers</Link>
        </nav>

        {/* Icons */}
        <div className="flex items-center space-x-5">
          <button className="hover:text-[#D4AF37] transition-colors hidden md:block">
            <Search size={20} />
          </button>
          <button className="hover:text-[#D4AF37] transition-colors hidden md:block">
            <User size={20} />
          </button>
          <button onClick={toggleCart} className="hover:text-[#D4AF37] transition-colors relative">
            <ShoppingBag size={20} />
            {cartItemCount > 0 && (
              <span className="absolute -top-2 -right-2 bg-black text-white text-[10px] w-4 h-4 rounded-full flex items-center justify-center">
                {cartItemCount}
              </span>
            )}
          </button>
          <button 
            className="md:hidden hover:text-[#D4AF37] transition-colors"
            onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
          >
            {isMobileMenuOpen ? <X size={24} /> : <Menu size={24} />}
          </button>
        </div>
      </div>

      {/* Mobile Menu */}
      <AnimatePresence>
        {isMobileMenuOpen && (
          <motion.div 
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            className="md:hidden bg-white border-t border-gray-100 absolute w-full left-0 top-full"
          >
            <div className="flex flex-col py-4 px-4 space-y-4">
              <Link href="/#men" onClick={() => setIsMobileMenuOpen(false)} className="text-lg font-medium border-b border-gray-100 pb-2">Men</Link>
              <Link href="/#women" onClick={() => setIsMobileMenuOpen(false)} className="text-lg font-medium border-b border-gray-100 pb-2">Women</Link>
              <Link href="/#offers" onClick={() => setIsMobileMenuOpen(false)} className="text-lg font-medium border-b border-gray-100 pb-2">Offers</Link>
              <div className="flex space-x-4 pt-2">
                <button className="flex items-center space-x-2"><Search size={20} /> <span>Search</span></button>
                <button className="flex items-center space-x-2"><User size={20} /> <span>Account</span></button>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
