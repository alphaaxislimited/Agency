import { Link } from 'react-router-dom';
import { ArrowRight, Sparkles, Truck, Heart, Star, Clock, ChefHat, Wand2 } from 'lucide-react';
import { products, testimonials } from '../data/products';
import ProductCard from '../components/ProductCard';

export default function Home() {
  const featuredProducts = products.slice(0, 4);

  return (
    <div className="min-h-screen">
      {/* Hero Section */}
      <section className="relative min-h-[90vh] flex items-center overflow-hidden bg-gradient-to-br from-[#FFFBF7] via-[#F5E6D3] to-[#FFFBF7]">
        {/* Decorative Elements */}
        <div className="absolute inset-0 overflow-hidden">
          <div className="absolute top-20 left-10 w-72 h-72 bg-[#C4785A]/10 rounded-full blur-3xl" />
          <div className="absolute bottom-20 right-10 w-96 h-96 bg-[#D4A853]/10 rounded-full blur-3xl" />
          <div className="absolute top-40 right-1/4 w-4 h-4 bg-[#C4785A] rounded-full animate-float" />
          <div className="absolute bottom-60 left-1/4 w-3 h-3 bg-[#D4A853] rounded-full animate-float" style={{ animationDelay: '1s' }} />
          <div className="absolute top-1/3 right-20 w-2 h-2 bg-[#C4785A] rounded-full animate-float" style={{ animationDelay: '2s' }} />
        </div>

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20 relative z-10">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            {/* Left Content */}
            <div className="space-y-8 animate-fadeInUp">
              <div className="inline-flex items-center gap-2 px-4 py-2 bg-white/80 backdrop-blur rounded-full text-sm text-[#C4785A] font-medium shadow-sm">
                <Sparkles size={16} />
                Award-Winning Artisan Bakery
              </div>

              <h1 className="font-['Playfair_Display'] text-5xl sm:text-6xl lg:text-7xl font-bold text-[#3D2E29] leading-tight">
                Every Bite Tells a
                <span className="text-[#C4785A] block">Sweet Story</span>
              </h1>

              <p className="text-lg text-[#7A6B63] max-w-lg leading-relaxed">
                Handcrafted cakes, pastries, and breads made fresh daily with locally-sourced ingredients. 
                Create your dream cake with our AI-powered designer.
              </p>

              <div className="flex flex-col sm:flex-row gap-4">
                <Link
                  to="/shop"
                  className="inline-flex items-center justify-center gap-2 px-8 py-4 bg-[#C4785A] text-white rounded-full font-semibold hover:bg-[#A86348] transition-all hover:shadow-lg hover:-translate-y-0.5"
                >
                  Explore Our Menu
                  <ArrowRight size={20} />
                </Link>
                <Link
                  to="/custom-cake"
                  className="inline-flex items-center justify-center gap-2 px-8 py-4 bg-white text-[#3D2E29] rounded-full font-semibold border-2 border-[#E8DDD4] hover:border-[#C4785A] hover:text-[#C4785A] transition-all"
                >
                  <Wand2 size={20} />
                  Design Your Cake
                </Link>
              </div>

              {/* Trust Badges */}
              <div className="flex flex-wrap gap-6 pt-4">
                <div className="flex items-center gap-2 text-sm text-[#7A6B63]">
                  <div className="w-10 h-10 rounded-full bg-[#F5E6D3] flex items-center justify-center">
                    <Truck size={18} className="text-[#C4785A]" />
                  </div>
                  Free Delivery $50+
                </div>
                <div className="flex items-center gap-2 text-sm text-[#7A6B63]">
                  <div className="w-10 h-10 rounded-full bg-[#F5E6D3] flex items-center justify-center">
                    <Heart size={18} className="text-[#C4785A]" />
                  </div>
                  Made with Love
                </div>
                <div className="flex items-center gap-2 text-sm text-[#7A6B63]">
                  <div className="w-10 h-10 rounded-full bg-[#F5E6D3] flex items-center justify-center">
                    <Clock size={18} className="text-[#C4785A]" />
                  </div>
                  Fresh Daily
                </div>
              </div>
            </div>

            {/* Right Content - Hero Image */}
            <div className="relative animate-fadeInUp" style={{ animationDelay: '200ms' }}>
              <div className="relative">
                <div className="absolute inset-0 bg-gradient-to-br from-[#C4785A]/20 to-[#D4A853]/20 rounded-3xl transform rotate-3" />
                <img
                  src="https://images.unsplash.com/photo-1578985545062-69928b1d9587?w=800&h=800&fit=crop"
                  alt="Beautiful decorated cake"
                  className="relative rounded-3xl shadow-2xl w-full object-cover aspect-square"
                />
                {/* Floating Cards */}
                <div className="absolute -left-6 top-1/4 bg-white p-4 rounded-2xl shadow-xl animate-float">
                  <div className="flex items-center gap-3">
                    <div className="w-12 h-12 rounded-full bg-[#D4A853]/20 flex items-center justify-center">
                      <Star size={24} className="text-[#D4A853]" fill="#D4A853" />
                    </div>
                    <div>
                      <p className="font-bold text-[#3D2E29]">4.9 Rating</p>
                      <p className="text-xs text-[#7A6B63]">2,847 reviews</p>
                    </div>
                  </div>
                </div>
                <div className="absolute -right-6 bottom-1/4 bg-white p-4 rounded-2xl shadow-xl animate-float" style={{ animationDelay: '1s' }}>
                  <div className="flex items-center gap-3">
                    <div className="w-12 h-12 rounded-full bg-[#6B8E5A]/20 flex items-center justify-center">
                      <ChefHat size={24} className="text-[#6B8E5A]" />
                    </div>
                    <div>
                      <p className="font-bold text-[#3D2E29]">12+ Years</p>
                      <p className="text-xs text-[#7A6B63]">of experience</p>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Featured Products */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <span className="text-[#C4785A] font-medium">Bestsellers</span>
            <h2 className="font-['Playfair_Display'] text-4xl font-bold text-[#3D2E29] mt-2">
              Fan Favorites
            </h2>
            <p className="text-[#7A6B63] mt-3 max-w-2xl mx-auto">
              Our most-loved treats, handcrafted with the finest ingredients and decades of expertise.
            </p>
          </div>

          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {featuredProducts.map((product, index) => (
              <ProductCard key={product.id} product={product} index={index} />
            ))}
          </div>

          <div className="text-center mt-12">
            <Link
              to="/shop"
              className="inline-flex items-center gap-2 text-[#C4785A] font-semibold hover:gap-4 transition-all"
            >
              View All Products
              <ArrowRight size={20} />
            </Link>
          </div>
        </div>
      </section>

      {/* AI Cake Designer CTA */}
      <section className="py-20 bg-gradient-to-br from-[#3D2E29] to-[#5D4E49] relative overflow-hidden">
        <div className="absolute inset-0 opacity-10">
          <div className="absolute top-10 left-10 text-8xl">🎂</div>
          <div className="absolute bottom-10 right-10 text-8xl">🧁</div>
          <div className="absolute top-1/2 left-1/2 text-8xl">🥐</div>
        </div>

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <div className="space-y-6">
              <div className="inline-flex items-center gap-2 px-4 py-2 bg-[#D4A853]/20 rounded-full text-[#D4A853] text-sm font-medium">
                <Wand2 size={16} />
                AI-Powered Designer
              </div>
              <h2 className="font-['Playfair_Display'] text-4xl sm:text-5xl font-bold text-white">
                Design Your Dream Cake with AI
              </h2>
              <p className="text-lg text-gray-300 leading-relaxed">
                Use our intelligent cake designer to create personalized cakes for any occasion. 
                Choose your shape, flavors, fillings, and decorations. Our AI assistant helps 
                you build the perfect cake and provides real-time pricing.
              </p>
              <ul className="space-y-3 text-gray-300">
                <li className="flex items-center gap-3">
                  <div className="w-6 h-6 rounded-full bg-[#C4785A] flex items-center justify-center">
                    <span className="text-white text-sm">✓</span>
                  </div>
                  6 cake shapes, 12 flavors, unlimited combinations
                </li>
                <li className="flex items-center gap-3">
                  <div className="w-6 h-6 rounded-full bg-[#C4785A] flex items-center justify-center">
                    <span className="text-white text-sm">✓</span>
                  </div>
                  Live price calculator as you design
                </li>
                <li className="flex items-center gap-3">
                  <div className="w-6 h-6 rounded-full bg-[#C4785A] flex items-center justify-center">
                    <span className="text-white text-sm">✓</span>
                  </div>
                  24/7 AI assistant for questions
                </li>
              </ul>
              <Link
                to="/custom-cake"
                className="inline-flex items-center gap-2 px-8 py-4 bg-[#D4A853] text-[#3D2E29] rounded-full font-semibold hover:bg-[#E4B863] transition-all hover:shadow-lg"
              >
                Start Designing
                <ArrowRight size={20} />
              </Link>
            </div>

            <div className="relative">
              <div className="bg-white/10 backdrop-blur rounded-3xl p-6 border border-white/20">
                <img
                  src="https://images.unsplash.com/photo-1558301211-0d8c8ddee6ec?w=600&h=400&fit=crop"
                  alt="Custom cake being designed"
                  className="rounded-2xl w-full object-cover"
                />
                <div className="mt-4 flex items-center justify-between">
                  <div>
                    <p className="text-white font-semibold">AI Estimate</p>
                    <p className="text-[#D4A853] text-2xl font-bold">$65 - $85</p>
                  </div>
                  <div className="flex -space-x-2">
                    {[1, 2, 3, 4].map((i) => (
                      <img
                        key={i}
                        src={`https://i.pravatar.cc/40?img=${i + 10}`}
                        alt={`Customer ${i}`}
                        className="w-10 h-10 rounded-full border-2 border-[#3D2E29]"
                      />
                    ))}
                    <div className="w-10 h-10 rounded-full bg-[#D4A853] border-2 border-[#3D2E29] flex items-center justify-center text-xs font-bold text-[#3D2E29]">
                      +99
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Testimonials */}
      <section className="py-20 bg-[#FFFBF7]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <span className="text-[#C4785A] font-medium">Testimonials</span>
            <h2 className="font-['Playfair_Display'] text-4xl font-bold text-[#3D2E29] mt-2">
              What Our Customers Say
            </h2>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
            {testimonials.map((testimonial, index) => (
              <div
                key={testimonial.id}
                className="bg-white p-6 rounded-2xl border border-[#E8DDD4] hover:shadow-lg transition-shadow"
                style={{ animationDelay: `${index * 100}ms` }}
              >
                <div className="flex gap-1 mb-4">
                  {[...Array(testimonial.rating)].map((_, i) => (
                    <Star key={i} size={16} className="text-[#D4A853]" fill="#D4A853" />
                  ))}
                </div>
                <p className="text-[#7A6B63] mb-4 text-sm leading-relaxed">
                  "{testimonial.text}"
                </p>
                <div className="flex items-center gap-3">
                  <img
                    src={testimonial.image}
                    alt={testimonial.name}
                    className="w-12 h-12 rounded-full object-cover"
                  />
                  <div>
                    <p className="font-semibold text-[#3D2E29]">{testimonial.name}</p>
                    <p className="text-xs text-[#7A6B63]">{testimonial.location}</p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Newsletter */}
      <section className="py-20 bg-[#F5E6D3]">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="font-['Playfair_Display'] text-3xl font-bold text-[#3D2E29] mb-4">
            Get 10% Off Your First Order
          </h2>
          <p className="text-[#7A6B63] mb-8">
            Subscribe to our newsletter for exclusive deals, new menu items, and baking tips.
          </p>
          <form className="flex flex-col sm:flex-row gap-3 max-w-md mx-auto">
            <input
              type="email"
              placeholder="Enter your email"
              className="flex-1 px-6 py-4 rounded-full border border-[#E8DDD4] focus:outline-none focus:ring-2 focus:ring-[#C4785A]/30"
            />
            <button
              type="submit"
              className="px-8 py-4 bg-[#C4785A] text-white rounded-full font-semibold hover:bg-[#A86348] transition-colors"
            >
              Subscribe
            </button>
          </form>
          <p className="text-xs text-[#7A6B63] mt-4">
            No spam, unsubscribe anytime. Privacy guaranteed.
          </p>
        </div>
      </section>
    </div>
  );
}
