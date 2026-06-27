import { useEffect, useState } from 'react';
import { Link, useSearchParams } from 'react-router-dom';
import { ShoppingCart, SlidersHorizontal } from 'lucide-react';
import api from '../lib/api';
import { useCartStore } from '../store/cart';

const CATEGORIES = [
  { label: 'All Stacks', value: '' },
  { label: 'Sexual Wellness', value: 'sexual-wellness' },
  { label: 'Hormonal Balance', value: 'hormonal-balance' },
  { label: 'Digestive Health', value: 'digestive-health' },
  { label: 'Foundation', value: 'foundation-stacks' },
];

export default function Shop() {
  const [products, setProducts] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);
  const [searchParams, setSearchParams] = useSearchParams();
  const addToCart = useCartStore((state) => state.addToCart);
  const activeCategory = searchParams.get('category') || '';

  useEffect(() => {
    setLoading(true);
    const params = new URLSearchParams();
    if (activeCategory) params.append('category', activeCategory);
    const search = searchParams.get('search');
    if (search) params.append('search', search);

    api
      .get(`/products?${params}`)
      .then((res: any) => setProducts(res.data))
      .catch(() => setProducts([]))
      .finally(() => setLoading(false));
  }, [searchParams]);

  const setCategory = (cat: string) => {
    const next = new URLSearchParams(searchParams);
    if (cat) next.set('category', cat);
    else next.delete('category');
    setSearchParams(next);
  };

  return (
    <div className="font-ui bg-sand min-h-screen">

      {/* Page header */}
      <div className="bg-olive py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <p className="label-spaced text-gold mb-3">The Collection</p>
          <h1 className="font-display text-4xl text-white font-normal">Shop Stacks</h1>
          <p className="text-white/50 font-light text-sm mt-3 max-w-md">
            Every stack formulated to Ayurvedic standards — standardised extracts, honest doses, zero fillers.
          </p>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10">

        {/* Category filter */}
        <div className="flex items-center gap-2 flex-wrap mb-10 pb-6 border-b border-olive/10">
          <SlidersHorizontal size={14} className="text-stone mr-1" />
          {CATEGORIES.map((cat) => (
            <button
              key={cat.value}
              onClick={() => setCategory(cat.value)}
              className={`text-xs px-4 py-1.5 border transition-colors ${
                activeCategory === cat.value
                  ? 'bg-olive text-white border-olive'
                  : 'border-olive/20 text-stone hover:border-olive/40 hover:text-charcoal'
              }`}
            >
              {cat.label}
            </button>
          ))}
        </div>

        {/* Grid */}
        {loading ? (
          <div className="grid md:grid-cols-3 lg:grid-cols-4 gap-6">
            {[...Array(8)].map((_, i) => (
              <div key={i} className="bg-sage/50 animate-pulse h-72" />
            ))}
          </div>
        ) : products.length === 0 ? (
          <div className="text-center py-24">
            <div className="ornament-divider max-w-xs mx-auto mb-8">
              <div className="ornament-divider-diamond" />
            </div>
            <h2 className="font-display text-2xl text-charcoal font-normal mb-3">No products found</h2>
            <p className="text-stone font-light text-sm">Try a different category or check back soon.</p>
          </div>
        ) : (
          <div className="grid md:grid-cols-3 lg:grid-cols-4 gap-6">
            {products.map((product: any) => {
              const discount = product.mrp
                ? Math.round(((product.mrp - product.price) / product.mrp) * 100)
                : 0;

              return (
                <div key={product._id} className="group bg-sand border border-olive/10 hover:border-olive/30 transition-colors">
                  {/* Image */}
                  <Link to={`/product/${product.slug}`}>
                    <div className="aspect-square bg-sage/40 overflow-hidden relative">
                      {discount > 0 && (
                        <span className="absolute top-3 left-3 bg-olive text-white text-[10px] font-bold px-2 py-0.5 tracking-wider z-10">
                          {discount}% OFF
                        </span>
                      )}
                      {product.images?.[0] ? (
                        <img
                          src={product.images[0]}
                          alt={product.title}
                          className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                        />
                      ) : (
                        <div className="w-full h-full flex items-center justify-center">
                          <svg viewBox="0 0 80 80" className="w-20 h-20 opacity-20" xmlns="http://www.w3.org/2000/svg">
                            <path d="M40 10 Q30 25 30 40 Q30 55 40 65 Q50 55 50 40 Q50 25 40 10Z" fill="#2F4D34"/>
                            <line x1="35" y1="55" x2="45" y2="35" stroke="#C7A24A" strokeWidth="1"/>
                          </svg>
                        </div>
                      )}
                    </div>
                  </Link>

                  {/* Info */}
                  <div className="p-5">
                    {product.categoryId?.name && (
                      <p className="label-spaced text-stone mb-1">{product.categoryId.name}</p>
                    )}
                    <Link to={`/product/${product.slug}`}>
                      <h3 className="font-display text-base text-charcoal font-normal leading-snug mb-3 group-hover:text-olive transition-colors">
                        {product.title}
                      </h3>
                    </Link>
                    <div className="flex items-baseline gap-2 mb-4">
                      <span className="text-olive font-bold text-lg">₹{product.price}</span>
                      {product.mrp > product.price && (
                        <span className="text-stone text-sm line-through font-light">₹{product.mrp}</span>
                      )}
                    </div>
                    <button
                      onClick={() => addToCart({ ...product, quantity: 1 })}
                      className="w-full flex items-center justify-center gap-2 bg-olive text-white text-xs font-medium py-2.5 hover:bg-olive-dark transition-colors"
                    >
                      <ShoppingCart size={14} />
                      Add to Cart
                    </button>
                  </div>
                </div>
              );
            })}
          </div>
        )}
      </div>
    </div>
  );
}
