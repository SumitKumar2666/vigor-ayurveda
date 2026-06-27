import { useEffect, useState } from 'react';
import { useParams, useNavigate, Link } from 'react-router-dom';
import { ArrowLeft, ShoppingCart, Check, ChevronRight } from 'lucide-react';
import { useCartStore } from '../store/cart';
import api from '../lib/api';

interface Product {
  _id: string;
  slug: string;
  title: string;
  description: string;
  ingredients: string[];
  benefits: string[];
  price: number;
  mrp: number;
  images: string[];
  stock: number;
  categoryId: { name: string; slug: string };
}

export default function ProductDetail() {
  const { slug } = useParams<{ slug: string }>();
  const navigate = useNavigate();
  const [product, setProduct] = useState<Product | null>(null);
  const [quantity, setQuantity] = useState(1);
  const [loading, setLoading] = useState(true);
  const [added, setAdded] = useState(false);
  const addToCart = useCartStore((state) => state.addToCart);

  useEffect(() => {
    if (!slug) return;
    setLoading(true);
    api.get(`/products/${slug}`)
      .then((res) => setProduct(res.data))
      .catch(() => setProduct(null))
      .finally(() => setLoading(false));
  }, [slug]);

  const handleAddToCart = () => {
    if (!product) return;
    for (let i = 0; i < quantity; i++) {
      addToCart({
        _id: product._id,
        id: product._id,
        title: product.title,
        price: product.price,
        image: product.images[0] || '',
        images: product.images,
      });
    }
    setAdded(true);
    setTimeout(() => setAdded(false), 2000);
  };

  if (loading) {
    return (
      <div className="min-h-screen bg-sand flex items-center justify-center">
        <div className="animate-pulse space-y-4 w-full max-w-4xl px-4">
          <div className="h-4 bg-sage w-32 rounded" />
          <div className="h-80 bg-sage rounded" />
        </div>
      </div>
    );
  }

  if (!product) {
    return (
      <div className="min-h-screen bg-sand flex flex-col items-center justify-center gap-4">
        <h2 className="font-display text-2xl text-charcoal">Product not found</h2>
        <Link to="/shop" className="text-olive text-sm font-medium hover:underline">← Back to Shop</Link>
      </div>
    );
  }

  const discount = product.mrp
    ? Math.round(((product.mrp - product.price) / product.mrp) * 100)
    : 0;

  return (
    <div className="font-ui bg-sand min-h-screen">

      {/* Breadcrumb */}
      <div className="border-b border-olive/10 bg-sand">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-3 flex items-center gap-2 text-xs text-stone font-light">
          <Link to="/" className="hover:text-olive transition-colors">Home</Link>
          <ChevronRight size={12} />
          <Link to="/shop" className="hover:text-olive transition-colors">Shop</Link>
          <ChevronRight size={12} />
          {product.categoryId?.name && (
            <>
              <Link to={`/shop?category=${product.categoryId.slug}`} className="hover:text-olive transition-colors">
                {product.categoryId.name}
              </Link>
              <ChevronRight size={12} />
            </>
          )}
          <span className="text-charcoal">{product.title}</span>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <button
          onClick={() => navigate(-1)}
          className="inline-flex items-center gap-2 text-stone text-sm font-light hover:text-olive transition-colors mb-8"
        >
          <ArrowLeft size={14} /> Back
        </button>

        <div className="grid md:grid-cols-2 gap-14">

          {/* Image */}
          <div>
            <div className="bg-sage/40 border border-olive/10 aspect-square overflow-hidden relative">
              {discount > 0 && (
                <span className="absolute top-4 left-4 bg-olive text-white text-xs font-bold px-3 py-1 z-10">
                  {discount}% OFF
                </span>
              )}
              {product.images[0] ? (
                <img
                  src={product.images[0]}
                  alt={product.title}
                  className="w-full h-full object-cover"
                />
              ) : (
                <div className="w-full h-full flex items-center justify-center">
                  <svg viewBox="0 0 120 120" className="w-32 h-32 opacity-20" xmlns="http://www.w3.org/2000/svg">
                    <path d="M60 15 Q45 35 45 60 Q45 85 60 95 Q75 85 75 60 Q75 35 60 15Z" fill="#2F4D34"/>
                    <line x1="50" y1="82" x2="70" y2="50" stroke="#C7A24A" strokeWidth="1.5"/>
                  </svg>
                </div>
              )}
            </div>
          </div>

          {/* Details */}
          <div>
            {product.categoryId?.name && (
              <p className="label-spaced text-stone mb-3">{product.categoryId.name}</p>
            )}
            <h1 className="font-display text-3xl sm:text-4xl text-charcoal font-normal leading-tight mb-5">
              {product.title}
            </h1>

            {/* Price */}
            <div className="flex items-baseline gap-3 mb-6">
              <span className="text-3xl font-bold text-olive">₹{product.price}</span>
              {product.mrp > product.price && (
                <span className="text-xl text-stone line-through font-light">₹{product.mrp}</span>
              )}
              {discount > 0 && (
                <span className="text-xs font-bold text-olive border border-olive/30 px-2 py-0.5">
                  {discount}% OFF
                </span>
              )}
            </div>

            <div className="h-px bg-olive/10 mb-6" />

            <p className="text-stone font-light text-sm leading-relaxed mb-8">{product.description}</p>

            {/* Stock */}
            <div className="mb-6">
              {product.stock > 0 ? (
                <span className="inline-flex items-center gap-1.5 text-xs text-olive font-medium">
                  <span className="w-1.5 h-1.5 rounded-full bg-olive inline-block" />
                  In Stock · {product.stock} available
                </span>
              ) : (
                <span className="inline-flex items-center gap-1.5 text-xs text-red-600 font-medium">
                  <span className="w-1.5 h-1.5 rounded-full bg-red-500 inline-block" />
                  Out of Stock
                </span>
              )}
            </div>

            {/* Quantity */}
            {product.stock > 0 && (
              <div className="flex items-center gap-0 mb-6">
                <button
                  onClick={() => setQuantity(Math.max(1, quantity - 1))}
                  className="w-10 h-10 border border-olive/20 text-charcoal hover:bg-sage/50 transition-colors text-lg font-light"
                >
                  −
                </button>
                <span className="w-12 h-10 border-t border-b border-olive/20 flex items-center justify-center text-sm font-medium">
                  {quantity}
                </span>
                <button
                  onClick={() => setQuantity(Math.min(product.stock, quantity + 1))}
                  className="w-10 h-10 border border-olive/20 text-charcoal hover:bg-sage/50 transition-colors text-lg font-light"
                >
                  +
                </button>
              </div>
            )}

            {/* CTA */}
            <button
              onClick={handleAddToCart}
              disabled={product.stock === 0}
              className={`w-full flex items-center justify-center gap-2 py-4 text-sm font-bold transition-colors mb-4 ${
                added
                  ? 'bg-gold text-charcoal'
                  : product.stock === 0
                  ? 'bg-stone/30 text-stone cursor-not-allowed'
                  : 'bg-olive text-white hover:bg-olive-dark'
              }`}
            >
              {added ? (
                <><Check size={16} /> Added to Cart</>
              ) : product.stock > 0 ? (
                <><ShoppingCart size={16} /> Add to Cart</>
              ) : (
                'Out of Stock'
              )}
            </button>

            {product.stock > 0 && (
              <button
                onClick={() => { handleAddToCart(); navigate('/cart'); }}
                disabled={product.stock === 0}
                className="w-full border border-olive text-olive py-3.5 text-sm font-medium hover:bg-sage/40 transition-colors"
              >
                Buy Now
              </button>
            )}

            {/* Shipping note */}
            <p className="text-xs text-stone font-light mt-4 text-center">
              ✓ Free shipping on orders above ₹999 &nbsp;·&nbsp; ✓ Authentic Ayurvedic herbs
            </p>

            {/* Divider */}
            <div className="ornament-divider mt-8">
              <div className="ornament-divider-diamond" />
            </div>

            {/* Benefits */}
            {product.benefits.length > 0 && (
              <div className="mb-8">
                <h3 className="font-display text-lg text-charcoal font-normal mb-4">Key Benefits</h3>
                <ul className="space-y-3">
                  {product.benefits.map((b, i) => (
                    <li key={i} className="flex items-start gap-3 text-sm text-stone font-light">
                      <Check size={14} className="text-olive mt-0.5 flex-shrink-0" />
                      {b}
                    </li>
                  ))}
                </ul>
              </div>
            )}

            {/* Ingredients */}
            {product.ingredients.length > 0 && (
              <div>
                <h3 className="font-display text-lg text-charcoal font-normal mb-4">Ingredients</h3>
                <div className="flex flex-wrap gap-2">
                  {product.ingredients.map((ing, i) => (
                    <span key={i} className="text-xs border border-olive/20 text-olive px-3 py-1 font-light">
                      {ing}
                    </span>
                  ))}
                </div>
              </div>
            )}
          </div>
        </div>
      </div>

      {/* Disclaimer */}
      <div className="bg-parchment border-t border-olive/10 py-4 text-center">
        <p className="text-xs text-stone font-light">
          Educational content. Not medical advice. Results vary. Consult a qualified Ayurvedic practitioner.
        </p>
      </div>
    </div>
  );
}
