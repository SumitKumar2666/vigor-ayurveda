import { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { ChevronRight, Lock } from 'lucide-react';
import { useCartStore } from '../store/cart';
import { useAuthStore } from '../store/auth';
import api from '../lib/api';

interface ShippingAddress {
  name: string; phone: string; addressLine1: string;
  addressLine2: string; city: string; state: string;
  pincode: string; country: string;
}

const inputClass =
  'w-full border border-olive/20 bg-sand px-4 py-2.5 text-sm text-charcoal font-light placeholder:text-stone/60 focus:outline-none focus:border-olive/60 transition-colors';

export default function Checkout() {
  const navigate = useNavigate();
  const { items, clearCart } = useCartStore();
  const { user } = useAuthStore();
  const [loading, setLoading] = useState(false);

  const [addr, setAddr] = useState<ShippingAddress>({
    name: user?.name || '', phone: '', addressLine1: '',
    addressLine2: '', city: '', state: '', pincode: '', country: 'India',
  });

  const subtotal = items.reduce((s, i) => s + i.price * i.quantity, 0);
  const tax = Math.round(subtotal * 0.18);
  const shipping = subtotal > 999 ? 0 : 99;
  const total = subtotal + tax + shipping;

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) =>
    setAddr({ ...addr, [e.target.name]: e.target.value });

  const handlePlaceOrder = async () => {
    if (!user) { navigate('/auth'); return; }
    setLoading(true);
    try {
      const orderData = {
        items: items.map((i) => ({ productId: i._id, title: i.title, price: i.price, quantity: i.quantity })),
        subtotal, tax, shipping, total, shippingAddress: addr,
      };
      const { data: order } = await api.post('/orders', orderData);
      const { data: payment } = await api.post('/payments/razorpay/order', { orderId: order._id });

      const options = {
        key: import.meta.env.VITE_RAZORPAY_KEY_ID || payment.key_id,
        amount: payment.amount * 100,
        currency: payment.currency,
        name: 'vigorAyurveda',
        description: 'Order Payment',
        order_id: payment.order_id,
        handler: async (response: any) => {
          try {
            await api.post('/payments/razorpay/verify', {
              razorpay_order_id: response.razorpay_order_id,
              razorpay_payment_id: response.razorpay_payment_id,
              razorpay_signature: response.razorpay_signature,
            });
            clearCart();
            navigate('/account?tab=orders&success=true');
          } catch {
            alert('Payment verification failed. Please contact support.');
          }
        },
        prefill: { name: addr.name, contact: addr.phone },
        theme: { color: '#2F4D34' },
      };
      new (window as any).Razorpay(options).open();
    } catch {
      alert('Failed to create order. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  if (items.length === 0) {
    return (
      <div className="min-h-screen bg-sand font-ui flex flex-col items-center justify-center gap-4">
        <h1 className="font-display text-3xl text-charcoal font-normal">Cart is Empty</h1>
        <Link to="/shop" className="bg-olive text-white px-6 py-3 text-sm font-bold hover:bg-olive-dark transition-colors">
          Shop Stacks
        </Link>
      </div>
    );
  }

  if (!user) {
    return (
      <div className="min-h-screen bg-sand font-ui flex flex-col items-center justify-center gap-6 px-4">
        <h1 className="font-display text-3xl text-charcoal font-normal text-center">Sign in to Continue</h1>
        <p className="text-stone font-light text-sm text-center max-w-xs">
          Create an account or sign in to place your order and track your wellness journey.
        </p>
        <Link to="/auth" className="bg-olive text-white px-8 py-3.5 text-sm font-bold hover:bg-olive-dark transition-colors">
          Sign In / Register
        </Link>
      </div>
    );
  }

  return (
    <div className="font-ui bg-sand min-h-screen">
      {/* Header */}
      <div className="bg-olive py-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center gap-2 text-white/50 text-xs mb-3">
            <Link to="/cart" className="hover:text-white">Cart</Link>
            <ChevronRight size={12} />
            <span className="text-white">Checkout</span>
          </div>
          <h1 className="font-display text-4xl text-white font-normal">Checkout</h1>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10">
        <div className="grid lg:grid-cols-3 gap-10">

          {/* Shipping Form */}
          <div className="lg:col-span-2 border border-olive/10 bg-parchment p-7">
            <h2 className="font-display text-xl text-charcoal font-normal mb-6">Shipping Address</h2>

            <div className="grid md:grid-cols-2 gap-4">
              <div>
                <label className="label-spaced text-stone block mb-1.5">Full Name *</label>
                <input name="name" value={addr.name} onChange={handleChange} required className={inputClass} placeholder="Your full name" />
              </div>
              <div>
                <label className="label-spaced text-stone block mb-1.5">Phone *</label>
                <input name="phone" type="tel" value={addr.phone} onChange={handleChange} required className={inputClass} placeholder="+91 XXXXX XXXXX" />
              </div>
              <div className="md:col-span-2">
                <label className="label-spaced text-stone block mb-1.5">Address Line 1 *</label>
                <input name="addressLine1" value={addr.addressLine1} onChange={handleChange} required className={inputClass} placeholder="House / flat / street" />
              </div>
              <div className="md:col-span-2">
                <label className="label-spaced text-stone block mb-1.5">Address Line 2</label>
                <input name="addressLine2" value={addr.addressLine2} onChange={handleChange} className={inputClass} placeholder="Landmark (optional)" />
              </div>
              <div>
                <label className="label-spaced text-stone block mb-1.5">City *</label>
                <input name="city" value={addr.city} onChange={handleChange} required className={inputClass} placeholder="City" />
              </div>
              <div>
                <label className="label-spaced text-stone block mb-1.5">State *</label>
                <input name="state" value={addr.state} onChange={handleChange} required className={inputClass} placeholder="State" />
              </div>
              <div>
                <label className="label-spaced text-stone block mb-1.5">Pincode *</label>
                <input name="pincode" value={addr.pincode} onChange={handleChange} required className={inputClass} placeholder="6-digit pincode" />
              </div>
              <div>
                <label className="label-spaced text-stone block mb-1.5">Country</label>
                <input name="country" value={addr.country} readOnly className={`${inputClass} bg-sage/40 cursor-default`} />
              </div>
            </div>
          </div>

          {/* Order Summary */}
          <div className="lg:col-span-1">
            <div className="border border-olive/10 bg-parchment p-7 sticky top-24">
              <h2 className="font-display text-xl text-charcoal font-normal mb-6">Order Summary</h2>

              <div className="space-y-3 mb-5 text-sm">
                {items.map((item) => (
                  <div key={item._id} className="flex justify-between text-stone font-light">
                    <span className="truncate pr-2">{item.title} × {item.quantity}</span>
                    <span className="flex-shrink-0">₹{item.price * item.quantity}</span>
                  </div>
                ))}
              </div>

              <div className="h-px bg-olive/10 mb-4" />
              <div className="space-y-3 text-sm mb-4">
                <div className="flex justify-between text-stone font-light">
                  <span>Subtotal</span><span>₹{subtotal}</span>
                </div>
                <div className="flex justify-between text-stone font-light">
                  <span>Tax (18% GST)</span><span>₹{tax}</span>
                </div>
                <div className="flex justify-between text-stone font-light">
                  <span>Shipping</span>
                  <span className={shipping === 0 ? 'text-olive font-medium' : ''}>{shipping === 0 ? 'FREE' : `₹${shipping}`}</span>
                </div>
              </div>

              <div className="h-px bg-olive/10 mb-4" />
              <div className="flex justify-between font-bold text-charcoal mb-8">
                <span>Total</span><span>₹{total}</span>
              </div>

              <button
                onClick={handlePlaceOrder}
                disabled={loading}
                className="w-full bg-olive text-white py-4 text-sm font-bold hover:bg-olive-dark transition-colors disabled:opacity-60 flex items-center justify-center gap-2"
              >
                <Lock size={14} />
                {loading ? 'Processing…' : 'Place Order & Pay'}
              </button>

              <p className="text-xs text-stone font-light text-center mt-4">
                Secure payment via Razorpay
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
