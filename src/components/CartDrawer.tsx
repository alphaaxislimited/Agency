import { useCartStore } from '../store/cartStore';
import { X, Plus, Minus, Trash2, ShoppingBag } from 'lucide-react';
import { Link } from 'react-router-dom';

export default function CartDrawer() {
  const { items, isOpen, closeCart, removeItem, updateQuantity, subtotal } = useCartStore();

  return (
    <>
      {/* Backdrop */}
      {isOpen && (
        <div 
          className="fixed inset-0 bg-black/50 z-50 transition-opacity"
          onClick={closeCart}
        />
      )}

      {/* Drawer */}
      <div className={`fixed top-0 right-0 h-full w-full sm:w-96 bg-white shadow-2xl z-50 transform transition-transform duration-300 ${isOpen ? 'translate-x-0' : 'translate-x-full'}`}>
        {/* Header */}
        <div className="flex items-center justify-between p-4 border-b border-amber-200 bg-amber-50">
          <div className="flex items-center gap-2">
            <ShoppingBag className="w-5 h-5 text-amber-600" />
            <h2 className="text-lg font-bold text-amber-900">Your Cart ({items.length})</h2>
          </div>
          <button 
            onClick={closeCart}
            className="p-2 hover:bg-amber-100 rounded-full transition-colors"
          >
            <X className="w-5 h-5 text-amber-700" />
          </button>
        </div>

        {/* Cart Items */}
        <div className="flex flex-col h-[calc(100%-180px)]">
          {items.length === 0 ? (
            <div className="flex-1 flex flex-col items-center justify-center p-8 text-center">
              <div className="w-20 h-20 bg-amber-100 rounded-full flex items-center justify-center mb-4">
                <ShoppingBag className="w-10 h-10 text-amber-400" />
              </div>
              <h3 className="text-lg font-medium text-amber-900 mb-2">Your cart is empty</h3>
              <p className="text-amber-600 mb-6">Discover our delicious treats and add them to your cart!</p>
              <Link 
                to="/shop"
                onClick={closeCart}
                className="bg-amber-600 hover:bg-amber-700 text-white px-6 py-2 rounded-lg font-medium transition-colors"
              >
                Browse Menu
              </Link>
            </div>
          ) : (
            <div className="flex-1 overflow-y-auto p-4 space-y-4">
              {items.map((item) => (
                <div key={item.id} className="flex gap-3 bg-amber-50 rounded-xl p-3">
                  <div className="w-20 h-20 rounded-lg overflow-hidden bg-white flex-shrink-0">
                    <img 
                      src={item.image} 
                      alt={item.name} 
                      className="w-full h-full object-cover"
                    />
                  </div>
                  <div className="flex-1 min-w-0">
                    <h3 className="font-medium text-amber-900 truncate">{item.name}</h3>
                    <p className="text-amber-600 text-sm">${item.price.toFixed(2)}</p>
                    
                    <div className="flex items-center justify-between mt-2">
                      <div className="flex items-center gap-2">
                        <button 
                          onClick={() => updateQuantity(item.id, item.quantity - 1)}
                          className="w-7 h-7 flex items-center justify-center bg-white rounded-full border border-amber-200 hover:border-amber-400 transition-colors"
                        >
                          <Minus className="w-3 h-3 text-amber-600" />
                        </button>
                        <span className="w-8 text-center font-medium text-amber-900">{item.quantity}</span>
                        <button 
                          onClick={() => updateQuantity(item.id, item.quantity + 1)}
                          className="w-7 h-7 flex items-center justify-center bg-white rounded-full border border-amber-200 hover:border-amber-400 transition-colors"
                        >
                          <Plus className="w-3 h-3 text-amber-600" />
                        </button>
                      </div>
                      
                      <button 
                        onClick={() => removeItem(item.id)}
                        className="p-1.5 text-red-500 hover:bg-red-50 rounded-lg transition-colors"
                      >
                        <Trash2 className="w-4 h-4" />
                      </button>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>

        {/* Footer */}
        {items.length > 0 && (
          <div className="absolute bottom-0 left-0 right-0 p-4 bg-amber-50 border-t border-amber-200">
            <div className="flex justify-between mb-4">
              <span className="text-amber-700">Subtotal</span>
              <span className="font-bold text-amber-900">${subtotal.toFixed(2)}</span>
            </div>
            <Link 
              to="/checkout"
              onClick={closeCart}
              className="block w-full bg-amber-600 hover:bg-amber-700 text-white text-center py-3 rounded-xl font-medium transition-colors"
            >
              Proceed to Checkout
            </Link>
            <button 
              onClick={closeCart}
              className="w-full mt-2 text-amber-600 hover:text-amber-700 py-2 text-sm font-medium transition-colors"
            >
              Continue Shopping
            </button>
          </div>
        )}
      </div>
    </>
  );
}
