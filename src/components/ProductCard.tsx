import { Link } from 'react-router-dom';
import { Star, Heart, ShoppingBag, Flame } from 'lucide-react';
import { Product } from '../data/products';
import { useCartStore } from '../store/cartStore';
import { useWishlistStore } from '../store/cartStore';

interface ProductCardProps {
  product: Product;
  index?: number;
}

export default function ProductCard({ product, index = 0 }: ProductCardProps) {
  const { addItem } = useCartStore();
  const { isInWishlist, toggleItem } = useWishlistStore();

  const dietaryIcons: Record<string, { icon: string; color: string }> = {
    vegetarian: { icon: '🥬', color: 'bg-green-100 text-green-700' },
    vegan: { icon: '🌱', color: 'bg-emerald-100 text-emerald-700' },
    'gluten-free': { icon: '🌾', color: 'bg-amber-100 text-amber-700' },
    'nut-free': { icon: '🥜', color: 'bg-orange-100 text-orange-700' },
  };

  return (
    <div
      className="group bg-white rounded-2xl overflow-hidden border border-[#E8DDD4] hover:shadow-xl hover:border-[#C4785A]/30 transition-all duration-300 hover:-translate-y-1"
      style={{ animationDelay: `${index * 100}ms` }}
    >
      {/* Image */}
      <div className="relative aspect-square overflow-hidden bg-[#F5E6D3]">
        <Link to={`/product/${product.id}`}>
          <img
            src={product.image}
            alt={product.name}
            className="w-full h-full object-cover transform group-hover:scale-110 transition-transform duration-500"
          />
        </Link>

        {/* Wishlist Button */}
        <button
          onClick={() => toggleItem(product)}
          className={`absolute top-3 right-3 w-10 h-10 rounded-full flex items-center justify-center transition-all ${
            isInWishlist(product.id)
              ? 'bg-[#C4785A] text-white'
              : 'bg-white/90 text-[#7A6B63] hover:text-[#C4785A]'
          }`}
        >
          <Heart size={18} fill={isInWishlist(product.id) ? 'currentColor' : 'none'} />
        </button>

        {/* Quick Add Button */}
        <button
          onClick={() => addItem(product)}
          className="absolute bottom-3 left-3 right-3 py-3 bg-[#C4785A] text-white rounded-xl font-medium flex items-center justify-center gap-2 opacity-0 translate-y-4 group-hover:opacity-100 group-hover:translate-y-0 transition-all duration-300 hover:bg-[#A86348]"
        >
          <ShoppingBag size={18} />
          Add to Basket
        </button>

        {/* Popular Badge */}
        {product.rating >= 4.8 && (
          <div className="absolute top-3 left-3 px-3 py-1 bg-[#D4A853] text-white text-xs font-semibold rounded-full flex items-center gap-1">
            <Flame size={12} />
            Popular
          </div>
        )}
      </div>

      {/* Content */}
      <div className="p-4">
        {/* Category & Rating */}
        <div className="flex items-center justify-between mb-2">
          <span className="text-xs font-medium text-[#C4785A] uppercase tracking-wide">
            {product.category}
          </span>
          <div className="flex items-center gap-1">
            <Star size={14} className="text-[#D4A853]" fill="#D4A853" />
            <span className="text-sm font-medium text-[#3D2E29]">
              {product.rating}
            </span>
            <span className="text-xs text-[#7A6B63]">
              ({product.reviewCount})
            </span>
          </div>
        </div>

        {/* Name */}
        <Link to={`/product/${product.id}`}>
          <h3 className="font-['Playfair_Display'] text-lg font-semibold text-[#3D2E29] mb-2 hover:text-[#C4785A] transition-colors line-clamp-1">
            {product.name}
          </h3>
        </Link>

        {/* Description */}
        <p className="text-sm text-[#7A6B63] mb-3 line-clamp-2">
          {product.description}
        </p>

        {/* Dietary Tags */}
        <div className="flex flex-wrap gap-1 mb-3">
          {product.dietary.map((tag) => (
            <span
              key={tag}
              className={`px-2 py-0.5 rounded-full text-xs font-medium ${dietaryIcons[tag]?.color || 'bg-gray-100 text-gray-600'}`}
            >
              {dietaryIcons[tag]?.icon} {tag}
            </span>
          ))}
        </div>

        {/* Price */}
        <div className="flex items-center justify-between pt-3 border-t border-[#E8DDD4]">
          <span className="text-xl font-bold text-[#3D2E29]">
            ${product.price}
          </span>
          <span className="text-sm text-[#7A6B63]">
            {product.available ? (
              <span className="text-[#6B8E5A]">● In Stock</span>
            ) : (
              <span className="text-[#C75D5D]">● Out of Stock</span>
            )}
          </span>
        </div>
      </div>
    </div>
  );
}
