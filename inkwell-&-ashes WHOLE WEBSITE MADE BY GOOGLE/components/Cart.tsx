
import React from 'react';
import { useCart } from '../context/CartContext';
import { Link } from 'react-router-dom';

const Cart: React.FC = () => {
  const { isCartOpen, closeCart, cartItems, removeFromCart, updateQuantity, cartTotal } = useCart();

  return (
    <>
      <div 
        className={`fixed inset-0 bg-black/60 z-50 transition-opacity duration-300 ${isCartOpen ? 'opacity-100' : 'opacity-0 pointer-events-none'}`}
        onClick={closeCart}
      />
      <div 
        className={`fixed top-0 right-0 h-full w-full max-w-sm bg-brand-charcoal shadow-2xl z-50 transform transition-transform duration-300 ease-in-out ${isCartOpen ? 'translate-x-0' : 'translate-x-full'}`}
      >
        <div className="flex flex-col h-full">
          <div className="flex items-center justify-between p-6 border-b border-gray-700">
            <h2 className="text-xl font-serif font-bold">Your Cart</h2>
            <button onClick={closeCart} className="text-gray-400 hover:text-white transition-colors">
              <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M6 18L18 6M6 6l12 12" /></svg>
            </button>
          </div>

          {cartItems.length === 0 ? (
            <div className="flex-grow flex flex-col items-center justify-center text-center p-6">
              <p className="text-gray-400 mb-4">Your cart is empty.</p>
              <Link to="/shop" onClick={closeCart} className="px-6 py-2 border border-brand-gold text-brand-gold hover:bg-brand-gold hover:text-brand-charcoal transition-colors duration-300">
                Start Shopping
              </Link>
            </div>
          ) : (
            <>
              <div className="flex-grow overflow-y-auto p-6 space-y-4">
                {cartItems.map(item => (
                  <div key={item.product.id} className="flex space-x-4">
                    <img src={item.product.imageUrl} alt={item.product.name} className="w-20 h-20 object-cover" />
                    <div className="flex-grow">
                      <h3 className="font-semibold">{item.product.name}</h3>
                      <p className="text-sm text-gray-400">${item.product.price.toFixed(2)}</p>
                      <div className="flex items-center mt-2">
                        <input
                          type="number"
                          value={item.quantity}
                          onChange={(e) => updateQuantity(item.product.id, parseInt(e.target.value))}
                          className="w-16 bg-gray-800 text-white text-center border border-gray-700"
                          min="1"
                        />
                        <button onClick={() => removeFromCart(item.product.id)} className="ml-auto text-xs text-gray-500 hover:text-red-500 transition-colors">Remove</button>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
              <div className="p-6 border-t border-gray-700">
                <div className="flex justify-between items-center mb-4">
                  <span className="text-lg">Subtotal</span>
                  <span className="text-lg font-bold">${cartTotal.toFixed(2)}</span>
                </div>
                <button className="w-full bg-brand-gold text-brand-charcoal font-bold py-3 hover:bg-brand-dark-gold transition-colors duration-300">
                  Proceed to Checkout
                </button>
              </div>
            </>
          )}
        </div>
      </div>
    </>
  );
};

export default Cart;
