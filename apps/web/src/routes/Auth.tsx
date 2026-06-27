import { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { useAuthStore } from '../store/auth';

const inputClass =
  'w-full border border-olive/20 bg-sand px-4 py-3 text-sm text-charcoal font-light placeholder:text-stone/50 focus:outline-none focus:border-olive/60 transition-colors';

export default function Auth() {
  const navigate = useNavigate();
  const { login, register, isLoading } = useAuthStore();
  const [tab, setTab] = useState<'login' | 'register'>('login');
  const [error, setError] = useState('');

  const [loginData, setLoginData] = useState({ email: '', password: '' });
  const [regData, setRegData] = useState({ name: '', email: '', password: '', phone: '' });

  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault();
    setError('');
    try {
      await login(loginData.email, loginData.password);
      navigate('/account');
    } catch {
      setError('Invalid email or password.');
    }
  };

  const handleRegister = async (e: React.FormEvent) => {
    e.preventDefault();
    setError('');
    try {
      await register(regData);
      navigate('/account');
    } catch {
      setError('Registration failed. Email may already be in use.');
    }
  };

  return (
    <div className="font-ui bg-sand min-h-screen flex">

      {/* Left panel — brand */}
      <div className="hidden lg:flex lg:w-1/2 bg-olive flex-col justify-between p-14 relative overflow-hidden">
        {/* Mandala bg */}
        <div className="absolute inset-0 pointer-events-none opacity-5">
          <svg viewBox="0 0 600 600" className="w-full h-full" xmlns="http://www.w3.org/2000/svg">
            <circle cx="300" cy="300" r="280" stroke="white" strokeWidth="0.5" fill="none"/>
            <circle cx="300" cy="300" r="220" stroke="white" strokeWidth="0.5" fill="none"/>
            <circle cx="300" cy="300" r="160" stroke="white" strokeWidth="0.5" fill="none"/>
            {[...Array(18)].map((_, i) => {
              const a = (i * 20 * Math.PI) / 180;
              return <line key={i} x1={300 + 160 * Math.cos(a)} y1={300 + 160 * Math.sin(a)} x2={300 + 280 * Math.cos(a)} y2={300 + 280 * Math.sin(a)} stroke="white" strokeWidth="0.4"/>;
            })}
          </svg>
        </div>

        <Link to="/" className="relative z-10">
          <span className="text-3xl font-bold text-white">Vigor</span>
          <span className="text-3xl font-light text-gold">Ayurveda</span>
        </Link>

        <div className="relative z-10">
          <blockquote className="font-display text-2xl text-white font-normal italic leading-relaxed mb-6">
            "Vitality isn't a pill;<br/>it's a practice."
          </blockquote>
          <div className="flex items-center gap-3">
            <div className="flex-1 h-px bg-gold/40" />
            <span className="text-gold text-[10px] tracking-widest uppercase">Ancient Wisdom · Modern Vitality</span>
            <div className="flex-1 h-px bg-gold/40" />
          </div>
        </div>

        <p className="relative z-10 text-white/30 text-xs font-light">
          Educational content only. Not medical advice.
        </p>
      </div>

      {/* Right panel — form */}
      <div className="flex-1 flex items-center justify-center px-6 py-12">
        <div className="w-full max-w-md">

          {/* Logo (mobile) */}
          <Link to="/" className="flex lg:hidden mb-10">
            <span className="text-2xl font-bold text-olive">Vigor</span>
            <span className="text-2xl font-light text-stone">Ayurveda</span>
          </Link>

          {/* Tabs */}
          <div className="flex border-b border-olive/10 mb-8">
            {(['login', 'register'] as const).map((t) => (
              <button
                key={t}
                onClick={() => { setTab(t); setError(''); }}
                className={`flex-1 py-3 text-sm font-medium transition-colors capitalize ${
                  tab === t
                    ? 'text-olive border-b-2 border-olive'
                    : 'text-stone hover:text-charcoal'
                }`}
              >
                {t === 'login' ? 'Sign In' : 'Create Account'}
              </button>
            ))}
          </div>

          {error && (
            <div className="mb-6 p-4 border border-red-200 bg-red-50 text-red-700 text-sm font-light">
              {error}
            </div>
          )}

          {tab === 'login' ? (
            <form onSubmit={handleLogin} className="space-y-5">
              <div>
                <label className="label-spaced text-stone block mb-1.5">Email</label>
                <input
                  type="email" required
                  value={loginData.email}
                  onChange={(e) => setLoginData({ ...loginData, email: e.target.value })}
                  className={inputClass} placeholder="you@example.com"
                />
              </div>
              <div>
                <label className="label-spaced text-stone block mb-1.5">Password</label>
                <input
                  type="password" required
                  value={loginData.password}
                  onChange={(e) => setLoginData({ ...loginData, password: e.target.value })}
                  className={inputClass} placeholder="••••••••"
                />
              </div>
              <button
                type="submit" disabled={isLoading}
                className="w-full bg-olive text-white py-3.5 text-sm font-bold hover:bg-olive-dark transition-colors disabled:opacity-60 mt-2"
              >
                {isLoading ? 'Signing in…' : 'Sign In'}
              </button>
              <p className="text-center text-sm text-stone font-light">
                No account?{' '}
                <button type="button" onClick={() => setTab('register')} className="text-olive font-medium hover:underline">
                  Create one
                </button>
              </p>
            </form>
          ) : (
            <form onSubmit={handleRegister} className="space-y-5">
              <div>
                <label className="label-spaced text-stone block mb-1.5">Full Name</label>
                <input
                  type="text" required
                  value={regData.name}
                  onChange={(e) => setRegData({ ...regData, name: e.target.value })}
                  className={inputClass} placeholder="Your name"
                />
              </div>
              <div>
                <label className="label-spaced text-stone block mb-1.5">Email</label>
                <input
                  type="email" required
                  value={regData.email}
                  onChange={(e) => setRegData({ ...regData, email: e.target.value })}
                  className={inputClass} placeholder="you@example.com"
                />
              </div>
              <div>
                <label className="label-spaced text-stone block mb-1.5">Phone</label>
                <input
                  type="tel"
                  value={regData.phone}
                  onChange={(e) => setRegData({ ...regData, phone: e.target.value })}
                  className={inputClass} placeholder="+91 XXXXX XXXXX"
                />
              </div>
              <div>
                <label className="label-spaced text-stone block mb-1.5">Password</label>
                <input
                  type="password" required minLength={8}
                  value={regData.password}
                  onChange={(e) => setRegData({ ...regData, password: e.target.value })}
                  className={inputClass} placeholder="Min. 8 characters"
                />
              </div>
              <button
                type="submit" disabled={isLoading}
                className="w-full bg-olive text-white py-3.5 text-sm font-bold hover:bg-olive-dark transition-colors disabled:opacity-60 mt-2"
              >
                {isLoading ? 'Creating account…' : 'Create Account'}
              </button>
              <p className="text-center text-sm text-stone font-light">
                Already have an account?{' '}
                <button type="button" onClick={() => setTab('login')} className="text-olive font-medium hover:underline">
                  Sign in
                </button>
              </p>
            </form>
          )}
        </div>
      </div>
    </div>
  );
}
