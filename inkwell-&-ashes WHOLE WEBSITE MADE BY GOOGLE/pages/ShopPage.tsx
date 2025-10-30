
import React, { useState, useMemo } from 'react';
import { PRODUCTS } from '../constants';
import ProductCard from '../components/ProductCard';
import { ProductCategory } from '../types';

const ShopPage: React.FC = () => {
  const [activeFilter, setActiveFilter] = useState<ProductCategory | 'All'>('All');

  const filters: ['All', ...ProductCategory[]] = ['All', ...Object.values(ProductCategory)];

  const filteredProducts = useMemo(() => {
    if (activeFilter === 'All') {
      return PRODUCTS;
    }
    return PRODUCTS.filter(product => product.category === activeFilter);
  }, [activeFilter]);

  return (
    <div className="bg-brand-charcoal min-h-screen">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="text-center mb-12 animate-fadeIn">
          <h1 className="text-4xl md:text-5xl font-serif text-brand-off-white">Our Collection</h1>
          <p className="mt-2 text-gray-400">Discover tools forged for the modern scribe.</p>
        </div>

        <div className="flex justify-center flex-wrap gap-2 md:gap-4 mb-12 animate-fadeIn" style={{ animationDelay: '200ms' }}>
          {filters.map(filter => (
            <button
              key={filter}
              onClick={() => setActiveFilter(filter)}
              className={`px-4 py-2 text-sm uppercase tracking-wider transition-colors duration-300 ${
                activeFilter === filter
                  ? 'bg-brand-gold text-brand-charcoal'
                  : 'bg-transparent border border-gray-600 text-gray-400 hover:border-brand-gold hover:text-brand-gold'
              }`}
            >
              {filter}
            </button>
          ))}
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-x-8 gap-y-12">
          {filteredProducts.map(product => (
            <ProductCard key={product.id} product={product} />
          ))}
        </div>
      </div>
    </div>
  );
};

export default ShopPage;
