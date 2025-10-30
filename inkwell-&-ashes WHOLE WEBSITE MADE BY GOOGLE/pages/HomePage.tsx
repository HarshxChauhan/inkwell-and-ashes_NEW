
import React from 'react';
import { Link } from 'react-router-dom';
import { PRODUCTS } from '../constants';
import ProductCard from '../components/ProductCard';
import { useScrollAnimation } from '../hooks/useScrollAnimation';

const AnimatedSection: React.FC<{children: React.ReactNode}> = ({ children }) => {
  const { ref, isVisible } = useScrollAnimation<HTMLDivElement>();
  return (
    <div ref={ref} className={`transition-opacity duration-1000 ${isVisible ? 'opacity-100' : 'opacity-0'}`}>
      {children}
    </div>
  );
};

const HomePage: React.FC = () => {
  const featuredProducts = PRODUCTS.filter(p => p.featured);
  const philosophyRef = useScrollAnimation<HTMLDivElement>();

  return (
    <div className="bg-brand-charcoal">
      {/* Hero Section */}
      <section className="relative h-screen flex items-center justify-center text-center text-white overflow-hidden">
        <div className="absolute inset-0 bg-black">
          <img src="https://picsum.photos/seed/ink/1920/1080" alt="Ink swirling" className="w-full h-full object-cover opacity-30"/>
          <div className="absolute inset-0 bg-gradient-to-t from-brand-charcoal via-transparent to-brand-charcoal"></div>
        </div>
        <div className="relative z-10 p-4 animate-fadeIn">
          <h1 className="text-5xl md:text-7xl font-serif font-bold text-brand-off-white">Where Words Meet Art.</h1>
          <p className="mt-4 text-lg md:text-xl text-gray-300 max-w-2xl mx-auto">
            Luxury stationery for those who write their own story.
          </p>
          <Link
            to="/shop"
            className="mt-8 inline-block px-10 py-4 border border-brand-gold text-brand-gold uppercase tracking-widest text-sm font-semibold hover:bg-brand-gold hover:text-brand-charcoal transition-colors duration-300"
          >
            Shop Now
          </Link>
        </div>
      </section>

      {/* Featured Products Section */}
      <section className="py-20 sm:py-24 lg:py-32 bg-brand-charcoal">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <AnimatedSection>
            <h2 className="text-3xl md:text-4xl font-serif text-center text-brand-off-white mb-12">Featured Collection</h2>
            <div className="grid grid-cols-1 gap-y-10 sm:grid-cols-2 lg:grid-cols-4 gap-x-8">
              {featuredProducts.map(product => (
                <ProductCard key={product.id} product={product} />
              ))}
            </div>
          </AnimatedSection>
        </div>
      </section>

      {/* Philosophy Section */}
       <section className="py-20 sm:py-24 lg:py-32">
        <div ref={philosophyRef.ref} className={`container mx-auto px-4 sm:px-6 lg:px-8 text-center transition-opacity duration-1000 ease-in-out transform ${philosophyRef.isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'}`}>
          <h2 className="text-3xl md:text-4xl font-serif text-brand-gold mb-4">Born from Ink and Imagination</h2>
          <p className="max-w-3xl mx-auto text-lg text-gray-300 leading-relaxed">
            Inkwell & Ashes was founded on a simple belief: the tools we use should be as inspiring as the ideas they help create. We blend vintage artistry with modern minimalism to craft stationery that is not just functional, but an experience. Each piece is a quiet rebellion against the disposable, an invitation to slow down and make your mark with intention and style.
          </p>
        </div>
      </section>
    </div>
  );
};

export default HomePage;
