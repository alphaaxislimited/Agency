export interface Product {
  id: string;
  name: string;
  description: string;
  price: number;
  category: 'cakes' | 'pastries' | 'breads' | 'cookies' | 'drinks';
  image: string;
  dietary: ('vegetarian' | 'vegan' | 'gluten-free' | 'nut-free')[];
  rating: number;
  reviewCount: number;
  ingredients: string[];
  available: boolean;
}

export const products: Product[] = [
  {
    id: 'velvet-dream',
    name: 'Red Velvet Dream Cake',
    description: 'Our signature three-layer red velvet cake with creamy cream cheese frosting. Perfectly balanced sweetness with a hint of cocoa.',
    price: 45,
    category: 'cakes',
    image: 'https://images.unsplash.com/photo-1578985545062-69928b1d9587?w=600&h=600&fit=crop',
    dietary: ['vegetarian'],
    rating: 4.9,
    reviewCount: 128,
    ingredients: [' flour', 'sugar', 'cream cheese', 'butter', 'eggs', 'cocoa', 'vanilla'],
    available: true
  },
  {
    id: 'chocolate-fudge',
    name: 'Triple Chocolate Fudge Cake',
    description: 'Dark chocolate cake layers with Belgian chocolate ganache and shavings. A chocolate lover\'s paradise.',
    price: 52,
    category: 'cakes',
    image: 'https://images.unsplash.com/photo-1606890737304-57a1ca8a5b62?w=600&h=600&fit=crop',
    dietary: ['vegetarian'],
    rating: 4.8,
    reviewCount: 96,
    ingredients: ['flour', 'Belgian chocolate', 'cocoa powder', 'butter', 'sugar', 'eggs', 'cream'],
    available: true
  },
  {
    id: 'lemon-raspberry',
    name: 'Lemon Raspberry Layer Cake',
    description: 'Light lemon sponge layered with fresh raspberry compote and lemon buttercream. Bright and refreshing.',
    price: 48,
    category: 'cakes',
    image: 'https://images.unsplash.com/photo-1565958011703-44f9829ba187?w=600&h=600&fit=crop',
    dietary: ['vegetarian'],
    rating: 4.7,
    reviewCount: 72,
    ingredients: ['flour', 'lemons', 'raspberries', 'butter', 'sugar', 'eggs', 'cream cheese'],
    available: true
  },
  {
    id: 'croissant-gold',
    name: 'Golden Butter Croissants',
    description: 'Flaky, buttery croissants baked fresh every morning. 24 hours of proofing for the perfect layer.',
    price: 4,
    category: 'pastries',
    image: 'https://images.unsplash.com/photo-1555507036-ab1f4038808a?w=600&h=600&fit=crop',
    dietary: ['vegetarian'],
    rating: 4.9,
    reviewCount: 245,
    ingredients: ['flour', 'butter', 'yeast', 'sugar', 'salt', 'eggs'],
    available: true
  },
  {
    id: 'pain-chocolat',
    name: 'Pain au Chocolat',
    description: 'Delicate pastry wrapped around rich dark chocolate bars. Simple perfection.',
    price: 5,
    category: 'pastries',
    image: 'https://images.unsplash.com/photo-1530610476181-d83430b64dcd?w=600&h=600&fit=crop',
    dietary: ['vegetarian'],
    rating: 4.8,
    reviewCount: 189,
    ingredients: ['flour', 'butter', 'dark chocolate', 'yeast', 'sugar'],
    available: true
  },
  {
    id: 'sourdough-boule',
    name: 'Artisan Sourdough Boule',
    description: 'Naturally leavened with a 72-hour ferment. Crispy crust, tender crumb, complex flavor.',
    price: 12,
    category: 'breads',
    image: 'https://images.unsplash.com/photo-1585478259715-876acc5be8eb?w=600&h=600&fit=crop',
    dietary: ['vegan', 'nut-free'],
    rating: 4.9,
    reviewCount: 312,
    ingredients: ['flour', 'water', 'sourdough starter', 'salt'],
    available: true
  },
  {
    id: 'baguette-tradition',
    name: 'Baguette Tradition',
    description: 'Classic French baguette with a shattering crust. Baked on stone for authentic results.',
    price: 6,
    category: 'breads',
    image: 'https://images.unsplash.com/photo-1549931319-a545dcf3bc73?w=600&h=600&fit=crop',
    dietary: ['vegan', 'nut-free'],
    rating: 4.7,
    reviewCount: 178,
    ingredients: ['flour', 'water', 'yeast', 'salt'],
    available: true
  },
  {
    id: 'chocolate-chip-cookies',
    name: 'Giant Chocolate Chip Cookies',
    description: 'Chewy centers, crispy edges. Made with brown butter and premium chocolate chunks.',
    price: 3,
    category: 'cookies',
    image: 'https://images.unsplash.com/photo-1499636136210-6f4ee915583e?w=600&h=600&fit=crop',
    dietary: ['vegetarian'],
    rating: 4.9,
    reviewCount: 423,
    ingredients: ['flour', 'butter', 'chocolate chips', 'brown sugar', 'eggs', 'vanilla', 'baking soda'],
    available: true
  },
  {
    id: 'brown-butter-cookies',
    name: 'Brown Butter Pecan Cookies',
    description: 'Nutty brown butter shortbread loaded with toasted pecans. Elegant and addictive.',
    price: 4,
    category: 'cookies',
    image: 'https://images.unsplash.com/photo-1558961363-fa8fdf82db35?w=600&h=600&fit=crop',
    dietary: ['vegetarian'],
    rating: 4.6,
    reviewCount: 156,
    ingredients: ['flour', 'butter', 'pecans', 'sugar', 'eggs', 'vanilla'],
    available: true
  },
  {
    id: 'cinnamon-rolls',
    name: 'Giant Cinnamon Rolls',
    description: 'Soft, gooey cinnamon rolls with cream cheese frosting. Warm from the oven daily.',
    price: 6,
    category: 'pastries',
    image: 'https://images.unsplash.com/photo-1609127102567-8a9a21dc27d8?w=600&h=600&fit=crop',
    dietary: ['vegetarian'],
    rating: 4.8,
    reviewCount: 267,
    ingredients: ['flour', 'butter', 'cinnamon', 'cream cheese', 'sugar', 'yeast', 'eggs'],
    available: true
  },
  {
    id: 'carrot-cake',
    name: 'Spiced Carrot Cake',
    description: 'Moist carrot cake with walnuts, raisins, and tangy cream cheese frosting. A classic.',
    price: 42,
    category: 'cakes',
    image: 'https://images.unsplash.com/photo-1621303837174-89787a7d4729?w=600&h=600&fit=crop',
    dietary: ['vegetarian'],
    rating: 4.8,
    reviewCount: 134,
    ingredients: ['carrots', 'flour', 'walnuts', 'cream cheese', 'butter', 'eggs', 'cinnamon', 'raisins'],
    available: true
  },
  {
    id: 'almond-croissant',
    name: 'Almond Croissant',
    description: 'Twice-baked croissant filled with almond frangipane and topped with sliced almonds.',
    price: 6,
    category: 'pastries',
    image: 'https://images.unsplash.com/photo-1623334044303-241021148842?w=600&h=600&fit=crop',
    dietary: ['vegetarian'],
    rating: 4.7,
    reviewCount: 198,
    ingredients: ['flour', 'butter', 'almonds', 'eggs', 'sugar', 'yeast'],
    available: true
  },
  {
    id: 'matcha-cookie',
    name: 'Matcha White Chocolate Cookies',
    description: 'Ceremonial grade matcha meets creamy white chocolate in this trendy treat.',
    price: 4,
    category: 'cookies',
    image: 'https://images.unsplash.com/photo-1558961363-fa8fdf82db35?w=600&h=600&fit=crop',
    dietary: ['vegetarian'],
    rating: 4.5,
    reviewCount: 89,
    ingredients: ['flour', 'butter', 'white chocolate', 'matcha powder', 'sugar', 'eggs'],
    available: true
  },
  {
    id: 'lavender-coffee',
    name: 'Lavender Cold Brew',
    description: 'Smooth cold brew infused with organic lavender. Calming and refreshing.',
    price: 6,
    category: 'drinks',
    image: 'https://images.unsplash.com/photo-1461023058943-07fcbe16d735?w=600&h=600&fit=crop',
    dietary: ['vegan', 'gluten-free', 'nut-free'],
    rating: 4.6,
    reviewCount: 67,
    ingredients: ['coffee', 'water', 'lavender'],
    available: true
  },
  {
    id: 'hot-chocolate',
    name: 'Belgian Hot Chocolate',
    description: 'Rich, decadent hot chocolate made with real Belgian couverture and steamed milk.',
    price: 7,
    category: 'drinks',
    image: 'https://images.unsplash.com/photo-1542990253-0d0f5be5f0ed?w=600&h=600&fit=crop',
    dietary: ['vegetarian', 'gluten-free'],
    rating: 4.9,
    reviewCount: 203,
    ingredients: ['Belgian chocolate', 'milk', 'cream', 'sugar'],
    available: true
  }
];

