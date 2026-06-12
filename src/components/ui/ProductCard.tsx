'use client';

import { useState } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { motion } from 'framer-motion';
import { Star, ShoppingBag, Eye } from 'lucide-react';
import { Product } from '../../lib/data';
import { useCartStore } from '../../store/cartStore';

export default function ProductCard({ product }: { product: Product }) {
  const [isHovered, setIsHovered] = useState(false);
  const addItem = useCartStore((state) => state.addItem);

  const handleAddToCart = (e: React.MouseEvent) => {
    e.preventDefault(); // Prevent navigating to product page
    addItem({
      product,
      quantity: 1,
      selectedColor: product.colors[0],
      selectedSize: product.sizes[0],
    });
  };

  return (
    <motion.div 
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.5 }}
      className="group relative flex flex-col"
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
    >
      <Link href={`/product/${product.id}`} className="block relative w-full aspect-[3/4] bg-gray-100 overflow-hidden rounded-sm">
        {/* Images */}
        <Image
          src={product.images[0]}
          alt={product.name}
          fill
          className={`object-cover transition-opacity duration-700 ease-in-out ${isHovered ? 'opacity-0' : 'opacity-100'}`}
        />
        {product.images[1] && (
          <Image
            src={product.images[1]}
            alt={`${product.name} alternate view`}
            fill
            className={`object-cover transition-opacity duration-700 ease-in-out absolute inset-0 ${isHovered ? 'opacity-100' : 'opacity-0'}`}
          />
        )}

        {/* Discount Badge */}
        {product.discount && (
          <div className="absolute top-4 left-4 bg-black text-white text-xs px-2 py-1 uppercase font-semibold">
            -{product.discount}%
          </div>
        )}

        {/* Action Buttons */}
        <div className={`absolute bottom-4 left-0 w-full px-4 flex justify-between gap-2 transition-transform duration-300 ${isHovered ? 'translate-y-0 opacity-100' : 'translate-y-4 opacity-0'}`}>
          <button 
            onClick={handleAddToCart}
            className="flex-1 bg-white/90 backdrop-blur-sm text-black py-3 font-semibold text-sm hover:bg-black hover:text-white transition-colors flex items-center justify-center gap-2 rounded-sm"
          >
            <ShoppingBag size={16} /> Add to Cart
          </button>
          <button className="w-12 h-[44px] bg-white/90 backdrop-blur-sm text-black hover:bg-black hover:text-white transition-colors flex items-center justify-center rounded-sm">
            <Eye size={18} />
          </button>
        </div>
      </Link>

      <div className="mt-4 flex flex-col space-y-1">
        <h3 className="text-sm font-medium text-gray-900 group-hover:text-[#D4AF37] transition-colors">{product.name}</h3>
        
        <div className="flex items-center space-x-1">
          <div className="flex text-[#D4AF37]">
            {Array.from({ length: 5 }).map((_, i) => (
              <Star key={i} size={12} fill={i < Math.floor(product.rating) ? "currentColor" : "none"} />
            ))}
          </div>
          <span className="text-xs text-gray-500">({product.rating})</span>
        </div>

        <div className="flex items-center space-x-2">
          <span className="text-md font-semibold">${product.price}</span>
          {product.oldPrice && (
            <span className="text-sm text-gray-400 line-through">${product.oldPrice}</span>
          )}
        </div>
      </div>
    </motion.div>
  );
}
