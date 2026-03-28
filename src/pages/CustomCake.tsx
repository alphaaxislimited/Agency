import { useState } from 'react';
import { ArrowRight, ArrowLeft, Check, Sparkles, Wand2, HelpCircle, MessageCircle } from 'lucide-react';

interface CakeConfig {
  shape: string;
  size: string;
  flavor: string;
  filling: string;
  frosting: string;
  decorations: string[];
  message: string;
}

const shapes = [
  { id: 'round', name: 'Round', price: 0, icon: '⭕' },
  { id: 'square', name: 'Square', price: 0, icon: '🟧' },
  { id: 'heart', name: 'Heart', price: 15, icon: '❤️' },
  { id: 'sheet', name: 'Sheet', price: 25, icon: '⬜' },
  { id: 'tiered', name: 'Tiered', price: 50, icon: '🎂' },
  { id: 'unicorn', name: 'Unicorn', price: 35, icon: '🦄' },
];

const sizes = [
  { id: 'small', name: '6" (8 servings)', price: 0 },
  { id: 'medium', name: '8" (16 servings)', price: 20 },
  { id: 'large', name: '10" (24 servings)', price: 35 },
  { id: 'extra-large', name: '12" (32 servings)', price: 50 },
];

const flavors = [
  { id: 'vanilla', name: 'Classic Vanilla', price: 0 },
  { id: 'chocolate', name: 'Rich Chocolate', price: 0 },
  { id: 'red-velvet', name: 'Red Velvet', price: 5 },
  { id: 'lemon', name: 'Lemon Zest', price: 5 },
  { id: 'carrot', name: 'Spiced Carrot', price: 5 },
  { id: 'marble', name: 'Vanilla-Chocolate Marble', price: 8 },
];

const fillings = [
  { id: 'none', name: 'None', price: 0 },
  { id: 'raspberry', name: 'Fresh Raspberry', price: 8 },
  { id: 'lemon-curd', name: 'Lemon Curd', price: 8 },
  { id: 'chocolate-ganache', name: 'Chocolate Ganache', price: 10 },
  { id: 'cream-cheese', name: 'Cream Cheese', price: 8 },
  { id: 'caramel', name: 'Salted Caramel', price: 10 },
];

const frostings = [
  { id: 'buttercream', name: 'Classic Buttercream', price: 0 },
  { id: 'fondant', name: 'Smooth Fondant', price: 15 },
  { id: 'cream-cheese', name: 'Cream Cheese Frosting', price: 5 },
  { id: 'whipped-chocolate', name: 'Whipped Chocolate', price: 8 },
  { id: 'meringue', name: 'Swiss Meringue', price: 10 },
];

const decorations = [
  { id: 'none', name: 'None', price: 0 },
  { id: 'flowers', name: 'Sugar Flowers', price: 25 },
  { id: 'sprinkles', name: 'Colorful Sprinkles', price: 8 },
  { id: 'fruit', name: 'Fresh Fruit Topping', price: 15 },
  { id: 'photo', name: 'Edible Photo', price: 20 },
  { id: 'gold-leaf', name: 'Gold Leaf Accent', price: 30 },
  { id: 'etsy-message', name: 'Custom Message', price: 10 },
];

const steps = [
  { id: 1, name: 'Shape', options: shapes },
  { id: 2, name: 'Size', options: sizes },
  { id: 3, name: 'Flavor', options: flavors },
  { id: 4, name: 'Filling', options: fillings },
  { id: 5, name: 'Frosting', options: frostings },
  { id: 6, name: 'Decorations', options: decorations },
];

