import { useEffect, useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { BarChart2, ShoppingBag, Users, FileText, Package, TrendingUp } from 'lucide-react';
import { useAuthStore } from '../store/auth';
import api from '../lib/api';

interface DashboardStats {
  totalProducts: number; totalCategories: number; totalOrders: number;
  totalUsers: number; totalBlogPosts: number; totalRevenue: number; pendingOrders: number;
}

interface Order {
  _id: string;
  items: Array<{ title: string; quantity: number }>;
  total: number; status: string; createdAt: string;
  userId: { name: string; email: string };
}

const STATUS_STYLES: Record<string, string> = {
  PENDING: 'bg-amber-50 text-amber-700 border-amber-200',
  PROCESSING: 'bg-blue-50 text-blue-700 border-blue-200',
  SHIPPED: 'bg-purple-50 text-purple-700 border-purple-200',
  DELIVERED: 'bg-olive/10 text-olive border-olive/20',
  CANCELLED: 'bg-red-50 text-red-600 border-red-200',
};

export default function Admin() {
  const navigate = useNavigate();
  const { user } = useAuthStore();
  const [activeTab, setActiveTab] = useState('dashboard');
  const [stats, setStats] = useState<DashboardStats | null>(null);
  const [orders, setOrders] = useState<Order[]>([]);
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    if (!user || user.role !== 'ADMIN') { navigate('/'); return; }
    if (activeTab === 'dashboard') fetchStats();
    else if (activeTab === 'orders') fetchOrders();
  }, [user, navigate, activeTab]);

  const fetchStats = async () => {
    setLoading(true);
    try { const { data } = await api.get('/admin/dashboard'); setStats(data); }
    catch { setStats(null); } finally { setLoading(false); }
  };

  const fetchOrders = async () => {
    setLoading(true);
    try { const { data } = await api.get('/admin/orders'); setOrders(data); }
    catch { setOrders([]); } finally { setLoading(false); }
  };

  const updateOrderStatus = async (orderId: string, status: string) => {
    try { await api.put(`/admin/orders/${orderId}/status`, { status }); fetchOrders(); }
    catch { alert('Failed to update status'); }
  };

  if (!user || user.role !== 'ADMIN') return null;

  const STAT_CARDS = stats ? [
    { label: 'Total Revenue', value: `₹${stats.totalRevenue.toLocaleString()}`, icon: <TrendingUp size={18} />, accent: true },
    { label: 'Total Orders', value: stats.totalOrders, sub: `${stats.pendingOrders} pending`, icon: <ShoppingBag size={18} /> },
    { label: 'Total Users', value: stats.totalUsers, icon: <Users size={18} /> },
    { label: 'Products', value: stats.totalProducts, icon: <Package size={18} /> },
    { label: 'Categories', value: stats.totalCategories, icon: <BarChart2 size={18} /> },
    { label: 'Blog Posts', value: stats.totalBlogPosts, icon: <FileText size={18} /> },
  ] : [];

  return (
    <div className="font-ui bg-sand min-h-screen">
      {/* Header */}
      <div className="bg-olive py-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <p className="label-spaced text-gold mb-3">Administration</p>
          <h1 className="font-display text-4xl text-white font-normal">Dashboard</h1>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10">
        <div className="grid md:grid-cols-5 gap-8">

          {/* Sidebar */}
          <div className="md:col-span-1">
            <div className="border border-olive/10 bg-parchment p-4">
              <nav className="space-y-1">
                {[
                  { id: 'dashboard', label: 'Dashboard', icon: <BarChart2 size={15} /> },
                  { id: 'orders', label: 'Orders', icon: <ShoppingBag size={15} /> },
                ].map((item) => (
                  <button
                    key={item.id}
                    onClick={() => setActiveTab(item.id)}
                    className={`w-full flex items-center gap-3 px-4 py-2.5 text-sm transition-colors text-left ${
                      activeTab === item.id
                        ? 'bg-olive/10 text-olive font-medium'
                        : 'text-stone font-light hover:text-charcoal hover:bg-sage/40'
                    }`}
                  >
                    {item.icon} {item.label}
                  </button>
                ))}
                <div className="border-t border-olive/10 pt-2 mt-2">
                  <Link
                    to="/shop"
                    className="flex items-center gap-3 px-4 py-2.5 text-sm text-stone font-light hover:text-olive transition-colors"
                  >
                    <Package size={15} /> View Store
                  </Link>
                </div>
              </nav>
            </div>
          </div>

          {/* Content */}
          <div className="md:col-span-4">

            {activeTab === 'dashboard' && (
              loading ? (
                <div className="grid md:grid-cols-3 gap-4">
                  {[...Array(6)].map((_, i) => <div key={i} className="h-24 bg-sage/40 animate-pulse" />)}
                </div>
              ) : stats ? (
                <div className="grid md:grid-cols-3 gap-5">
                  {STAT_CARDS.map((card) => (
                    <div key={card.label} className={`border p-6 ${card.accent ? 'bg-olive border-olive text-white' : 'bg-parchment border-olive/10'}`}>
                      <div className={`mb-4 ${card.accent ? 'text-gold' : 'text-olive/50'}`}>{card.icon}</div>
                      <p className={`label-spaced mb-2 ${card.accent ? 'text-white/50' : 'text-stone'}`}>{card.label}</p>
                      <p className={`font-bold text-2xl ${card.accent ? 'text-gold' : 'text-charcoal'}`}>{card.value}</p>
                      {card.sub && <p className={`text-xs font-light mt-1 ${card.accent ? 'text-white/50' : 'text-stone'}`}>{card.sub}</p>}
                    </div>
                  ))}
                </div>
              ) : (
                <p className="text-stone font-light">Failed to load stats.</p>
              )
            )}

            {activeTab === 'orders' && (
              <div className="border border-olive/10 bg-parchment p-7">
                <h2 className="font-display text-2xl text-charcoal font-normal mb-6">All Orders</h2>

                {loading ? (
                  <div className="space-y-4">
                    {[...Array(4)].map((_, i) => <div key={i} className="h-20 bg-sage/40 animate-pulse" />)}
                  </div>
                ) : orders.length === 0 ? (
                  <p className="text-stone font-light">No orders yet.</p>
                ) : (
                  <div className="space-y-4">
                    {orders.map((order) => (
                      <div key={order._id} className="border border-olive/10 p-5">
                        <div className="flex flex-wrap justify-between gap-3 mb-3">
                          <div>
                            <p className="text-sm font-medium text-charcoal">{order.userId.name}</p>
                            <p className="text-xs text-stone font-light">{order.userId.email}</p>
                            <p className="text-xs text-stone font-light mt-0.5">
                              {new Date(order.createdAt).toLocaleString('en-IN')}
                            </p>
                          </div>
                          <div className="text-right">
                            <p className="font-bold text-charcoal">₹{order.total}</p>
                            <p className="text-xs text-stone font-light font-mono">…{order._id.slice(-8)}</p>
                          </div>
                        </div>

                        <div className="text-xs text-stone font-light mb-3">
                          {order.items.map((item, i) => (
                            <span key={i}>{item.title} ×{item.quantity}{i < order.items.length - 1 ? ' · ' : ''}</span>
                          ))}
                        </div>

                        <div className="flex items-center gap-3">
                          <span className={`text-[10px] font-medium border px-2.5 py-0.5 uppercase tracking-wider ${STATUS_STYLES[order.status] || 'bg-stone/10 text-stone border-stone/20'}`}>
                            {order.status}
                          </span>
                          <select
                            value={order.status}
                            onChange={(e) => updateOrderStatus(order._id, e.target.value)}
                            className="border border-olive/20 bg-sand text-xs text-charcoal px-3 py-1.5 focus:outline-none focus:border-olive/60 font-light"
                          >
                            {['PENDING', 'PROCESSING', 'SHIPPED', 'DELIVERED', 'CANCELLED'].map((s) => (
                              <option key={s} value={s}>{s}</option>
                            ))}
                          </select>
                        </div>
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
