import { useState } from 'react';
import { useCartStore } from '../store/cartStore';
import { api, OrderResponse } from '../services/api';
import { useNavigate } from 'react-router-dom';
import { CheckCircle, ArrowLeft, Truck, MapPin, CreditCard, Loader2 } from 'lucide-react';

const TAX_RATE = 0.0825; // 8.25% tax
const DELIVERY_FEE = 5.99;

type Step = 'contact' | 'delivery' | 'payment' | 'confirmation';

export default function Checkout() {
  const navigate = useNavigate();
  const { items, subtotal, clearCart } = useCartStore();
  const [step, setStep] = useState<Step>('contact');
  const [loading, setLoading] = useState(false);
  const [orderResult, setOrderResult] = useState<OrderResponse | null>(null);
  const [error, setError] = useState('');

  // Form state
  const [contact, setContact] = useState({
    firstName: '',
    lastName: '',
    email: '',
    phone: '',
  });

  const [delivery, setDelivery] = useState({
    method: 'pickup' as 'pickup' | 'delivery',
    address: '',
    city: '',
    postalCode: '',
    date: '',
    timeSlot: '10:00 AM - 12:00 PM',
    specialInstructions: '',
  });

  const [payment, setPayment] = useState({
    method: 'card',
    cardNumber: '',
    expiry: '',
    cvv: '',
    nameOnCard: '',
  });

  const [acceptTerms, setAcceptTerms] = useState(false);

  const tax = subtotal * TAX_RATE;
  const deliveryFee = delivery.method === 'delivery' ? DELIVERY_FEE : 0;
  const total = subtotal + tax + deliveryFee;

  const timeSlots = [
    '9:00 AM - 11:00 AM',
    '10:00 AM - 12:00 PM',
    '11:00 AM - 1:00 PM',
    '12:00 PM - 2:00 PM',
    '1:00 PM - 3:00 PM',
    '2:00 PM - 4:00 PM',
    '3:00 PM - 5:00 PM',
    '4:00 PM - 6:00 PM',
  ];

  const handleContactSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!contact.firstName || !contact.lastName || !contact.email) {
      setError('Please fill in all required fields');
      return;
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(contact.email)) {
      setError('Please enter a valid email address');
      return;
    }
    setError('');
    setStep('delivery');
  };

  const handleDeliverySubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (delivery.method === 'delivery') {
      if (!delivery.address || !delivery.city || !delivery.postalCode) {
        setError('Please fill in all delivery address fields');
        return;
      }
    }
    if (!delivery.date) {
      setError('Please select a delivery/pickup date');
      return;
    }
    setError('');
    setStep('payment');
  };

  const handlePaymentSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!acceptTerms) {
      setError('Please accept the terms and conditions');
      return;
    }

    setLoading(true);
    setError('');

    try {
      const result = await api.createOrder({
        customer: contact,
        items: items.map(item => ({
          id: item.id,
          name: item.name,
          quantity: item.quantity,
          price: item.price,
          customizations: item.customizations,
        })),
        delivery,
        payment: { method: payment.method },
        totals: {
          subtotal,
          deliveryFee,
          tax,
          total,
        },
      });

      setOrderResult(result.order);
      clearCart();
      setStep('confirmation');
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Failed to place order. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  const goBack = () => {
    if (step === 'delivery') setStep('contact');
    if (step === 'payment') setStep('delivery');
  };

  if (items.length === 0 && step !== 'confirmation') {
    return (
      <div className="min-h-screen bg-amber-50 pt-24 pb-12">
        <div className="max-w-2xl mx-auto px-4 text-center">
          <div className="bg-white rounded-2xl shadow-lg p-12">
            <div className="text-6xl mb-4">🧁</div>
            <h1 className="text-2xl font-bold text-amber-900 mb-4">Your cart is empty</h1>
            <p className="text-amber-700 mb-6">Add some delicious items before checking out!</p>
            <button
              onClick={() => navigate('/shop')}
              className="bg-amber-600 hover:bg-amber-700 text-white px-6 py-3 rounded-lg font-medium transition-colors"
            >
              Browse Our Menu
            </button>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-amber-50 pt-24 pb-12">
      <div className="max-w-4xl mx-auto px-4">
        {/* Progress Steps */}
        <div className="mb-8">
          <div className="flex items-center justify-center gap-4 text-sm">
            {(['contact', 'delivery', 'payment', 'confirmation'] as Step[]).map((s, i) => (
              <div key={s} className="flex items-center gap-2">
                <div
                  className={`w-8 h-8 rounded-full flex items-center justify-center font-medium ${
                    step === s
                      ? 'bg-amber-600 text-white'
                      : ['contact', 'delivery', 'payment', 'confirmation'].indexOf(step) > i
                      ? 'bg-green-500 text-white'
                      : 'bg-amber-200 text-amber-800'
                  }`}
                >
                  {['contact', 'delivery', 'payment', 'confirmation'].indexOf(step) > i ? (
                    <CheckCircle className="w-5 h-5" />
                  ) : (
                    i + 1
                  )}
                </div>
                <span className={`hidden sm:inline ${step === s ? 'text-amber-600 font-medium' : 'text-amber-700'}`}>
                  {s.charAt(0).toUpperCase() + s.slice(1)}
                </span>
                {i < 3 && <div className="w-8 h-0.5 bg-amber-200" />}
              </div>
            ))}
          </div>
        </div>

        {error && (
          <div className="mb-6 p-4 bg-red-50 border border-red-200 rounded-lg text-red-700 text-center">
            {error}
          </div>
        )}

        <div className="grid lg:grid-cols-3 gap-8">
          {/* Main Form */}
          <div className="lg:col-span-2">
            {/* Contact Information */}
            {step === 'contact' && (
              <form onSubmit={handleContactSubmit} className="bg-white rounded-2xl shadow-lg p-6">
                <h2 className="text-xl font-bold text-amber-900 mb-6 flex items-center gap-2">
                  <span className="w-8 h-8 bg-amber-100 rounded-full flex items-center justify-center text-amber-600">
                    1
                  </span>
                  Contact Information
                </h2>

                <div className="grid sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-sm font-medium text-amber-800 mb-1">
                      First Name *
                    </label>
                    <input
                      type="text"
                      value={contact.firstName}
                      onChange={(e) => setContact({ ...contact, firstName: e.target.value })}
                      className="w-full px-4 py-3 rounded-lg border border-amber-200 focus:ring-2 focus:ring-amber-500 focus:border-transparent outline-none transition-all"
                      placeholder="Sarah"
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-amber-800 mb-1">
                      Last Name *
                    </label>
                    <input
                      type="text"
                      value={contact.lastName}
                      onChange={(e) => setContact({ ...contact, lastName: e.target.value })}
                      className="w-full px-4 py-3 rounded-lg border border-amber-200 focus:ring-2 focus:ring-amber-500 focus:border-transparent outline-none transition-all"
                      placeholder="Johnson"
                    />
                  </div>
                </div>

                <div className="mt-4">
                  <label className="block text-sm font-medium text-amber-800 mb-1">
                    Email Address *
                  </label>
                  <input
                    type="email"
                    value={contact.email}
                    onChange={(e) => setContact({ ...contact, email: e.target.value })}
                    className="w-full px-4 py-3 rounded-lg border border-amber-200 focus:ring-2 focus:ring-amber-500 focus:border-transparent outline-none transition-all"
                    placeholder="sarah.johnson@email.com"
                  />
                </div>

                <div className="mt-4">
                  <label className="block text-sm font-medium text-amber-800 mb-1">
                    Phone Number
                  </label>
                  <input
                    type="tel"
                    value={contact.phone}
                    onChange={(e) => setContact({ ...contact, phone: e.target.value })}
                    className="w-full px-4 py-3 rounded-lg border border-amber-200 focus:ring-2 focus:ring-amber-500 focus:border-transparent outline-none transition-all"
                    placeholder="(555) 123-4567"
                  />
                </div>

                <button
                  type="submit"
                  className="w-full mt-6 bg-amber-600 hover:bg-amber-700 text-white py-3 rounded-lg font-medium transition-colors"
                >
                  Continue to Delivery
                </button>
              </form>
            )}

            {/* Delivery Information */}
            {step === 'delivery' && (
              <form onSubmit={handleDeliverySubmit} className="bg-white rounded-2xl shadow-lg p-6">
                <h2 className="text-xl font-bold text-amber-900 mb-6 flex items-center gap-2">
                  <button
                    type="button"
                    onClick={goBack}
                    className="p-1 hover:bg-amber-100 rounded-lg transition-colors"
                  >
                    <ArrowLeft className="w-5 h-5 text-amber-600" />
                  </button>
                  <span className="w-8 h-8 bg-amber-100 rounded-full flex items-center justify-center text-amber-600">
                    2
                  </span>
                  Delivery Method
                </h2>

                <div className="grid sm:grid-cols-2 gap-4 mb-6">
                  <button
                    type="button"
                    onClick={() => setDelivery({ ...delivery, method: 'pickup' })}
                    className={`p-4 rounded-xl border-2 transition-all ${
                      delivery.method === 'pickup'
                        ? 'border-amber-600 bg-amber-50'
                        : 'border-amber-200 hover:border-amber-400'
                    }`}
                  >
                    <MapPin className={`w-8 h-8 mx-auto mb-2 ${delivery.method === 'pickup' ? 'text-amber-600' : 'text-amber-400'}`} />
                    <div className={`font-medium ${delivery.method === 'pickup' ? 'text-amber-900' : 'text-amber-700'}`}>
                      Store Pickup
                    </div>
                    <div className="text-sm text-amber-600">Free</div>
                  </button>
                  <button
                    type="button"
                    onClick={() => setDelivery({ ...delivery, method: 'delivery' })}
                    className={`p-4 rounded-xl border-2 transition-all ${
                      delivery.method === 'delivery'
                        ? 'border-amber-600 bg-amber-50'
                        : 'border-amber-200 hover:border-amber-400'
                    }`}
                  >
                    <Truck className={`w-8 h-8 mx-auto mb-2 ${delivery.method === 'delivery' ? 'text-amber-600' : 'text-amber-400'}`} />
                    <div className={`font-medium ${delivery.method === 'delivery' ? 'text-amber-900' : 'text-amber-700'}`}>
                      Home Delivery
                    </div>
                    <div className="text-sm text-amber-600">$5.99</div>
                  </button>
                </div>

                {delivery.method === 'delivery' && (
                  <div className="space-y-4 mb-6">
                    <div>
                      <label className="block text-sm font-medium text-amber-800 mb-1">
                        Street Address *
                      </label>
                      <input
                        type="text"
                        value={delivery.address}
                        onChange={(e) => setDelivery({ ...delivery, address: e.target.value })}
                        className="w-full px-4 py-3 rounded-lg border border-amber-200 focus:ring-2 focus:ring-amber-500 focus:border-transparent outline-none transition-all"
                        placeholder="123 Main Street"
                      />
                    </div>
                    <div className="grid sm:grid-cols-2 gap-4">
                      <div>
                        <label className="block text-sm font-medium text-amber-800 mb-1">
                          City *
                        </label>
                        <input
                          type="text"
                          value={delivery.city}
                          onChange={(e) => setDelivery({ ...delivery, city: e.target.value })}
                          className="w-full px-4 py-3 rounded-lg border border-amber-200 focus:ring-2 focus:ring-amber-500 focus:border-transparent outline-none transition-all"
                          placeholder="San Francisco"
                        />
                      </div>
                      <div>
                        <label className="block text-sm font-medium text-amber-800 mb-1">
                          ZIP Code *
                        </label>
                        <input
                          type="text"
                          value={delivery.postalCode}
                          onChange={(e) => setDelivery({ ...delivery, postalCode: e.target.value })}
                          className="w-full px-4 py-3 rounded-lg border border-amber-200 focus:ring-2 focus:ring-amber-500 focus:border-transparent outline-none transition-all"
                          placeholder="94102"
                        />
                      </div>
                    </div>
                  </div>
                )}

                <div className="grid sm:grid-cols-2 gap-4 mb-6">
                  <div>
                    <label className="block text-sm font-medium text-amber-800 mb-1">
                      {delivery.method === 'pickup' ? 'Pickup' : 'Delivery'} Date *
                    </label>
                    <input
                      type="date"
                      value={delivery.date}
                      onChange={(e) => setDelivery({ ...delivery, date: e.target.value })}
                      min={new Date().toISOString().split('T')[0]}
                      className="w-full px-4 py-3 rounded-lg border border-amber-200 focus:ring-2 focus:ring-amber-500 focus:border-transparent outline-none transition-all"
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-amber-800 mb-1">
                      Time Slot *
                    </label>
                    <select
                      value={delivery.timeSlot}
                      onChange={(e) => setDelivery({ ...delivery, timeSlot: e.target.value })}
                      className="w-full px-4 py-3 rounded-lg border border-amber-200 focus:ring-2 focus:ring-amber-500 focus:border-transparent outline-none transition-all bg-white"
                    >
                      {timeSlots.map((slot) => (
                        <option key={slot} value={slot}>
                          {slot}
                        </option>
                      ))}
                    </select>
                  </div>
                </div>

                <div>
                  <label className="block text-sm font-medium text-amber-800 mb-1">
                    Special Instructions
                  </label>
                  <textarea
                    value={delivery.specialInstructions}
                    onChange={(e) => setDelivery({ ...delivery, specialInstructions: e.target.value })}
                    rows={3}
                    className="w-full px-4 py-3 rounded-lg border border-amber-200 focus:ring-2 focus:ring-amber-500 focus:border-transparent outline-none transition-all resize-none"
                    placeholder="Allergies, dietary restrictions, or special requests..."
                  />
                </div>

                <button
                  type="submit"
                  className="w-full mt-6 bg-amber-600 hover:bg-amber-700 text-white py-3 rounded-lg font-medium transition-colors"
                >
                  Continue to Payment
                </button>
              </form>
            )}

            {/* Payment Information */}
            {step === 'payment' && (
              <form onSubmit={handlePaymentSubmit} className="bg-white rounded-2xl shadow-lg p-6">
                <h2 className="text-xl font-bold text-amber-900 mb-6 flex items-center gap-2">
                  <button
                    type="button"
                    onClick={goBack}
                    className="p-1 hover:bg-amber-100 rounded-lg transition-colors"
                  >
                    <ArrowLeft className="w-5 h-5 text-amber-600" />
                  </button>
                  <span className="w-8 h-8 bg-amber-100 rounded-full flex items-center justify-center text-amber-600">
                    3
                  </span>
                  Payment
                </h2>

                <div className="space-y-4">
                  <div>
                    <label className="block text-sm font-medium text-amber-800 mb-1">
                      Name on Card *
                    </label>
                    <input
                      type="text"
                      value={payment.nameOnCard}
                      onChange={(e) => setPayment({ ...payment, nameOnCard: e.target.value })}
                      className="w-full px-4 py-3 rounded-lg border border-amber-200 focus:ring-2 focus:ring-amber-500 focus:border-transparent outline-none transition-all"
                      placeholder="Sarah Johnson"
                    />
                  </div>

                  <div>
                    <label className="block text-sm font-medium text-amber-800 mb-1">
                      Card Number *
                    </label>
                    <div className="relative">
                      <input
                        type="text"
                        value={payment.cardNumber}
                        onChange={(e) => setPayment({ ...payment, cardNumber: e.target.value })}
                        className="w-full px-4 py-3 pr-12 rounded-lg border border-amber-200 focus:ring-2 focus:ring-amber-500 focus:border-transparent outline-none transition-all"
                        placeholder="4242 4242 4242 4242"
                        maxLength={19}
                      />
                      <CreditCard className="absolute right-4 top-1/2 -translate-y-1/2 w-5 h-5 text-amber-400" />
                    </div>
                  </div>

                  <div className="grid grid-cols-2 gap-4">
                    <div>
                      <label className="block text-sm font-medium text-amber-800 mb-1">
                        Expiry Date *
                      </label>
                      <input
                        type="text"
                        value={payment.expiry}
                        onChange={(e) => setPayment({ ...payment, expiry: e.target.value })}
                        className="w-full px-4 py-3 rounded-lg border border-amber-200 focus:ring-2 focus:ring-amber-500 focus:border-transparent outline-none transition-all"
                        placeholder="MM/YY"
                        maxLength={5}
                      />
                    </div>
                    <div>
                      <label className="block text-sm font-medium text-amber-800 mb-1">
                        CVV *
                      </label>
                      <input
                        type="text"
                        value={payment.cvv}
                        onChange={(e) => setPayment({ ...payment, cvv: e.target.value })}
                        className="w-full px-4 py-3 rounded-lg border border-amber-200 focus:ring-2 focus:ring-amber-500 focus:border-transparent outline-none transition-all"
                        placeholder="123"
                        maxLength={4}
                      />
                    </div>
                  </div>
                </div>

                <div className="mt-6 p-4 bg-amber-50 rounded-lg">
                  <label className="flex items-start gap-3 cursor-pointer">
                    <input
                      type="checkbox"
                      checked={acceptTerms}
                      onChange={(e) => setAcceptTerms(e.target.checked)}
                      className="mt-1 w-5 h-5 rounded border-amber-300 text-amber-600 focus:ring-amber-500"
                    />
                    <span className="text-sm text-amber-800">
                      I agree to the{' '}
                      <a href="#" className="text-amber-600 hover:underline">Terms of Service</a>
                      {' '}and{' '}
                      <a href="#" className="text-amber-600 hover:underline">Privacy Policy</a>.
                      I understand that all orders are final and subject to our cancellation policy.
                    </span>
                  </label>
                </div>

                <button
                  type="submit"
                  disabled={loading}
                  className="w-full mt-6 bg-amber-600 hover:bg-amber-700 disabled:bg-amber-400 text-white py-3 rounded-lg font-medium transition-colors flex items-center justify-center gap-2"
                >
                  {loading ? (
                    <>
                      <Loader2 className="w-5 h-5 animate-spin" />
                      Processing Order...
                    </>
                  ) : (
                    <>Place Order - ${total.toFixed(2)}</>
                  )}
                </button>

                <p className="text-center text-sm text-amber-600 mt-4">
                  🔒 Your payment information is secure and encrypted
                </p>
              </form>
            )}

            {/* Order Confirmation */}
            {step === 'confirmation' && orderResult && (
              <div className="bg-white rounded-2xl shadow-lg p-8 text-center">
                <div className="w-20 h-20 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-6 animate-bounce">
                  <CheckCircle className="w-10 h-10 text-green-500" />
                </div>
                <h2 className="text-2xl font-bold text-amber-900 mb-2">Order Confirmed! 🎉</h2>
                <p className="text-amber-700 mb-6">
                  Thank you for your order! We've sent a confirmation email to {contact.email}
                </p>
                
                <div className="bg-amber-50 rounded-xl p-6 mb-6">
                  <p className="text-sm text-amber-600 mb-1">Order Number</p>
                  <p className="text-2xl font-bold text-amber-900">{orderResult.orderNumber}</p>
                </div>

                <div className="text-left bg-amber-50 rounded-xl p-6 mb-6">
                  <h3 className="font-medium text-amber-900 mb-3">Order Summary</h3>
                  <div className="space-y-2 text-sm">
                    <div className="flex justify-between">
                      <span className="text-amber-700">Subtotal:</span>
                      <span className="text-amber-900">${subtotal.toFixed(2)}</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-amber-700">Tax:</span>
                      <span className="text-amber-900">${tax.toFixed(2)}</span>
                    </div>
                    {deliveryFee > 0 && (
                      <div className="flex justify-between">
                        <span className="text-amber-700">Delivery:</span>
                        <span className="text-amber-900">${deliveryFee.toFixed(2)}</span>
                      </div>
                    )}
                    <div className="border-t border-amber-200 pt-2 mt-2">
                      <div className="flex justify-between font-bold">
                        <span className="text-amber-900">Total:</span>
                        <span className="text-amber-900">${orderResult.total.toFixed(2)}</span>
                      </div>
                    </div>
                  </div>
                </div>

                <div className="flex gap-3">
                  <button
                    onClick={() => navigate('/')}
                    className="flex-1 bg-amber-600 hover:bg-amber-700 text-white py-3 rounded-lg font-medium transition-colors"
                  >
                    Back to Home
                  </button>
                  <button
                    onClick={() => navigate('/shop')}
                    className="flex-1 border-2 border-amber-600 text-amber-600 hover:bg-amber-50 py-3 rounded-lg font-medium transition-colors"
                  >
                    Continue Shopping
                  </button>
                </div>
              </div>
            )}
          </div>

          {/* Order Summary Sidebar */}
          {step !== 'confirmation' && (
            <div className="lg:col-span-1">
              <div className="bg-white rounded-2xl shadow-lg p-6 sticky top-24">
                <h3 className="text-lg font-bold text-amber-900 mb-4">Order Summary</h3>
                
                <div className="space-y-3 mb-6 max-h-64 overflow-y-auto">
                  {items.map((item) => (
                    <div key={item.id} className="flex gap-3">
                      <div className="w-16 h-16 rounded-lg overflow-hidden bg-amber-100 flex-shrink-0">
                        <img
                          src={item.image}
                          alt={item.name}
                          className="w-full h-full object-cover"
                        />
                      </div>
                      <div className="flex-1 min-w-0">
                        <p className="text-sm font-medium text-amber-900 truncate">{item.name}</p>
                        <p className="text-xs text-amber-600">Qty: {item.quantity}</p>
                        <p className="text-sm font-medium text-amber-800">
                          ${(item.price * item.quantity).toFixed(2)}
                        </p>
                      </div>
                    </div>
                  ))}
                </div>

                <div className="border-t border-amber-200 pt-4 space-y-2">
                  <div className="flex justify-between text-sm">
                    <span className="text-amber-700">Subtotal</span>
                    <span className="text-amber-900">${subtotal.toFixed(2)}</span>
                  </div>
                  <div className="flex justify-between text-sm">
                    <span className="text-amber-700">Tax (8.25%)</span>
                    <span className="text-amber-900">${tax.toFixed(2)}</span>
                  </div>
                  {deliveryFee > 0 && (
                    <div className="flex justify-between text-sm">
                      <span className="text-amber-700">Delivery</span>
                      <span className="text-amber-900">${deliveryFee.toFixed(2)}</span>
                    </div>
                  )}
                  <div className="flex justify-between font-bold text-lg pt-2 border-t border-amber-200">
                    <span className="text-amber-900">Total</span>
                    <span className="text-amber-900">${total.toFixed(2)}</span>
                  </div>
                </div>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