export default function CustomCake() {
  const [currentStep, setCurrentStep] = useState(1);
  const [config, setConfig] = useState<CakeConfig>({
    shape: 'round',
    size: 'medium',
    flavor: 'vanilla',
    filling: 'none',
    frosting: 'buttercream',
    decorations: [],
    message: '',
  });
  const [showAIHelper, setShowAIHelper] = useState(false);

  const calculatePrice = () => {
    let base = 38; // Base price
    const shape = shapes.find((s) => s.id === config.shape);
    const size = sizes.find((s) => s.id === config.size);
    const flavor = flavors.find((f) => f.id === config.flavor);
    const filling = fillings.find((f) => f.id === config.filling);
    const frosting = frostings.find((f) => f.id === config.frosting);
    
    let decorTotal = 0;
    config.decorations.forEach((d) => {
      const decor = decorations.find((dec) => dec.id === d);
      if (decor) decorTotal += decor.price;
    });

    return base + (shape?.price || 0) + (size?.price || 0) + (flavor?.price || 0) + 
           (filling?.price || 0) + (frosting?.price || 0) + decorTotal;
  };

  const handleDecorationToggle = (decId: string) => {
    setConfig((prev) => ({
      ...prev,
      decorations: prev.decorations.includes(decId)
        ? prev.decorations.filter((d) => d !== decId)
        : [...prev.decorations, decId],
    }));
  };

  const currentStepData = steps.find((s) => s.id === currentStep);

  return (
    <div className="min-h-screen bg-[#FFFBF7] pt-28 pb-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center mb-8">
          <div className="inline-flex items-center gap-2 px-4 py-2 bg-gradient-to-r from-[#C4785A]/10 to-[#D4A853]/10 rounded-full text-sm text-[#C4785A] font-medium mb-4">
            <Wand2 size={16} />
            AI-Powered Designer
          </div>
          <h1 className="font-['Playfair_Display'] text-4xl font-bold text-[#3D2E29]">
            Design Your Dream Cake
          </h1>
          <p className="text-[#7A6B63] mt-2 max-w-2xl mx-auto">
            Create a personalized cake with our intelligent designer. Choose every element and get instant pricing.
          </p>
        </div>

        {/* Progress Steps */}
        <div className="flex justify-center mb-12">
          <div className="flex items-center gap-2">
            {steps.map((step, index) => (
              <div key={step.id} className="flex items-center">
                <button
                  onClick={() => setCurrentStep(step.id)}
                  className={`w-10 h-10 rounded-full flex items-center justify-center font-semibold transition-all ${
                    currentStep === step.id
                      ? 'bg-[#C4785A] text-white'
                      : currentStep > step.id
                      ? 'bg-[#6B8E5A] text-white'
                      : 'bg-[#F5E6D3] text-[#7A6B63]'
                  }`}
                >
                  {currentStep > step.id ? <Check size={18} /> : step.id}
                </button>
                {index < steps.length - 1 && (
                  <div
                    className={`w-8 h-1 mx-1 rounded ${
                      currentStep > step.id ? 'bg-[#6B8E5A]' : 'bg-[#E8DDD4]'
                    }`}
                  />
                )}
              </div>
            ))}
          </div>
        </div>

        <div className="grid lg:grid-cols-3 gap-8">
          {/* Main Options */}
          <div className="lg:col-span-2">
            <div className="bg-white rounded-3xl border border-[#E8DDD4] p-8">
              <div className="flex items-center justify-between mb-6">
                <h2 className="font-['Playfair_Display'] text-2xl font-semibold text-[#3D2E29]">
                  {currentStepData?.name}
                </h2>
                <button
                  onClick={() => setShowAIHelper(!showAIHelper)}
                  className="flex items-center gap-2 px-4 py-2 bg-[#C4785A]/10 text-[#C4785A] rounded-full text-sm hover:bg-[#C4785A]/20 transition-colors"
                >
                  <Sparkles size={16} />
                  AI Help
                </button>
              </div>

              {/* AI Helper Panel */}
              {showAIHelper && (
                <div className="mb-6 p-4 bg-gradient-to-r from-[#C4785A]/5 to-[#D4A853]/5 rounded-xl border border-[#C4785A]/20 animate-fadeIn">
                  <div className="flex items-start gap-3">
                    <div className="w-8 h-8 rounded-full bg-[#C4785A] flex items-center justify-center flex-shrink-0">
                      <Sparkles size={14} className="text-white" />
                    </div>
                    <div>
                      <p className="font-medium text-[#3D2E29] text-sm">AI Suggestion</p>
                      <p className="text-[#7A6B63] text-sm mt-1">
                        {currentStep === 1 && "For weddings, we recommend our elegant Round or Tiered shapes. Heart shapes are perfect for anniversaries!"}
                        {currentStep === 2 && "Our most popular size is Medium (8\"). It serves 16 guests and gives plenty of room for decorating."}
                        {currentStep === 3 && "Classic Vanilla and Rich Chocolate are our customer favorites. Red Velvet is a showstopper for special occasions!"}
                        {currentStep === 4 && "Chocolate Ganache paired with our chocolate cake is irresistible. For lighter options, try Fresh Raspberry."}
                        {currentStep === 5 && "Classic Buttercream is versatile and delicious. Fondant gives a sleek, modern look for tiered cakes."}
                        {currentStep === 6 && "Sugar Flowers make any cake elegant. Add Fresh Fruit for a beautiful, semi-naked cake look!"}
                      </p>
                    </div>
                  </div>
                </div>
              )}

              {/* Options Grid */}
              <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
                {currentStepData?.options.map((option: any) => {
                  const isSelected = 
                    currentStep === 6 
                      ? config.decorations.includes(option.id)
                      : config[currentStepData.name.toLowerCase() as keyof CakeConfig] === option.id;

                  return (
                    <button
                      key={option.id}
                      onClick={() => {
                        if (currentStep === 6) {
                          handleDecorationToggle(option.id);
                        } else {
                          setConfig((prev) => ({
                            ...prev,
                            [currentStepData.name.toLowerCase()]: option.id,
                          }));
                        }
                      }}
                      className={`p-4 rounded-xl border-2 text-left transition-all ${
                        isSelected
                          ? 'border-[#C4785A] bg-[#C4785A]/5'
                          : 'border-[#E8DDD4] hover:border-[#C4785A]/50'
                      }`}
                    >
                      <div className="flex items-center justify-between mb-2">
                        <span className="text-2xl">{option.icon}</span>
                        {isSelected && (
                          <div className="w-6 h-6 rounded-full bg-[#C4785A] flex items-center justify-center">
                            <Check size={14} className="text-white" />
                          </div>
                        )}
                      </div>
                      <p className="font-medium text-[#3D2E29]">{option.name}</p>
                      <p className="text-sm text-[#C4785A]">
                        {option.price === 0 ? 'Included' : `+$${option.price}`}
                      </p>
                    </button>
                  );
                })}
              </div>

              {/* Message Input for Decoration Step */}
              {currentStep === 6 && (
                <div className="mt-6">
                  <label className="block text-sm font-medium text-[#3D2E29] mb-2">
                    Cake Message (optional)
                  </label>
                  <input
                    type="text"
                    value={config.message}
                    onChange={(e) => setConfig((prev) => ({ ...prev, message: e.target.value }))}
                    placeholder="Happy Birthday! Love you always..."
                    maxLength={50}
                    className="w-full px-4 py-3 rounded-xl border border-[#E8DDD4] focus:outline-none focus:ring-2 focus:ring-[#C4785A]/30"
                  />
                  <p className="text-xs text-[#7A6B63] mt-1">{config.message.length}/50 characters</p>
                </div>
              )}

              {/* Navigation */}
              <div className="flex items-center justify-between mt-8 pt-6 border-t border-[#E8DDD4]">
                <button
                  onClick={() => setCurrentStep(Math.max(1, currentStep - 1))}
                  disabled={currentStep === 1}
                  className="flex items-center gap-2 px-6 py-3 text-[#7A6B63] hover:text-[#3D2E29] disabled:opacity-50 disabled:cursor-not-allowed transition-colors"
                >
                  <ArrowLeft size={18} />
                  Back
                </button>

                {currentStep < steps.length ? (
                  <button
                    onClick={() => setCurrentStep(currentStep + 1)}
                    className="flex items-center gap-2 px-6 py-3 bg-[#C4785A] text-white rounded-full font-medium hover:bg-[#A86348] transition-colors"
                  >
                    Next Step
                    <ArrowRight size={18} />
                  </button>
                ) : (
                  <button
                    onClick={() => alert('Cake added to cart!')}
                    className="flex items-center gap-2 px-8 py-3 bg-[#6B8E5A] text-white rounded-full font-semibold hover:bg-[#5A7E4A] transition-colors"
                  >
                    <ShoppingBag size={18} />
                    Add to Basket - ${calculatePrice()}
                  </button>
                )}
              </div>
            </div>
          </div>

          {/* Preview Sidebar */}
          <div className="lg:col-span-1">
            <div className="sticky top-28 space-y-6">
              {/* Preview Card */}
              <div className="bg-white rounded-3xl border border-[#E8DDD4] p-6">
                <h3 className="font-semibold text-[#3D2E29] mb-4">Your Creation</h3>
                
                {/* Visual Preview */}
                <div className="aspect-square bg-gradient-to-br from-[#F5E6D3] to-[#E8DDD4] rounded-2xl flex items-center justify-center mb-4">
                  <div className="text-center">
                    <span className="text-6xl">
                      {shapes.find((s) => s.id === config.shape)?.icon || '🎂'}
                    </span>
                    <p className="text-[#7A6B63] mt-2 text-sm">Preview</p>
                  </div>
                </div>

                {/* Config Summary */}
                <div className="space-y-3 text-sm">
                  <div className="flex justify-between">
                    <span className="text-[#7A6B63]">Shape</span>
                    <span className="font-medium text-[#3D2E29]">
                      {shapes.find((s) => s.id === config.shape)?.name}
                    </span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-[#7A6B63]">Size</span>
                    <span className="font-medium text-[#3D2E29]">
                      {sizes.find((s) => s.id === config.size)?.name}
                    </span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-[#7A6B63]">Flavor</span>
                    <span className="font-medium text-[#3D2E29]">
                      {flavors.find((f) => f.id === config.flavor)?.name}
                    </span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-[#7A6B63]">Filling</span>
                    <span className="font-medium text-[#3D2E29]">
                      {fillings.find((f) => f.id === config.filling)?.name}
                    </span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-[#7A6B63]">Frosting</span>
                    <span className="font-medium text-[#3D2E29]">
                      {frostings.find((f) => f.id === config.frosting)?.name}
                    </span>
                  </div>
                  {config.decorations.length > 0 && (
                    <div className="flex justify-between">
                      <span className="text-[#7A6B63]">Decorations</span>
                      <span className="font-medium text-[#3D2E29] text-right max-w-[60%]">
                        {config.decorations.map((d) => decorations.find((dec) => dec.id === d)?.name).join(', ')}
                      </span>
                    </div>
                  )}
                  {config.message && (
                    <div className="pt-2 border-t border-[#E8DDD4]">
                      <span className="text-[#7A6B63]">Message:</span>
                      <p className="font-medium text-[#3D2E29] italic mt-1">"{config.message}"</p>
                    </div>
                  )}
                </div>

                {/* Price */}
                <div className="mt-6 pt-4 border-t border-[#E8DDD4]">
                  <div className="flex items-center justify-between">
                    <span className="text-lg font-semibold text-[#3D2E29]">Total</span>
                    <span className="text-2xl font-bold text-[#C4785A]">${calculatePrice()}</span>
                  </div>
                </div>
              </div>

              {/* AI Chat Quick Access */}
              <button
                onClick={() => setShowAIHelper(true)}
                className="w-full flex items-center gap-3 p-4 bg-gradient-to-r from-[#C4785A] to-[#D4A853] text-white rounded-2xl hover:shadow-lg transition-shadow"
              >
                <MessageCircle size={24} />
                <div className="text-left">
                  <p className="font-semibold">Need help?</p>
                  <p className="text-sm opacity-80">Chat with our AI assistant</p>
                </div>
              </button>

              {/* Tips */}
              <div className="p-4 bg-[#F5E6D3] rounded-2xl">
                <div className="flex items-start gap-3">
                  <HelpCircle size={20} className="text-[#C4785A] mt-0.5" />
                  <div>
                    <p className="font-medium text-[#3D2E29] text-sm">Pro Tip</p>
                    <p className="text-xs text-[#7A6B63] mt-1">
                      Order custom cakes at least 48 hours in advance for the best results. 
                      Same-day orders may have limited availability.
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

function ShoppingBag(props: any) {
  return (
    <svg xmlns="http://www.w3.org/2000/svg" width={props.size || 24} height={props.size || 24} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" {...props}>
      <path d="M6 2 3 6v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2V6l-3-4Z" />
      <path d="M3 6h18" />
      <path d="M16 10a4 4 0 0 1-8 0" />
    </svg>
  );
}
