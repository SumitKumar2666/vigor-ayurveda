import { useState, useEffect } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { ShoppingCart, User, Menu, X } from 'lucide-react';
import { useCartStore } from '../store/cart';
import { useAuthStore } from '../store/auth';

const ShieldLeafLogo = () => (
  <svg width="32" height="36" viewBox="0 0 32 36" fill="none" xmlns="http://www.w3.org/2000/svg">
    <path
      d="M16 1L3 7V20C3 27.5 9 33.5 16 35C23 33.5 29 27.5 29 20V7L16 1Z"
      stroke="#2F4D34" strokeWidth="1.5" fill="#F2F2EB"
    />
    <path
      d="M16 8C13 11 11 15 12 19C13 23 16 25 16 25C16 25 19 23 20 19C21 15 19 11 16 8Z"
      fill="#2F4D34"
    />
    <line x1="13" y1="22" x2="19" y2="13" stroke="#C7A24A" strokeWidth="0.8" />
    <line x1="16" y1="25" x2="16" y2="28" stroke="#2F4D34" strokeWidth="1" />
  </svg>
);

export const Navbar = () => {
  const items = useCartStore((state) => state.items);
  const user = useAuthStore((state) => state.user);
  const location = useLocation();
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8);
    window.addEventListener('scroll', onScroll);
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => setMobileOpen(false), [location]);

  const totalItems = items.reduce((n, i) => n + i.quantity, 0);

  return (
    <nav
      className={`sticky top-0 z-50 bg-sand font-ui transition-shadow duration-200 ${
        scrolled ? 'shadow-md' : 'border-b border-olive/10'
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">

          {/* Wordmark */}
          <Link to="/" className="flex items-center gap-2.5 group select-none">
            <ShieldLeafLogo />
            <span className="text-xl leading-none">
              <span className="font-bold text-olive">Vigor</span>
              <span className="font-light text-stone">Ayurveda</span>
            </span>
          </Link>

          {/* Desktop Nav */}
          <div className="hidden md:flex items-center gap-8">
            <Link
              to="/shop"
              className="label-spaced hover:text-olive transition-colors"
            >
              Shop
            </Link>
            <Link
              to="/shop?category=sexual-wellness"
              className="label-spaced hover:text-olive transition-colors"
            >
              Wellness
            </Link>
          </div>

          {/* Actions */}
          <div className="flex items-center gap-5">
            <Link to="/cart" className="relative group" aria-label="Cart">
              <ShoppingCart size={20} strokeWidth={1.5} className="text-charcoal group-hover:text-olive transition-colors" />
              {totalItems > 0 && (
                <span className="absolute -top-2 -right-2 bg-olive text-white text-[10px] font-bold rounded-full w-4 h-4 flex items-center justify-center leading-none">
                  {totalItems}
                </span>
              )}
            </Link>

            <Link to={user ? '/account' : '/auth'} aria-label="Account" className="group">
              <User size={20} strokeWidth={1.5} className="text-charcoal group-hover:text-olive transition-colors" />
            </Link>

            <button
              className="md:hidden text-charcoal"
              onClick={() => setMobileOpen(!mobileOpen)}
              aria-label="Menu"
            >
              {mobileOpen ? <X size={20} /> : <Menu size={20} />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile menu */}
      {mobileOpen && (
        <div className="md:hidden bg-sand border-t border-olive/10 px-6 py-4 space-y-4">
          <Link to="/shop" className="block label-spaced py-1 hover:text-olive">Shop All</Link>
          <Link to="/shop?category=sexual-wellness" className="block label-spaced py-1 hover:text-olive">Sexual Wellness</Link>
          <Link to="/shop?category=hormonal-balance" className="block label-spaced py-1 hover:text-olive">Hormonal Balance</Link>
          <Link to="/shop?category=digestive-health" className="block label-spaced py-1 hover:text-olive">Digestive Health</Link>
          <div className="border-t border-olive/10 pt-4">
            <Link to={user ? '/account' : '/auth'} className="block label-spaced py-1 hover:text-olive">
              {user ? 'My Account' : 'Sign In'}
            </Link>
          </div>
        </div>
      )}
    </nav>
  );
};