export const categories = [
  { id: 'all', name: 'All Items', icon: 'Sparkles' },
  { id: 'cakes', name: 'Cakes', icon: 'Cake' },
  { id: 'pastries', name: 'Pastries', icon: 'Croissant' },
  { id: 'breads', name: 'Breads', icon: 'Wheat' },
  { id: 'cookies', name: 'Cookies', icon: 'Cookie' },
  { id: 'drinks', name: 'Drinks', icon: 'Coffee' }
] as const;

export const testimonials = [
  {
    id: 1,
    name: 'Sarah Mitchell',
    location: 'Portland, OR',
    rating: 5,
    text: 'The red velvet cake was the centerpiece of my daughter\'s wedding. Every guest asked for the bakery\'s name. Absolutely divine!',
    image: 'https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=100&h=100&fit=crop&crop=face'
  },
  {
    id: 2,
    name: 'James Chen',
    location: 'San Francisco, CA',
    rating: 5,
    text: 'I\'ve been ordering the sourdough every week for two years. It\'s the best I\'ve ever had, anywhere. The crust shatters perfectly.',
    image: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=100&h=100&fit=crop&crop=face'
  },
  {
    id: 3,
    name: 'Emily Rodriguez',
    location: 'Austin, TX',
    rating: 5,
    text: 'The custom cake designer made creating my son\'s dinosaur cake so easy! The AI assistant answered all my questions instantly.',
    image: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=100&h=100&fit=crop&crop=face'
  },
  {
    id: 4,
    name: 'Michael Thompson',
    location: 'Seattle, WA',
    rating: 5,
    text: 'Ordered a last-minute birthday cake and they delivered same-day with beautiful decoration. The chocolate fudge was incredible.',
    image: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=100&h=100&fit=crop&crop=face'
  }
];

