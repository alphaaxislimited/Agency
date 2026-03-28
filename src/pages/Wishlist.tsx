import { Link } from 'react-router-dom';
import { Heart, Trash2, ShoppingBag, ArrowLeft } from 'lucide-react';
import { useWishlistStore } from '../store/cartStore';
import { useCartStore } from '../store/cartStore';

export default function Wishlist() {
  const { items, removeItem } = useWishlistStore();
  const { addItem } = useCartStore();

  if (items.length === 0) {
    return (
      <div className="min-h-screen bg-[#FFFBF7] pt-28 pb-20 flex items-center justify-center">
        <div className="max-w-md mx-auto text-center px-4">
          <div className="w-24 h-24 mx-auto mb-6 rounded-full bg-[#F5E6D3] flex items-center justify-center">
            <Heart size={48} className="text-[#C4785A]" />
          </div>
          <h1 className="font-['Playfair_Display'] text-2xl font-bold text-[#3D2E29] mb-4">
            Your wishlist is empty
          </h1>
          <p className="text-[#7A6B63] mb-8">
            Save your favorite treats for later by clicking the heart icon.
          </p>
          <Link
            to="/shop"
            className="inline-flex items-center gap-2 px-8 py-4 bg-[#C4785A] text-white rounded-full font-semibold hover:bg-[#A86348] transition-colors"
          >
            <ShoppingBag size={20} />
            Browse Our Menu
          </Link>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-[#FFFBF7] pt-28 pb-20">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        <Link
          to="/shop"
          className="inline-flex items-center gap-2 text-[#7A6B63] hover:text-[#C4785A] mb-8 transition-colors"
        >
          <ArrowLeft size={18} />
          Continue Shopping
        </Link>

        <h1 className="font-['Playfair_Display'] text-3xl font-bold text-[#3D2E29] mb-2">
          My Wishlist
        </h1>
        <p className="text-[#7A6B63] mb-8">{items.length} items saved</p>

        <div className="space-y-4">
          {items.map((product) => (
            <div
              key={product.id}
              className="flex gap-4 bg-white p-4 rounded-2xl border border-[#E8DDD4] hover:shadow-md transition-shadow"
            >
              <Link to={`/product/${product.id}`}>
                <img
                  src={product.image}
                  alt={product.name}
                  className="w-24 h-24 rounded-xl object-cover"
                />
              </Link>
              <div className="flex-1 min-w-0">
                <Link to={`/product/${product.id}`}>
                  <h3 className="font-semibold text-[#3D2E29] hover:text-[#C4785A] transition-colors">
                    {product.name}
                  </h3>
                </Link>
                <p className="text-sm text-[#7A6B63] mt-1 line-clamp-1">
                  {product.description}
                </p>
                <p className="text-lg font-bold text-[#C4785A] mt-2">${product.price}</p>
              </div>
              <div className="flex flex-col gap-2">
                <button
                  onClick={() => {
                    addItem(product);
                    removeItem(product.id);
                  }}
                  className="flex items-center justify-center gap-2 px-4 py-2 bg-[#C4785A] text-white rounded-full text-sm font-medium hover:bg-[#A86348] transition-colors"
                >
                  <ShoppingBag size={16} />
                  Add to Cart
                </button>
                <button
                  onClick={() => removeItem(product.id)}
                  className="flex items-center justify-center gap-2 px-4 py-2 text-[#C75D5D] hover:bg-red-50 rounded-full text-sm font-medium transition-colors"
                >
                  <Trash2 size={16} />
                  Remove
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
