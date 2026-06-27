import { Link } from 'react-router-dom';
import { Instagram } from 'lucide-react';

export const Footer = () => {
  return (
    <footer className="bg-olive text-white/80 font-ui mt-auto">
      {/* Main grid */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-10">

          {/* Brand */}
          <div className="md:col-span-1">
            <div className="mb-3">
              <span className="text-2xl font-bold text-white">Vigor</span>
              <span className="text-2xl font-light text-gold">Ayurveda</span>
            </div>
            <div className="flex items-center gap-3 mb-4">
              <div className="flex-1 h-px bg-gold/40" />
              <span className="text-gold text-[10px] tracking-widest uppercase">Ancient Wisdom. Modern Vitality.</span>
              <div className="flex-1 h-px bg-gold/40" />
            </div>
            <p className="text-sm text-white/60 leading-relaxed mb-5">
              Rooted in Nature. Backed by Tradition.
            </p>
            <a
              href="https://www.instagram.com/vigorayurveda/"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 text-sm text-gold hover:text-white transition-colors"
            >
              <Instagram size={16} />
              @vigorayurveda
            </a>
          </div>

          {/* Shop */}
          <div>
            <h4 className="label-spaced text-white mb-5">Shop</h4>
            <ul className="space-y-3 text-sm">
              {[
                ['Sexual Wellness', '/shop?category=sexual-wellness'],
                ['Hormonal Balance', '/shop?category=hormonal-balance'],
                ['Digestive Health', '/shop?category=digestive-health'],
                ['Foundation Stacks', '/shop?category=foundation-stacks'],
              ].map(([label, to]) => (
                <li key={to}>
                  <Link to={to} className="text-white/60 hover:text-gold transition-colors">
                    {label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Learn */}
          <div>
            <h4 className="label-spaced text-white mb-5">Learn</h4>
            <ul className="space-y-3 text-sm">
              {[
                ['Blog', '/learn'],
                ['About Us', '/learn/about'],
                ['Ingredients', '/learn/ingredients'],
                ['Contact', '/contact'],
              ].map(([label, to]) => (
                <li key={to}>
                  <Link to={to} className="text-white/60 hover:text-gold transition-colors">
                    {label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Legal */}
          <div>
            <h4 className="label-spaced text-white mb-5">Legal</h4>
            <ul className="space-y-3 text-sm">
              {[
                ['Terms of Service', '/legal/terms'],
                ['Privacy Policy', '/legal/privacy'],
                ['Disclaimer', '/legal/disclaimer'],
              ].map(([label, to]) => (
                <li key={to}>
                  <Link to={to} className="text-white/60 hover:text-gold transition-colors">
                    {label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>

      {/* Bottom bar */}
      <div className="border-t border-white/10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6 flex flex-col md:flex-row justify-between items-center gap-3 text-xs text-white/40">
          <p>
            ⚠️ Educational content only. Not medical advice. Results vary. Sexual-wellness content is 18+.
          </p>
          <p>© 2025 vigorAyurveda. All rights reserved.</p>
        </div>
      </div>
    </footer>
  );
};
