import { Award, Users, Clock, Heart } from 'lucide-react';

export default function About() {
  return (
    <div className="min-h-screen bg-[#FFFBF7] pt-28 pb-20">
      {/* Hero */}
      <section className="relative py-20 bg-gradient-to-br from-[#3D2E29] to-[#5D4E49]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <div className="text-white space-y-6">
              <h1 className="font-['Playfair_Display'] text-4xl sm:text-5xl font-bold leading-tight">
                A Family Tradition Since 2012
              </h1>
              <p className="text-lg text-gray-300 leading-relaxed">
                What started as a small kitchen in Brooklyn has grown into a beloved neighborhood bakery. 
                Our commitment to quality ingredients and time-honored techniques remains unchanged.
              </p>
              <p className="text-lg text-gray-300 leading-relaxed">
                Every morning at 4 AM, our bakers begin their work—kneading dough, piping frosting, 
                and crafting the treats that bring joy to our community.
              </p>
            </div>
            <div className="relative">
              <div className="aspect-square rounded-3xl overflow-hidden">
                <img
                  src="https://images.unsplash.com/photo-1556217477-d325251ece38?w=600&h=600&fit=crop"
                  alt="Baker at work"
                  className="w-full h-full object-cover"
                />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Values */}
      <section className="py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="font-['Playfair_Display'] text-3xl font-bold text-[#3D2E29]">
              Our Promise to You
            </h2>
          </div>

          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-8">
            {[
              { icon: Clock, title: 'Fresh Daily', desc: 'Baked fresh every morning, never frozen' },
              { icon: Heart, title: 'Made with Love', desc: 'Handcrafted by skilled artisans' },
              { icon: Award, title: 'Premium Ingredients', desc: 'Organic flour, cage-free eggs, real butter' },
              { icon: Users, title: 'Family Owned', desc: 'Serving our community for over a decade' },
            ].map((value, index) => (
              <div key={index} className="text-center">
                <div className="w-16 h-16 mx-auto mb-4 rounded-full bg-[#F5E6D3] flex items-center justify-center">
                  <value.icon size={28} className="text-[#C4785A]" />
                </div>
                <h3 className="font-semibold text-[#3D2E29] mb-2">{value.title}</h3>
                <p className="text-sm text-[#7A6B63]">{value.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Team */}
      <section className="py-20 bg-[#F5E6D3]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="font-['Playfair_Display'] text-3xl font-bold text-[#3D2E29]">
              Meet Our Team
            </h2>
          </div>

          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-8">
            {[
              { name: 'Maria Sweet', role: 'Head Baker & Founder', img: 30 },
              { name: 'James Chen', role: 'Pastry Chef', img: 51 },
              { name: 'Sofia Rodriguez', role: 'Cake Designer', img: 32 },
            ].map((member, index) => (
              <div key={index} className="bg-white rounded-2xl p-6 text-center">
                <img
                  src={`https://i.pravatar.cc/200?img=${member.img}`}
                  alt={member.name}
                  className="w-32 h-32 mx-auto rounded-full object-cover mb-4"
                />
                <h3 className="font-semibold text-[#3D2E29]">{member.name}</h3>
                <p className="text-sm text-[#C4785A]">{member.role}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-20 bg-[#C4785A]">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="font-['Playfair_Display'] text-3xl font-bold text-white mb-4">
            Come Say Hello!
          </h2>
          <p className="text-lg text-white/80 mb-8">
            Visit us at 123 Baker Street, Brooklyn, NY 11201.<br />
            Open Tuesday-Sunday, 7 AM - 7 PM
          </p>
          <a
            href="https://maps.google.com"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-block px-8 py-4 bg-white text-[#C4785A] rounded-full font-semibold hover:bg-[#F5E6D3] transition-colors"
          >
            Get Directions
          </a>
        </div>
      </section>
    </div>
  );
}
