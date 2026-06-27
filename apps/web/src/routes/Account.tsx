import { useEffect, useState } from 'react';
import { useNavigate, useSearchParams, Link } from 'react-router-dom';
import { User, Package, LogOut, Check } from 'lucide-react';
import { useAuthStore } from '../store/auth';
import api from '../lib/api';

interface Order {
  _id: string;
  items: Array<{ productId: string; title: string; price: number; quantity: number }>;
  total: number;
  status: string;
  createdAt: string;
  shippingAddress: { name: string; phone: string; addressLine1: string; city: string; state: string; pincode: string };
}

const STATUS_STYLES: Record<string, string> = {
  PENDING: 'bg-amber-50 text-amber-700 border-amber-200',
  PROCESSING: 'bg-blue-50 text-blue-700 border-blue-200',
  SHIPPED: 'bg-purple-50 text-purple-700 border-purple-200',
  DELIVERED: 'bg-olive/10 text-olive border-olive/20',
  CANCELLED: 'bg-red-50 text-red-600 border-red-200',
};

export default function Account() {
  const navigate = useNavigate();
  const [searchParams] = useSearchParams();
  const { user, logout } = useAuthStore();
  const [activeTab, setActiveTab] = useState(searchParams.get('tab') || 'profile');
  const [orders, setOrders] = useState<Order[]>([]);
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    if (!user) { navigate('/auth'); return; }
    if (activeTab === 'orders') fetchOrders();
  }, [user, navigate, activeTab]);

  const fetchOrders = async () => {
    setLoading(true);
    try {
      const { data } = await api.get('/orders/my-orders');
      setOrders(data);
    } catch {
      setOrders([]);
    } finally {
      setLoading(false);
    }
  };

  const handleLogout = () => { logout(); navigate('/'); };

  if (!user) return null;

  const NAV = [
    { id: 'profile', label: 'Profile', icon: <User size={15} /> },
    { id: 'orders', label: 'My Orders', icon: <Package size={15} /> },
  ];

  return (
    <div className="font-ui bg-sand min-h-screen">
      {/* Header */}
      <div className="bg-olive py-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <p className="label-spaced text-gold mb-3">Account</p>
          <h1 className="font-display text-4xl text-white font-normal">Welcome, {user.name.split(' ')[0]}</h1>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10">
        <div className="grid md:grid-cols-4 gap-8">

          {/* Sidebar */}
          <div className="md:col-span-1">
            <div className="border border-olive/10 bg-parchment p-4">
              <div className="text-center py-4 border-b border-olive/10 mb-4">
                <div className="w-14 h-14 bg-olive rounded-full flex items-center justify-center text-white text-xl font-bold mx-auto mb-2">
                  {user.name[0].toUpperCase()}
                </div>
                <p className="text-sm font-medium text-charcoal">{user.name}</p>
                <p className="text-xs text-stone font-light">{user.email}</p>
              </div>

              <nav className="space-y-1">
                {NAV.map((item) => (
                  <button
                    key={item.id}
                    onClick={() => setActiveTab(item.id)}
                    className={`w-full flex items-center gap-3 px-4 py-2.5 text-sm transition-colors text-left ${
                      activeTab === item.id
                        ? 'bg-olive/10 text-olive font-medium'
                        : 'text-stone font-light hover:text-charcoal hover:bg-sage/40'
                    }`}
                  >
                    {item.icon}
                    {item.label}
                  </button>
                ))}
                <button
                  onClick={handleLogout}
                  className="w-full flex items-center gap-3 px-4 py-2.5 text-sm text-stone font-light hover:text-red-600 hover:bg-red-50/50 transition-colors text-left"
                >
                  <LogOut size={15} />
                  Sign Out
                </button>
              </nav>
            </div>
          </div>

          {/* Content */}
          <div className="md:col-span-3">

            {activeTab === 'profile' && (
              <div className="border border-olive/10 bg-parchment p-8">
                <h2 className="font-display text-2xl text-charcoal font-normal mb-8">Profile Information</h2>

                <div className="space-y-6">
                  {[
                    { label: 'Name', value: user.name },
                    { label: 'Email', value: user.email },
                    ...(user.phone ? [{ label: 'Phone', value: user.phone }] : []),
                  ].map((row) => (
                    <div key={row.label} className="pb-5 border-b border-olive/10 last:border-0">
                      <p className="label-spaced text-stone mb-1">{row.label}</p>
                      <p className="text-charcoal font-light">{row.value}</p>
                    </div>
                  ))}
                  <div>
                    <p className="label-spaced text-stone mb-2">Account Type</p>
                    <span className="inline-block text-xs border border-olive/30 text-olive px-3 py-1 uppercase tracking-wider">
                      {user.role}
                    </span>
                  </div>
                </div>
              </div>
            )}

            {activeTab === 'orders' && (
              <div className="border border-olive/10 bg-parchment p-8">
                <h2 className="font-display text-2xl text-charcoal font-normal mb-6">My Orders</h2>

                {searchParams.get('success') === 'true' && (
                  <div className="flex items-start gap-3 mb-6 p-4 border border-olive/20 bg-olive/5 text-olive text-sm font-light">
                    <Check size={16} className="mt-0.5 flex-shrink-0" />
                    Order placed successfully! Thank you for your purchase.
                  </div>
                )}

                {loading ? (
                  <div className="space-y-4">
                    {[...Array(3)].map((_, i) => (
                      <div key={i} className="h-24 bg-sage/40 animate-pulse" />
                    ))}
                  </div>
                ) : orders.length === 0 ? (
                  <div className="text-center py-14">
                    <Package size={48} className="text-olive/20 mx-auto mb-4" strokeWidth={1} />
                    <p className="font-display text-xl text-charcoal font-normal mb-2">No orders yet</p>
                    <p className="text-stone font-light text-sm mb-6">Start your Ayurvedic wellness journey today.</p>
                    <Link
                      to="/shop"
                      className="inline-flex items-center gap-2 bg-olive text-white px-6 py-3 text-sm font-bold hover:bg-olive-dark transition-colors"
                    >
                      Shop Stacks
                    </Link>
                  </div>
                ) : (
                  <div className="space-y-4">
                    {orders.map((order) => (
                      <div key={order._id} className="border border-olive/10 p-5">
                        <div className="flex flex-wrap justify-between gap-3 mb-4">
                          <div>
                            <p className="label-spaced text-stone mb-1">Order ID</p>
                            <p className="text-xs text-charcoal font-light font-mono">…{order._id.slice(-10)}</p>
                          </div>
                          <div>
                            <p className="label-spaced text-stone mb-1">Date</p>
                            <p className="text-xs text-charcoal font-light">
                              {new Date(order.createdAt).toLocaleDateString('en-IN', { day: 'numeric', month: 'short', year: 'numeric' })}
                            </p>
                          </div>
                          <span className={`self-start text-[10px] font-medium border px-3 py-1 uppercase tracking-wider ${STATUS_STYLES[order.status] || 'bg-stone/10 text-stone border-stone/20'}`}>
                            {order.status}
                          </span>
                        </div>

                        <div className="h-px bg-olive/10 mb-4" />

                        <div className="space-y-1.5 mb-4">
                          {order.items.map((item, i) => (
                            <div key={i} className="flex justify-between text-sm font-light text-stone">
                              <span>{item.title} × {item.quantity}</span>
                              <span>₹{item.price * item.quantity}</span>
                            </div>
                          ))}
                        </div>

                        <div className="flex justify-between font-bold text-sm text-charcoal pt-3 border-t border-olive/10">
                          <span>Total</span>
                          <span>₹{order.total}</span>
                        </div>

                        {order.shippingAddress && (
                          <div className="mt-4 text-xs text-stone font-light">
                            <p className="label-spaced text-stone mb-1">Shipping to</p>
                            <p>{order.shippingAddress.name} · {order.shippingAddress.addressLine1}, {order.shippingAddress.city} {order.shippingAddress.pincode}</p>
                          </div>
                        )}
                      </div>
                    ))}
                  </div>
                )}
              </div>
            )}

          </div>
        </div>
      </div>
    </div>
  );
}
