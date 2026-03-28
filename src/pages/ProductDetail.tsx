import { useState } from 'react';
import { useParams, Link } from 'react-router-dom';
import { Star, Heart, Minus, Plus, ShoppingBag, Truck, Clock, Shield, Sparkles, ArrowRight } from 'lucide-react';
import { products } from '../data/products';
import { useCartStore } from '../store/cartStore';
import { useWishlistStore } from '../store/cartStore';
import ProductCard from '../components/ProductCard';

export default function ProductDetail() {
  const { id } = useParams<{ id: string }>();
  const product = products.find((p) => p.id === id);
  const [quantity, setQuantity] = useState(1);
  const [activeTab, setActiveTab] = useState<'description' | 'ingredients' | 'reviews'>('description');
  
  const { addItem } = useCartStore();
  const { isInWishlist, toggleItem } = useWishlistStore();

  if (!product) {
    return (
      <div className="min-h-screen flex items-center justify-center pt-28">
        <div className="text-center">
          <h1 className="font-['Playfair_Display'] text-2xl font-bold text-[#3D2E29] mb-4">
            Product not found
          </h1>
          <Link to="/shop" className="text-[#C4785A] hover:underline">
            Back to shop
          </Link>
        </div>
      </div>
    );
  }

  const relatedProducts = products
    .filter((p) => p.category === product.category && p.id !== product.id)
    .slice(0, 4);

  const handleAddToCart = () => {
    for (let i = 0; i < quantity; i++) {
      addItem(product);
    }
  };

  const dietaryLabels: Record<string, { label: string; icon: string }> = {
    vegetarian: { label: 'Vegetarian', icon: '🥬' },
    vegan: { label: 'Vegan', icon: '🌱' },
    'gluten-free': { label: 'Gluten-Free', icon: '🌾' },
    'nut-free': { label: 'Nut-Free', icon: '🥜' },
  };

  return (
    <div className="min-h-screen bg-[#FFFBF7] pt-28 pb-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Breadcrumb */}
        <nav className="flex items-center gap-2 text-sm text-[#7A6B63] mb-8">
          <Link to="/" className="hover:text-[#C4785A]">Home</Link>
          <span>/</span>
          <Link to="/shop" className="hover:text-[#C4785A]">Shop</Link>
          <span>/</span>
          <Link to={`/shop?category=${product.category}`} className="hover:text-[#C4785A] capitalize">
            {product.category}
          </Link>
          <span>/</span>
          <span className="text-[#3D2E29]">{product.name}</span>
        </nav>

        <div className="grid lg:grid-cols-2 gap-12">
          {/* Image */}
          <div className="space-y-4">
            <div className="aspect-square rounded-3xl overflow-hidden bg-[#F5E6D3]">
              <img
                src={product.image}
                alt={product.name}
                className="w-full h-full object-cover"
              />
            </div>
            {/* Thumbnails */}
            <div className="flex gap-3">
              {[1, 2, 3, 4].map((i) => (
                <button
                  key={i}
                  className="w-20 h-20 rounded-xl overflow-hidden border-2 border-transparent hover:border-[#C4785A] transition-colors"
                >
                  <img
                    src={product.image}
                    alt={`${product.name} view ${i}`}
                    className="w-full h-full object-cover"
                  />
                </button>
              ))}
            </div>
          </div>

          {/* Details */}
          <div className="space-y-6">
            {/* Category & Rating */}
            <div className="flex items-center justify-between">
              <span className="px-3 py-1 bg-[#F5E6D3] text-[#C4785A] rounded-full text-sm font-medium capitalize">
                {product.category}
              </span>
              <div className="flex items-center gap-2">
                <div className="flex">
                  {[...Array(5)].map((_, i) => (
                    <Star
                      key={i}
                      size={18}
                      className={i < Math.floor(product.rating) ? 'text-[#D4A853]' : 'text-gray-300'}
                      fill={i < Math.floor(product.rating) ? '#D4A853' : 'none'}
                    />
                  ))}
                </div>
                <span className="text-sm text-[#7A6B63]">
                  {product.rating} ({product.reviewCount} reviews)
                </span>
              </div>
            </div>

            <h1 className="font-['Playfair_Display'] text-4xl font-bold text-[#3D2E29]">
              {product.name}
            </h1>

            {/* Dietary Tags */}
            <div className="flex flex-wrap gap-2">
              {product.dietary.map((d) => (
                <span
                  key={d}
                  className="px-3 py-1 bg-[#6B8E5A]/10 text-[#6B8E5A] rounded-full text-sm font-medium"
                >
                  {dietaryLabels[d]?.icon} {dietaryLabels[d]?.label}
                </span>
              ))}
            </div>

            {/* Price */}
            <div className="flex items-baseline gap-3">
              <span className="text-4xl font-bold text-[#3D2E29]">
                ${product.price}
              </span>
              <span className="text-lg text-[#7A6B63]">per item</span>
            </div>

            {/* Description */}
            <p className="text-[#7A6B63] leading-relaxed">{product.description}</p>

            {/* AI Badge */}
            <div className="flex items-center gap-3 p-4 bg-gradient-to-r from-[#C4785A]/10 to-[#D4A853]/10 rounded-xl">
              <div className="w-10 h-10 rounded-full bg-white flex items-center justify-center">
                <Sparkles size={20} className="text-[#C4785A]" />
              </div>
              <div>
                <p className="font-medium text-[#3D2E29]">AI-Enhanced Description</p>
                <p className="text-sm text-[#7A6B63]">
                  Perfect for: {product.category === 'cakes' ? 'Celebrations, birthdays, special events' : 
                    product.category === 'pastries' ? 'Breakfast, snacks, with coffee' :
                    product.category === 'breads' ? 'Sandwiches, toast, alongside meals' : 'Any occasion!'}
                </p>
              </div>
            </div>

            {/* Quantity & Add to Cart */}
            <div className="flex flex-col sm:flex-row gap-4 pt-4">
              <div className="flex items-center border border-[#E8DDD4] rounded-full">
                <button
                  onClick={() => setQuantity(Math.max(1, quantity - 1))}
                  className="p-4 hover:bg-[#F5E6D3] rounded-l-full transition-colors"
                >
                  <Minus size={18} />
                </button>
                <span className="w-16 text-center font-semibold">{quantity}</span>
                <button
                  onClick={() => setQuantity(quantity + 1)}
                  className="p-4 hover:bg-[#F5E6D3] rounded-r-full transition-colors"
                >
                  <Plus size={18} />
                </button>
              </div>

              <button
                onClick={handleAddToCart}
                className="flex-1 flex items-center justify-center gap-3 py-4 px-8 bg-[#C4785A] text-white rounded-full font-semibold hover:bg-[#A86348] transition-all hover:shadow-lg"
              >
                <ShoppingBag size={20} />
                Add to Basket
              </button>

              <button
                onClick={() => toggleItem(product)}
                className={`p-4 rounded-full border-2 transition-all ${
                  isInWishlist(product.id)
                    ? 'border-[#C4785A] bg-[#C4785A] text-white'
                    : 'border-[#E8DDD4] text-[#7A6B63] hover:border-[#C4785A]'
                }`}
              >
                <Heart size={20} fill={isInWishlist(product.id) ? 'currentColor' : 'none'} />
              </button>
            </div>

            {/* Trust Badges */}
            <div className="grid grid-cols-3 gap-4 pt-6 border-t border-[#E8DDD4]">
              <div className="text-center">
                <Truck size={24} className="mx-auto text-[#C4785A] mb-2" />
                <p className="text-xs text-[#7A6B63]">Free delivery</p>
                <p className="text-xs font-medium text-[#3D2E29]">Orders $50+</p>
              </div>
              <div className="text-center">
                <Clock size={24} className="mx-auto text-[#C4785A] mb-2" />
                <p className="text-xs text-[#7A6B63]">Same day</p>
                <p className="text-xs font-medium text-[#3D2E29]">Order before 2pm</p>
              </div>
              <div className="text-center">
                <Shield size={24} className="mx-auto text-[#C4785A] mb-2" />
                <p className="text-xs text-[#7A6B63]">Freshness</p>
                <p className="text-xs font-medium text-[#3D2E29]">Guaranteed</p>
              </div>
            </div>
          </div>
        </div>

        {/* Tabs */}
        <div className="mt-16">
          <div className="flex border-b border-[#E8DDD4]">
            {(['description', 'ingredients', 'reviews'] as const).map((tab) => (
              <button
                key={tab}
                onClick={() => setActiveTab(tab)}
                className={`px-6 py-4 font-medium capitalize transition-colors ${
                  activeTab === tab
                    ? 'text-[#C4785A] border-b-2 border-[#C4785A]'
                    : 'text-[#7A6B63] hover:text-[#3D2E29]'
                }`}
              >
                {tab}
              </button>
            ))}
          </div>

          <div className="py-8">
            {activeTab === 'description' && (
              <div className="prose max-w-none">
                <p className="text-[#7A6B63] leading-relaxed">{product.description}</p>
                <p className="text-[#7A6B63] leading-relaxed mt-4">
                  Each {product.name.toLowerCase()} is handcrafted by our expert bakers using 
                  traditional techniques passed down through generations. We source only the finest 
                  ingredients, from organic flour to farm-fresh eggs and premium extracts.
                </p>
              </div>
            )}

            {activeTab === 'ingredients' && (
              <div>
                <h3 className="font-semibold text-[#3D2E29] mb-4">Ingredients</h3>
                <div className="flex flex-wrap gap-2">
                  {product.ingredients.map((ingredient) => (
                    <span
                      key={ingredient}
                      className="px-4 py-2 bg-white border border-[#E8DDD4] rounded-full text-sm text-[#7A6B63]"
                    >
                      {ingredient}
                    </span>
                  ))}
                </div>
                <p className="text-sm text-[#7A6B63] mt-4">
                  Allergens: May contain traces of nuts and gluten.
                </p>
              </div>
            )}

            {activeTab === 'reviews' && (
              <div className="space-y-6">
                {[1, 2, 3].map((i) => (
                  <div key={i} className="p-6 bg-white rounded-2xl border border-[#E8DDD4]">
                    <div className="flex items-center gap-3 mb-4">
                      <img
                        src={`https://i.pravatar.cc/48?img=${i + 20}`}
                        alt="Reviewer"
                        className="w-12 h-12 rounded-full"
                      />
                      <div>
                        <p className="font-semibold text-[#3D2E29]">Verified Customer {i}</p>
                        <div className="flex items-center gap-2">
                          <div className="flex">
                            {[...Array(5)].map((_, j) => (
                              <Star key={j} size={14} className="text-[#D4A853]" fill="#D4A853" />
                            ))}
                          </div>
                          <span className="text-xs text-[#7A6B63]">2 days ago</span>
                        </div>
                      </div>
                    </div>
                    <p className="text-[#7A6B63]">
                      Absolutely delicious! The quality is evident in every bite. Will definitely order again.
                    </p>
                  </div>
                ))}
              </div>
            )}
          </div>
        </div>

        {/* Related Products */}
        {relatedProducts.length > 0 && (
          <div className="mt-16">
            <div className="flex items-center justify-between mb-8">
              <h2 className="font-['Playfair_Display'] text-2xl font-bold text-[#3D2E29]">
                You Might Also Like
              </h2>
              <Link
                to="/shop"
                className="flex items-center gap-2 text-[#C4785A] font-medium hover:gap-4 transition-all"
              >
                View all <ArrowRight size={18} />
              </Link>
            </div>
            <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
              {relatedProducts.map((p, index) => (
                <ProductCard key={p.id} product={p} index={index} />
              ))}
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
