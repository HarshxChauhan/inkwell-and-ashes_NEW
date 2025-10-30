
import React from 'react';
import type { Product } from '../types';
import { Link } from 'react-router-dom';
import { useCart } from '../context/CartContext';
import { useScrollAnimation } from '../hooks/useScrollAnimation';

interface ProductCardProps {
  product: Product;
}

const ProductCard: React.FC<ProductCardProps> = ({ product }) => {
  const { addToCart } = useCart();
  const { ref, isVisible } = useScrollAnimation<HTMLDivElement>();
  
  return (
    <div ref={ref} className={`group relative opacity-0 ${isVisible ? 'animate-fadeIn' : ''}`}>
      <div className="aspect-square w-full overflow-hidden bg-gray-800">
        <img
          src={product.imageUrl}
          alt={product.name}
          className="h-full w-full object-cover object-center transition-transform duration-500 ease-in-out group-hover:scale-110"
        />
      </div>
      <div className="absolute inset-0 bg-black/30 opacity-0 group-hover:opacity-100 transition-opacity duration-500 flex items-center justify-center">
         <button 
           onClick={() => addToCart(product)}
           className="px-6 py-3 border border-white text-white text-sm uppercase tracking-wider backdrop-blur-sm bg-black/20 hover:bg-white hover:text-black transition-colors duration-300"
         >
           Add to Cart
         </button>
      </div>
      <div className="mt-4 flex justify-between">
        <div>
          <h3 className="text-sm text-brand-off-white">
            <Link to={`/product/${product.id}`}>
              <span aria-hidden="true" className="absolute inset-0" />
              {product.name}
            </Link>
          </h3>
          <p className="mt-1 text-sm text-gray-500">{product.category}</p>
        </div>
        <p className="text-sm font-medium text-brand-off-white">${product.price.toFixed(2)}</p>
      </div>
    </div>
  );
};

export default ProductCard;
