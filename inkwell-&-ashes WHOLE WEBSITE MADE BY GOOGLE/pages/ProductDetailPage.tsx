
import React, { useState } from 'react';
import { useParams } from 'react-router-dom';
import { PRODUCTS } from '../constants';
import { useCart } from '../context/CartContext';

const ProductDetailPage: React.FC = () => {
  const { id } = useParams<{ id: string }>();
  const product = PRODUCTS.find(p => p.id === parseInt(id || ''));
  const { addToCart } = useCart();
  const [quantity, setQuantity] = useState(1);

  if (!product) {
    return (
      <div className="flex items-center justify-center h-screen bg-brand-charcoal text-white">
        <h1 className="text-2xl font-serif">Product not found</h1>
      </div>
    );
  }
  
  const handleAddToCart = () => {
    addToCart(product, quantity);
  };

  return (
    <div className="bg-brand-charcoal min-h-screen py-16 sm:py-24">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-12 items-start">
          <div className="animate-fadeIn">
            <img src={product.imageUrl} alt={product.name} className="w-full h-auto object-cover aspect-square" />
          </div>
          <div className="animate-fadeIn" style={{ animationDelay: '200ms' }}>
            <p className="text-sm uppercase tracking-widest text-brand-gold">{product.category}</p>
            <h1 className="text-4xl md:text-5xl font-serif font-bold text-brand-off-white my-4">{product.name}</h1>
            <p className="text-3xl font-serif text-brand-off-white mb-6">${product.price.toFixed(2)}</p>
            <p className="text-gray-300 leading-relaxed mb-8">{product.description}</p>
            
            <div className="mb-8">
                <h3 className="font-bold text-lg mb-2 text-brand-off-white">Specifications</h3>
                <ul className="list-disc list-inside text-gray-400 space-y-1">
                    {product.specs.map((spec, index) => <li key={index}>{spec}</li>)}
                </ul>
            </div>

            <div className="flex items-center gap-4">
              <input 
                type="number"
                value={quantity}
                onChange={(e) => setQuantity(Math.max(1, parseInt(e.target.value)))}
                className="w-20 h-12 bg-gray-800 text-white text-center border border-gray-700 focus:ring-brand-gold focus:border-brand-gold"
                min="1"
              />
              <button 
                onClick={handleAddToCart}
                className="flex-1 bg-brand-gold text-brand-charcoal font-bold py-3 px-8 text-sm uppercase tracking-wider hover:bg-brand-dark-gold transition-colors duration-300"
              >
                Add to Cart
              </button>
            </div>
             <button className="w-full mt-4 border border-gray-600 text-gray-400 font-bold py-3 px-8 text-sm uppercase tracking-wider hover:border-white hover:text-white transition-colors duration-300">
                Add to Wishlist
              </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ProductDetailPage;
