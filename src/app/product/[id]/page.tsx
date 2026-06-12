'use client';

import { useState } from 'react';
import Image from 'next/image';
import { useParams } from 'next/navigation';
import { products } from '../../../lib/data';
import { useCartStore } from '../../../store/cartStore';
import { Star, Truck, ShieldCheck, ArrowLeft } from 'lucide-react';
import Link from 'next/link';
import { motion } from 'framer-motion';

export default function ProductDetailPage() {
  const { id } = useParams();
  const product = products.find((p) => p.id === id);
  
  const [activeImage, setActiveImage] = useState(0);
  const [selectedSize, setSelectedSize] = useState(product?.sizes[0] || '');
  const [selectedColor, setSelectedColor] = useState(product?.colors[0] || '');
  const [quantity, setQuantity] = useState(1);
  
  const addItem = useCartStore((state) => state.addItem);

  if (!product) {
    return <div className="min-h-screen flex items-center justify-center">Product not found.</div>;
  }

  const handleAddToCart = () => {
    addItem({
      product,
      quantity,
      selectedSize,
      selectedColor,
    });
  };

  return (
    <div className="min-h-screen pt-28 pb-24 px-4 md:px-8 container mx-auto">
      <Link href="/" className="inline-flex items-center text-sm font-medium text-gray-500 hover:text-black mb-8 transition-colors">
        <ArrowLeft size={16} className="mr-2" /> Back to Collection
      </Link>
      
      <div className="flex flex-col lg:flex-row gap-12">
        {/* Image Gallery */}
        <div className="flex-1 flex flex-col md:flex-row-reverse gap-4">
          <motion.div 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            className="flex-1 relative aspect-[3/4] bg-gray-100 overflow-hidden cursor-crosshair group"
          >
            <Image
              src={product.images[activeImage]}
              alt={product.name}
              fill
              className="object-cover transition-transform duration-500 group-hover:scale-110"
            />
          </motion.div>
          <div className="flex md:flex-col gap-4 overflow-x-auto md:w-24 shrink-0">
            {product.images.map((img, idx) => (
              <button 
                key={idx} 
                onClick={() => setActiveImage(idx)}
                className={`relative w-24 h-32 shrink-0 border-2 transition-all ${activeImage === idx ? 'border-black' : 'border-transparent opacity-60 hover:opacity-100'}`}
              >
                <Image src={img} alt={`Thumbnail ${idx}`} fill className="object-cover" />
              </button>
            ))}
          </div>
        </div>

        {/* Product Info */}
        <div className="flex-1 flex flex-col pt-4">
          <div className="mb-2 flex items-center justify-between">
            <span className="text-xs uppercase tracking-widest text-gray-500">{product.category}</span>
            <div className="flex items-center space-x-1">
              <div className="flex text-[#D4AF37]">
                {Array.from({ length: 5 }).map((_, i) => (
                  <Star key={i} size={14} fill={i < Math.floor(product.rating) ? "currentColor" : "none"} />
                ))}
              </div>
              <span className="text-sm text-gray-500">({product.rating})</span>
            </div>
          </div>
          
          <h1 className="text-3xl md:text-4xl font-bold uppercase tracking-tight mb-4">{product.name}</h1>
          
          <div className="flex items-center space-x-4 mb-6">
            <span className="text-2xl font-semibold">${product.price}</span>
            {product.oldPrice && (
              <span className="text-lg text-gray-400 line-through">${product.oldPrice}</span>
            )}
            {product.discount && (
              <span className="bg-[#D4AF37] text-white text-xs px-2 py-1 uppercase font-semibold">
                Save {product.discount}%
              </span>
            )}
          </div>

          <p className="text-gray-600 mb-8 leading-relaxed">
            {product.description}
          </p>

          <div className="mb-6">
            <div className="flex justify-between items-center mb-2">
              <span className="font-semibold uppercase text-sm tracking-wider">Color</span>
              <span className="text-gray-500 text-sm">{selectedColor}</span>
            </div>
            <div className="flex gap-3">
              {product.colors.map(color => (
                <button
                  key={color}
                  onClick={() => setSelectedColor(color)}
                  className={`w-10 h-10 rounded-full border-2 transition-all ${selectedColor === color ? 'border-black p-[2px]' : 'border-transparent'}`}
                >
                  <span 
                    className="block w-full h-full rounded-full" 
                    style={{ backgroundColor: color.toLowerCase().replace(' ', '') || '#000' }}
                  />
                </button>
              ))}
            </div>
          </div>

          <div className="mb-8">
            <div className="flex justify-between items-center mb-2">
              <span className="font-semibold uppercase text-sm tracking-wider">Size</span>
              <button className="text-sm text-gray-500 underline">Size Guide</button>
            </div>
            <div className="flex flex-wrap gap-3">
              {product.sizes.map(size => (
                <button
                  key={size}
                  onClick={() => setSelectedSize(size)}
                  className={`w-14 h-12 flex items-center justify-center border transition-all ${selectedSize === size ? 'border-black bg-black text-white' : 'border-gray-300 hover:border-black text-gray-700'}`}
                >
                  {size}
                </button>
              ))}
            </div>
          </div>

          <div className="flex gap-4 mb-10">
            <div className="flex items-center border border-gray-300 w-32">
              <button onClick={() => setQuantity(Math.max(1, quantity - 1))} className="px-4 py-3 hover:bg-gray-50 transition-colors">-</button>
              <span className="flex-1 text-center font-semibold">{quantity}</span>
              <button onClick={() => setQuantity(quantity + 1)} className="px-4 py-3 hover:bg-gray-50 transition-colors">+</button>
            </div>
            <button 
              onClick={handleAddToCart}
              className="flex-1 bg-black text-white font-semibold uppercase tracking-widest hover:bg-[#D4AF37] transition-colors"
            >
              Add to Cart
            </button>
          </div>

          {/* Service Promises */}
          <div className="space-y-4 border-t border-gray-200 pt-8">
            <div className="flex items-start gap-4">
              <Truck className="text-gray-400 mt-1" />
              <div>
                <h4 className="font-semibold text-sm">Free Express Shipping</h4>
                <p className="text-xs text-gray-500 mt-1">On orders over $200. Delivery within 2-3 business days.</p>
              </div>
            </div>
            <div className="flex items-start gap-4">
              <ShieldCheck className="text-gray-400 mt-1" />
              <div>
                <h4 className="font-semibold text-sm">Authenticity Guaranteed</h4>
                <p className="text-xs text-gray-500 mt-1">100% genuine luxury products with certificate of authenticity.</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
