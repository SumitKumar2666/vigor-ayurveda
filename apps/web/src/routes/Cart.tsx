import { useNavigate, Link } from 'react-router-dom';
import { Trash2, ShoppingBag, ArrowRight, Minus, Plus } from 'lucide-react';
import { useCartStore } from '../store/cart';

export default function Cart() {
  const navigate = useNavigate();
  const { items, removeFromCart, updateQuantity, clearCart } = useCartStore();

  const subtotal = items.reduce((sum, item) => sum + item.price * item.quantity, 0);
  const tax = Math.round(subtotal * 0.18);
  const shipping = subtotal > 999 ? 0 : 99;
  const total = subtotal + tax + shipping;

  if (items.length === 0) {
    return (
      <div className="min-h-screen bg-sand font-ui flex flex-col items-center justify-center gap-6 px-4">
        <div className="text-olive/20">
          <ShoppingBag size={64} strokeWidth={1} />
        </div>
        <h1 className="font-display text-3xl text-charcoal font-normal">Your Cart is Empty</h1>
        <p className="text-stone font-light text-sm max-w-xs text-center">
          Your vitality stack awaits. Browse our Ayurvedic formulations to get started.
        </p>
        <Link
          to="/shop"
          className="inline-flex items-center gap-2 bg-olive text-white px-8 py-3.5 text-sm font-bold hover:bg-olive-dark transition-colors"
        >
          Shop Stacks <ArrowRight size={16} />
        </Link>
      </div>
    );
  }

  return (
    <div className="font-ui bg-sand min-h-screen">
      {/* Header */}
      <div className="bg-olive py-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <p className="label-spaced text-gold mb-3">Review</p>
          <h1 className="font-display text-4xl text-white font-normal">Your Cart</h1>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10">
        <div className="grid lg:grid-cols-3 gap-10">

          {/* Items */}
          <div className="lg:col-span-2 space-y-0">
            {/* Free shipping progress */}
            {subtotal < 999 && (
              <div className="mb-6 p-4 border border-olive/10 bg-sage/30">
                <div className="flex justify-between text-xs text-stone font-light mb-2">
                  <span>Add ₹{999 - subtotal} more for free shipping</span>
                  <span>₹999</span>
                </div>
                <div className="h-1 bg-olive/10 rounded-full overflow-hidden">
                  <div
                    className="h-full bg-olive transition-all duration-500"
                    style={{ width: `${Math.min(100, (subtotal / 999) * 100)}%` }}
                  />
                </div>
              </div>
            )}
            {subtotal >= 999 && (
              <div className="mb-6 p-4 border border-olive/20 bg-sage/40 text-xs text-olive font-medium">
                ✓ You've unlocked free shipping!
              </div>
            )}

            {items.map((item, idx) => (
              <div key={item._id}>
                <div className="flex gap-5 py-6">
                  <Link to={`/product/${item.slug || item._id}`} className="flex-shrink-0">
                    <div className="w-20 h-20 bg-sage/40 border border-olive/10 overflow-hidden">
                      {(item.images?.[0] || item.image) ? (
                        <img
                          src={item.images?.[0] || item.image}
                          alt={item.title}
                          className="w-full h-full object-cover"
                        />
                      ) : (
                        <div className="w-full h-full flex items-center justify-center">
                          <svg viewBox="0 0 40 40" className="w-8 h-8 opacity-20" xmlns="http://www.w3.org/2000/svg">
                            <path d="M20 5Q14 12 14 20 Q14 28 20 32 Q26 28 26 20 Q26 12 20 5Z" fill="#2F4D34"/>
                          </svg>
                        </div>
                      )}
                    </div>
                  </Link>

                  <div className="flex-1 min-w-0">
                    <Link to={`/product/${item.slug || item._id}`}>
                      <h3 className="font-display text-base text-charcoal font-normal leading-snug mb-1 hover:text-olive transition-colors">
                        {item.title}
                      </h3>
                    </Link>
                    <p className="text-olive font-bold text-sm mb-3">₹{item.price}</p>

                    <div className="flex items-center gap-3">
                      <div className="flex items-center">
                        <button
                          onClick={() => updateQuantity(item._id, Math.max(1, item.quantity - 1))}
                          className="w-8 h-8 border border-olive/20 flex items-center justify-center hover:bg-sage/50 transition-colors"
                        >
                          <Minus size={12} />
                        </button>
                        <span className="w-10 h-8 border-t border-b border-olive/20 flex items-center justify-center text-xs font-medium">
                          {item.quantity}
                        </span>
                        <button
                          onClick={() => updateQuantity(item._id, item.quantity + 1)}
                          className="w-8 h-8 border border-olive/20 flex items-center justify-center hover:bg-sage/50 transition-colors"
                        >
                          <Plus size={12} />
                        </button>
                      </div>
                      <button
                        onClick={() => removeFromCart(item._id)}
                        className="text-stone hover:text-red-500 transition-colors"
                      >
                        <Trash2 size={14} />
                      </button>
                    </div>
                  </div>

                  <div className="text-right flex-shrink-0">
                    <p className="font-bold text-charcoal">₹{item.price * item.quantity}</p>
                  </div>
                </div>
                {idx < items.length - 1 && <div className="h-px bg-olive/10" />}
              </div>
            ))}

            <div className="flex justify-between items-center pt-4 border-t border-olive/10">
              <button
                onClick={clearCart}
                className="text-xs text-stone font-light hover:text-red-500 transition-colors"
              >
                Clear cart
              </button>
              <Link to="/shop" className="text-xs text-olive hover:underline font-medium">
                ← Continue Shopping
              </Link>
            </div>
          </div>

          {/* Summary */}
          <div className="lg:col-span-1">
            <div className="border border-olive/10 bg-parchment p-7 sticky top-24">
              <h2 className="font-display text-xl text-charcoal font-normal mb-6">Order Summary</h2>

              <div className="space-y-3 text-sm mb-6">
                <div className="flex justify-between text-stone font-light">
                  <span>Subtotal ({items.reduce((n, i) => n + i.quantity, 0)} items)</span>
                  <span>₹{subtotal}</span>
                </div>
                <div className="flex justify-between text-stone font-light">
                  <span>Tax (18% GST)</span>
                  <span>₹{tax}</span>
                </div>
                <div className="flex justify-between text-stone font-light">
                  <span>Shipping</span>
                  <span className={shipping === 0 ? 'text-olive font-medium' : ''}>
                    {shipping === 0 ? 'FREE' : `₹${shipping}`}
                  </span>
                </div>
              </div>

              <div className="h-px bg-olive/10 mb-4" />
              <div className="flex justify-between text-charcoal font-bold mb-8">
                <span>Total</span>
                <span>₹{total}</span>
              </div>

              <button
                onClick={() => navigate('/checkout')}
                className="w-full bg-olive text-white py-4 text-sm font-bold hover:bg-olive-dark transition-colors flex items-center justify-center gap-2"
              >
                Proceed to Checkout <ArrowRight size={16} />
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
