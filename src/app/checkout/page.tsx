'use client';

import { useState } from 'react';
import { useCartStore } from '../../store/cartStore';
import Image from 'next/image';
import Link from 'next/link';
import { CheckCircle2 } from 'lucide-react';

export default function CheckoutPage() {
  const { items, clearCart } = useCartStore();
  const [isSuccess, setIsSuccess] = useState(false);
  const [formData, setFormData] = useState({
    name: '',
    phone: '',
    address: '',
    governorate: ''
  });

  const total = items.reduce((acc, item) => acc + item.product.price * item.quantity, 0);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if(items.length === 0) return;
    
    // Simulate order placement
    setTimeout(() => {
      setIsSuccess(true);
      clearCart();
    }, 1000);
  };

  if (isSuccess) {
    return (
      <div className="min-h-screen flex flex-col items-center justify-center px-4 pt-24 pb-12 bg-gray-50">
        <div className="bg-white p-12 rounded-lg shadow-sm text-center max-w-lg w-full">
          <CheckCircle2 className="w-20 h-20 text-green-500 mx-auto mb-6" />
          <h1 className="text-3xl font-bold uppercase tracking-tight mb-4">Order Confirmed!</h1>
          <p className="text-gray-500 mb-8 leading-relaxed">
            Thank you for shopping with LUXE. Your order has been placed successfully and will be delivered to your address soon.
          </p>
          <Link href="/" className="inline-block bg-black text-white px-8 py-4 font-semibold uppercase tracking-widest hover:bg-[#D4AF37] transition-all">
            Continue Shopping
          </Link>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen pt-28 pb-24 px-4 md:px-8 bg-gray-50">
      <div className="container mx-auto max-w-6xl">
        <h1 className="text-3xl font-bold uppercase tracking-tight mb-10 text-center">Checkout</h1>
        
        <div className="flex flex-col lg:flex-row gap-12">
          {/* Form */}
          <div className="flex-1 bg-white p-8 shadow-sm">
            <h2 className="text-xl font-semibold mb-6 uppercase tracking-wider border-b pb-4">Shipping Details</h2>
            <form onSubmit={handleSubmit} className="space-y-6">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">Full Name</label>
                <input 
                  required
                  type="text" 
                  className="w-full border border-gray-300 px-4 py-3 focus:outline-none focus:border-black transition-colors"
                  placeholder="Enter your full name"
                  value={formData.name}
                  onChange={(e) => setFormData({...formData, name: e.target.value})}
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">Phone Number</label>
                <input 
                  required
                  type="tel" 
                  className="w-full border border-gray-300 px-4 py-3 focus:outline-none focus:border-black transition-colors"
                  placeholder="Enter your phone number"
                  value={formData.phone}
                  onChange={(e) => setFormData({...formData, phone: e.target.value})}
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">Governorate / City</label>
                <input 
                  required
                  type="text" 
                  className="w-full border border-gray-300 px-4 py-3 focus:outline-none focus:border-black transition-colors"
                  placeholder="e.g. Cairo"
                  value={formData.governorate}
                  onChange={(e) => setFormData({...formData, governorate: e.target.value})}
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">Full Address</label>
                <textarea 
                  required
                  rows={3}
                  className="w-full border border-gray-300 px-4 py-3 focus:outline-none focus:border-black transition-colors"
                  placeholder="Street name, building number, apartment"
                  value={formData.address}
                  onChange={(e) => setFormData({...formData, address: e.target.value})}
                />
              </div>
              
              <div className="pt-6">
                <button 
                  type="submit" 
                  disabled={items.length === 0}
                  className="w-full bg-black text-white px-8 py-4 font-semibold uppercase tracking-widest hover:bg-[#D4AF37] transition-all disabled:opacity-50 disabled:cursor-not-allowed"
                >
                  Place Order (Cash on Delivery)
                </button>
              </div>
            </form>
          </div>

          {/* Order Summary */}
          <div className="w-full lg:w-[400px]">
            <div className="bg-white p-8 shadow-sm sticky top-32">
              <h2 className="text-xl font-semibold mb-6 uppercase tracking-wider border-b pb-4">Order Summary</h2>
              
              <div className="space-y-4 mb-6 max-h-[40vh] overflow-y-auto pr-2">
                {items.length === 0 ? (
                  <p className="text-gray-500">Your cart is empty.</p>
                ) : (
                  items.map((item, idx) => (
                    <div key={idx} className="flex gap-4">
                      <div className="relative w-16 h-20 bg-gray-100 shrink-0">
                        <Image src={item.product.images[0]} alt={item.product.name} fill className="object-cover" />
                      </div>
                      <div className="flex-1">
                        <h4 className="text-sm font-medium leading-tight">{item.product.name}</h4>
                        <p className="text-xs text-gray-500 mt-1">Qty: {item.quantity} | {item.selectedSize}</p>
                        <p className="text-sm font-semibold mt-1">${(item.product.price * item.quantity).toFixed(2)}</p>
                      </div>
                    </div>
                  ))
                )}
              </div>

              <div className="border-t pt-4 space-y-3">
                <div className="flex justify-between text-sm">
                  <span className="text-gray-500">Subtotal</span>
                  <span className="font-semibold">${total.toFixed(2)}</span>
                </div>
                <div className="flex justify-between text-sm">
                  <span className="text-gray-500">Shipping</span>
                  <span className="font-semibold text-green-600">Free</span>
                </div>
                <div className="flex justify-between text-lg font-bold border-t pt-4 mt-2">
                  <span>Total</span>
                  <span>${total.toFixed(2)}</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
