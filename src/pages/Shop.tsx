import { useState, useMemo } from 'react';
import { Search, SlidersHorizontal } from 'lucide-react';
import { products, categories } from '../data/products';
import ProductCard from '../components/ProductCard';

export default function Shop() {
  const [selectedCategory, setSelectedCategory] = useState<string>('all');
  const [searchQuery, setSearchQuery] = useState('');
  const [sortBy, setSortBy] = useState<'popular' | 'price-low' | 'price-high' | 'rating'>('popular');
  const [dietaryFilter, setDietaryFilter] = useState<string[]>([]);
  const [showFilters, setShowFilters] = useState(false);

  const dietaryOptions = ['vegetarian', 'vegan', 'gluten-free', 'nut-free'];

  const filteredProducts = useMemo(() => {
    let result = [...products];

    // Category filter
    if (selectedCategory !== 'all') {
      result = result.filter((p) => p.category === selectedCategory);
    }

    // Search filter
    if (searchQuery) {
      const query = searchQuery.toLowerCase();
      result = result.filter(
        (p) =>
          p.name.toLowerCase().includes(query) ||
          p.description.toLowerCase().includes(query) ||
          p.ingredients.some((i) => i.toLowerCase().includes(query))
      );
    }

    // Dietary filter
    if (dietaryFilter.length > 0) {
      result = result.filter((p) =>
        dietaryFilter.every((d) => p.dietary.includes(d as any))
      );
    }

    // Sorting
    switch (sortBy) {
      case 'price-low':
        result.sort((a, b) => a.price - b.price);
        break;
      case 'price-high':
        result.sort((a, b) => b.price - a.price);
        break;
      case 'rating':
        result.sort((a, b) => b.rating - a.rating);
        break;
      default:
        result.sort((a, b) => b.reviewCount - a.reviewCount);
    }

    return result;
  }, [selectedCategory, searchQuery, sortBy, dietaryFilter]);

  const toggleDietary = (option: string) => {
    setDietaryFilter((prev) =>
      prev.includes(option) ? prev.filter((d) => d !== option) : [...prev, option]
    );
  };

  return (
    <div className="min-h-screen bg-[#FFFBF7] pt-28 pb-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="mb-8">
          <h1 className="font-['Playfair_Display'] text-4xl font-bold text-[#3D2E29]">
            Our Menu
          </h1>
          <p className="text-[#7A6B63] mt-2">
            {filteredProducts.length} delicious treats waiting for you
          </p>
        </div>

        <div className="flex flex-col lg:flex-row gap-8">
          {/* Sidebar Filters - Desktop */}
          <aside className="hidden lg:block w-64 flex-shrink-0">
            <div className="sticky top-28 space-y-6">
              {/* Categories */}
              <div className="bg-white p-6 rounded-2xl border border-[#E8DDD4]">
                <h3 className="font-semibold text-[#3D2E29] mb-4">Categories</h3>
                <div className="space-y-2">
                  {categories.map((cat) => (
                    <button
                      key={cat.id}
                      onClick={() => setSelectedCategory(cat.id)}
                      className={`w-full text-left px-4 py-2 rounded-lg transition-colors ${
                        selectedCategory === cat.id
                          ? 'bg-[#C4785A] text-white'
                          : 'hover:bg-[#F5E6D3] text-[#7A6B63]'
                      }`}
                    >
                      {cat.name}
                    </button>
                  ))}
                </div>
              </div>

              {/* Dietary */}
              <div className="bg-white p-6 rounded-2xl border border-[#E8DDD4]">
                <h3 className="font-semibold text-[#3D2E29] mb-4">Dietary</h3>
                <div className="space-y-2">
                  {dietaryOptions.map((option) => (
                    <label
                      key={option}
                      className="flex items-center gap-3 cursor-pointer group"
                    >
                      <input
                        type="checkbox"
                        checked={dietaryFilter.includes(option)}
                        onChange={() => toggleDietary(option)}
                        className="w-5 h-5 rounded border-[#E8DDD4] text-[#C4785A] focus:ring-[#C4785A]"
                      />
                      <span className="text-[#7A6B63] group-hover:text-[#3D2E29] capitalize">
                        {option.replace('-', ' ')}
                      </span>
                    </label>
                  ))}
                </div>
              </div>

              {/* Price Range */}
              <div className="bg-white p-6 rounded-2xl border border-[#E8DDD4]">
                <h3 className="font-semibold text-[#3D2E29] mb-4">Price Range</h3>
                <div className="space-y-2">
                  {[
                    { label: 'Under $10', max: 10 },
                    { label: '$10 - $25', min: 10, max: 25 },
                    { label: '$25 - $50', min: 25, max: 50 },
                    { label: 'Over $50', min: 50 },
                  ].map((range) => (
                    <button
                      key={range.label}
                      className="w-full text-left px-4 py-2 rounded-lg hover:bg-[#F5E6D3] text-[#7A6B63] transition-colors"
                    >
                      {range.label}
                    </button>
                  ))}
                </div>
              </div>
            </div>
          </aside>

          {/* Main Content */}
          <main className="flex-1">
            {/* Toolbar */}
            <div className="flex flex-col sm:flex-row gap-4 mb-6">
              {/* Search */}
              <div className="relative flex-1">
                <Search size={20} className="absolute left-4 top-1/2 -translate-y-1/2 text-[#7A6B63]" />
                <input
                  type="text"
                  placeholder="Search treats..."
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  className="w-full pl-12 pr-4 py-3 rounded-full border border-[#E8DDD4] bg-white focus:outline-none focus:ring-2 focus:ring-[#C4785A]/30"
                />
              </div>

              <div className="flex items-center gap-3">
                {/* Mobile Filter Toggle */}
                <button
                  onClick={() => setShowFilters(!showFilters)}
                  className="lg:hidden flex items-center gap-2 px-4 py-3 rounded-full border border-[#E8DDD4] bg-white"
                >
                  <SlidersHorizontal size={18} />
                  Filters
                </button>

                {/* Sort */}
                <select
                  value={sortBy}
                  onChange={(e) => setSortBy(e.target.value as any)}
                  className="px-4 py-3 rounded-full border border-[#E8DDD4] bg-white focus:outline-none focus:ring-2 focus:ring-[#C4785A]/30"
                >
                  <option value="popular">Most Popular</option>
                  <option value="rating">Highest Rated</option>
                  <option value="price-low">Price: Low to High</option>
                  <option value="price-high">Price: High to Low</option>
                </select>
              </div>
            </div>

            {/* Mobile Filters */}
            {showFilters && (
              <div className="lg:hidden mb-6 p-4 bg-white rounded-2xl border border-[#E8DDD4] animate-fadeIn">
                <h3 className="font-semibold text-[#3D2E29] mb-4">Categories</h3>
                <div className="flex flex-wrap gap-2 mb-4">
                  {categories.map((cat) => (
                    <button
                      key={cat.id}
                      onClick={() => setSelectedCategory(cat.id)}
                      className={`px-4 py-2 rounded-full text-sm transition-colors ${
                        selectedCategory === cat.id
                          ? 'bg-[#C4785A] text-white'
                          : 'bg-[#F5E6D3] text-[#7A6B63]'
                      }`}
                    >
                      {cat.name}
                    </button>
                  ))}
                </div>

                <h3 className="font-semibold text-[#3D2E29] mb-4">Dietary</h3>
                <div className="flex flex-wrap gap-2">
                  {dietaryOptions.map((option) => (
                    <button
                      key={option}
                      onClick={() => toggleDietary(option)}
                      className={`px-4 py-2 rounded-full text-sm transition-colors ${
                        dietaryFilter.includes(option)
                          ? 'bg-[#C4785A] text-white'
                          : 'bg-[#F5E6D3] text-[#7A6B63]'
                      }`}
                    >
                      {option.replace('-', ' ')}
                    </button>
                  ))}
                </div>
              </div>
            )}

            {/* Active Filters */}
            {(dietaryFilter.length > 0 || searchQuery) && (
              <div className="flex flex-wrap items-center gap-2 mb-6">
                <span className="text-sm text-[#7A6B63]">Active filters:</span>
                {searchQuery && (
                  <span className="px-3 py-1 bg-[#C4785A]/10 text-[#C4785A] rounded-full text-sm flex items-center gap-1">
                    "{searchQuery}"
                    <button onClick={() => setSearchQuery('')}>×</button>
                  </span>
                )}
                {dietaryFilter.map((d) => (
                  <span
                    key={d}
                    className="px-3 py-1 bg-[#C4785A]/10 text-[#C4785A] rounded-full text-sm capitalize flex items-center gap-1"
                  >
                    {d.replace('-', ' ')}
                    <button onClick={() => toggleDietary(d)}>×</button>
                  </span>
                ))}
                <button
                  onClick={() => {
                    setDietaryFilter([]);
                    setSearchQuery('');
                  }}
                  className="text-sm text-[#C75D5D] hover:underline"
                >
                  Clear all
                </button>
              </div>
            )}

            {/* Products Grid */}
            {filteredProducts.length > 0 ? (
              <div className="grid sm:grid-cols-2 xl:grid-cols-3 gap-6">
                {filteredProducts.map((product, index) => (
                  <ProductCard key={product.id} product={product} index={index} />
                ))}
              </div>
            ) : (
              <div className="text-center py-20">
                <div className="w-24 h-24 mx-auto mb-6 rounded-full bg-[#F5E6D3] flex items-center justify-center">
                  <Search size={40} className="text-[#C4785A]" />
                </div>
                <h3 className="font-['Playfair_Display'] text-xl font-semibold text-[#3D2E29] mb-2">
                  No treats found
                </h3>
                <p className="text-[#7A6B63] mb-4">
                  Try adjusting your filters or search terms
                </p>
                <button
                  onClick={() => {
                    setDietaryFilter([]);
                    setSearchQuery('');
                    setSelectedCategory('all');
                  }}
                  className="px-6 py-3 bg-[#C4785A] text-white rounded-full font-medium hover:bg-[#A86348] transition-colors"
                >
                  Clear All Filters
                </button>
              </div>
            )}
          </main>
        </div>
      </div>
    </div>
  );
}