export const aiResponses = {
  greeting: "Hello! 👋 I'm Sweet Dreams' AI assistant. I'm here to help you find the perfect treat or design your dream cake. What can I help you with today?",
  responses: {
    'allergy': "Great question! We take allergies seriously. Our items are made in a kitchen that handles nuts, gluten, and dairy. We offer gluten-free and nut-free options - just look for those labels. Want me to show you our allergy-friendly items?",
    'custom': "Our AI Cake Designer lets you create any cake you imagine! Choose from 6 shapes, 12 flavors, multiple fillings and frostings, and hundreds of decorations. Start designing now and I'll give you a live price estimate!",
    'order': "To check your order status, I'll need your order number (starts with SD-). Once you have it, I can tell you exactly where your delicious treats are in the baking process!",
    'delivery': "We offer same-day delivery for orders placed before 2 PM within 10 miles. Standard delivery is $5.95, or free for orders over $50. Want me to check if we deliver to your address?",
    'customize': "You can customize almost anything! Add personalized messages, choose specific decorations, or work with our bakers on special designs. The AI designer handles most requests, or I can connect you with our cake concierge for complex orders.",
    'vegan': "We love our plant-based friends! Our sourdough, baguettes, and lavender cold brew are fully vegan. Our vegan pastries are marked with a 🌱. Would you like me to filter the menu for vegan options only?",
    'pricing': "Our cakes range from $38-$85 depending on size and customization. Pastries are $4-$7, breads are $6-$14. Fun fact: Our most popular item, the Golden Butter Croissant, is only $4 but takes 3 days to make!",
    'hours': "We're open Tuesday-Sunday, 7 AM - 7 PM. Closed Mondays for our bakers to create magic! 🥐 Sunday mornings are our busiest - come early for the best selection!",
    'catering': "We'd love to cater your event! We offer pastry platters (serves 12-20), custom cake packages, and full dessert tables. Large orders need 72 hours notice. Should I connect you with our events team?",
    'default': "That's a great question! Our team can help with that. For immediate answers, try asking about our cakes, pastries, custom orders, delivery, or dietary options. Or browse our menu - every product page has detailed ingredients and allergen info!"
  }
};

export function getAIResponse(message: string): string {
  const lowerMessage = message.toLowerCase();
  
  if (lowerMessage.includes('allerg') || lowerMessage.includes('nut') || lowerMessage.includes('gluten') || lowerMessage.includes('dairy')) {
    return aiResponses.responses.allergy;
  }
  if (lowerMessage.includes('custom') && (lowerMessage.includes('cake') || lowerMessage.includes('design'))) {
    return aiResponses.responses.custom;
  }
  if (lowerMessage.includes('order') && (lowerMessage.includes('status') || lowerMessage.includes('track'))) {
    return aiResponses.responses.order;
  }
  if (lowerMessage.includes('deliver') || lowerMessage.includes('shipping')) {
    return aiResponses.responses.delivery;
  }
  if (lowerMessage.includes('customiz') || lowerMessage.includes('personal')) {
    return aiResponses.responses.customize;
  }
  if (lowerMessage.includes('vegan') || lowerMessage.includes('plant')) {
    return aiResponses.responses.vegan;
  }
  if (lowerMessage.includes('price') || lowerMessage.includes('cost') || lowerMessage.includes('expensive')) {
    return aiResponses.responses.pricing;
  }
  if (lowerMessage.includes('hour') || lowerMessage.includes('open') || lowerMessage.includes('close') || lowerMessage.includes('when')) {
    return aiResponses.responses.hours;
  }
  if (lowerMessage.includes('cater') || lowerMessage.includes('event') || lowerMessage.includes('party')) {
    return aiResponses.responses.catering;
  }
  
  return aiResponses.responses.default;
}
