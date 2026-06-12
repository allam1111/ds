import Hero from '../components/ui/Hero';
import ProductCard from '../components/ui/ProductCard';
import { products } from '../lib/data';
import Link from 'next/link';
import Image from 'next/image';

export default function Home() {
  const menProducts = products.filter(p => p.category === 'men').slice(0, 4);
  const womenProducts = products.filter(p => p.category === 'women').slice(0, 4);

  return (
    <div className="min-h-screen">
      <Hero />

      {/* Men Section */}
      <section id="men" className="py-24 px-4 md:px-8 container mx-auto">
        <div className="flex flex-col md:flex-row justify-between items-end mb-12 border-b border-gray-200 pb-4">
          <div>
            <h2 className="text-4xl font-bold uppercase tracking-tight mb-2">Men's Edit</h2>
            <p className="text-gray-500">Discover the new standard in menswear.</p>
          </div>
          <Link href="/category/men" className="text-sm font-semibold uppercase tracking-widest border-b border-black pb-1 hover:text-[#D4AF37] hover:border-[#D4AF37] transition-all">
            View All Men
          </Link>
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-8">
          {menProducts.map(product => (
            <ProductCard key={product.id} product={product} />
          ))}
        </div>
      </section>

      {/* Women Section with Parallax Banner */}
      <section id="women" className="bg-[#f8f8f8] py-24">
        <div className="container mx-auto px-4 md:px-8">
          <div className="flex flex-col md:flex-row justify-between items-end mb-12 border-b border-gray-300 pb-4">
            <div>
              <h2 className="text-4xl font-bold uppercase tracking-tight mb-2">Women's Collection</h2>
              <p className="text-gray-500">Elegance in every thread.</p>
            </div>
            <Link href="/category/women" className="text-sm font-semibold uppercase tracking-widest border-b border-black pb-1 hover:text-[#D4AF37] hover:border-[#D4AF37] transition-all">
              View All Women
            </Link>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-8">
            {womenProducts.map(product => (
              <ProductCard key={product.id} product={product} />
            ))}
          </div>
        </div>
      </section>

      {/* Offers Banner */}
      <section id="offers" className="py-24 px-4 md:px-8 container mx-auto">
        <div className="relative w-full h-[60vh] bg-black overflow-hidden flex items-center justify-center">
          <Image 
            src="/images/products/12.jpeg" 
            alt="Special Offers" 
            fill 
            className="object-cover opacity-50"
          />
          <div className="relative z-10 text-center text-white p-8 max-w-2xl">
            <h3 className="text-[#D4AF37] tracking-[0.2em] text-sm uppercase font-semibold mb-4">Limited Time</h3>
            <h2 className="text-5xl font-bold uppercase tracking-tight mb-6">Mid-Season Sale</h2>
            <p className="text-gray-300 mb-8 text-lg">Up to 40% off selected luxury items. Upgrade your wardrobe today.</p>
            <Link 
              href="#offers" 
              className="inline-block bg-[#D4AF37] text-white px-8 py-3 font-semibold uppercase tracking-widest hover:bg-white hover:text-black transition-all duration-300"
            >
              Discover Offers
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
