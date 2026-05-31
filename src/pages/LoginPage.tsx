import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import { Mail, Lock, Leaf, ArrowRight, Sparkles, Eye, EyeOff, ShieldCheck, Cpu, LineChart } from 'lucide-react';
import { useAuthStore } from '@/store/authStore';
import { Button } from '@/components/ui/Button';
import { Input } from '@/components/ui/Input';

export const LoginPage: React.FC = () => {
  const [email, setEmail] = useState('yassine@agreon.ai');
  const [password, setPassword] = useState('demo123');
  const [error, setError] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const { login, isLoading } = useAuthStore();
  const navigate = useNavigate();

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError('');
    const success = await login(email, password);
    if (success) {
      navigate('/');
    } else {
      setError('Invalid credentials. Try yassine@agreon.ai');
    }
  };

  return (
    <div className="min-h-screen flex bg-slate-50 dark:bg-slate-900 relative overflow-hidden">
      <div className="hidden lg:flex flex-1 flex-col justify-center items-center relative p-16 overflow-hidden bg-emerald-950">
        <div className="absolute inset-0 opacity-20 bg-[radial-gradient(ellipse_at_center,_var(--tw-gradient-stops))] from-emerald-500 via-emerald-900 to-transparent" />
        <div className="absolute inset-0 bg-[url('https://images.unsplash.com/photo-1586771107445-d3ca888129ff?auto=format&fit=crop&q=80')] bg-cover bg-center mix-blend-overlay opacity-30" />
        
        <div className="max-w-md relative z-10">
          <div className="w-16 h-16 rounded-2xl bg-gradient-to-br from-emerald-400 to-emerald-600 flex items-center justify-center mb-8 shadow-xl shadow-emerald-500/20 ring-1 ring-white/20">
            <Leaf className="text-white" size={32} />
          </div>
          <h1 className="text-5xl font-black font-display text-white mb-6 tracking-tight leading-tight">
            Welcome to <span className="text-transparent bg-clip-text bg-gradient-to-r from-emerald-400 to-emerald-200">AGREON</span>
          </h1>
          <p className="text-lg text-emerald-100/80 leading-relaxed font-medium">
            The AI-powered agricultural intelligence platform. Monitor crops, detect diseases, and optimize every harvest.
          </p>
          <div className="mt-12 grid grid-cols-3 gap-6">
            {[
              { value: '10K+', label: 'Fields Monitored' },
              { value: '99.2%', label: 'AI Accuracy' },
              { value: '40%', label: 'Water Saved' },
            ].map((stat) => (
              <div key={stat.label} className="flex flex-col gap-1">
                <div className="text-3xl font-black text-white font-display tracking-tight">{stat.value}</div>
                <div className="text-xs font-bold text-emerald-300/60 uppercase tracking-widest">{stat.label}</div>
              </div>
            ))}
          </div>
        </div>
      </div>

      <div className="flex-1 flex items-center justify-center p-6 md:p-10 z-10">
        <motion.div
          initial={{ opacity: 0, y: 22, rotateX: 6, transformPerspective: 1200 }}
          animate={{ opacity: 1, y: 0, rotateX: 0, transformPerspective: 1200 }}
          transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
          whileHover={{ y: -2 }}
          className="w-full max-w-[560px] xl:max-w-[640px]"
        >
          <div className="auth-card">
            <div className="auth-card__body">
              <div className="auth-card__pattern" aria-hidden="true" />
              <div className="auth-card__particles" aria-hidden="true" />

              <header className="auth-card__header">
                <div className="auth-brand-row">
                  <motion.div
                    className="auth-logo"
                    animate={{ y: [0, -4, 0], rotate: [0, 2, 0] }}
                    transition={{ duration: 6, repeat: Infinity, ease: 'easeInOut' }}
                  >
                    <div className="auth-logo__ring" />
                    <Leaf className="text-white" size={22} />
                  </motion.div>
                  <div className="auth-brand">
                    <span className="auth-brand__name">AGREON</span>
                    <span className="auth-brand__meta">AI Smart Agriculture OS</span>
                  </div>
                  <div className="auth-badge">
                    <Sparkles size={14} />
                    AI Agriculture
                  </div>
                </div>

                <div className="auth-hero">
                  <p className="auth-eyebrow">Welcome back</p>
                  <h2>Welcome Back to the Future of Agriculture</h2>
                  <p>Monitor crops, automate irrigation, and leverage AI-powered insights from one intelligent platform.</p>
                </div>
              </header>

              <div className="auth-divider" />

              <form onSubmit={handleSubmit} className="auth-form">
                <Input
                  variant="auth"
                  label="Email"
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="you@example.com"
                  icon={<Mail size={18} strokeWidth={2} />}
                  autoComplete="email"
                  required
                />
                <Input
                  variant="auth"
                  label="Password"
                  type={showPassword ? 'text' : 'password'}
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  placeholder="Enter your password"
                  icon={<Lock size={18} strokeWidth={2} />}
                  autoComplete="current-password"
                  rightElement={
                    <button
                      type="button"
                      className="auth-field__toggle"
                      onClick={() => setShowPassword((prev) => !prev)}
                      aria-label={showPassword ? 'Hide password' : 'Show password'}
                    >
                      {showPassword ? <EyeOff size={18} /> : <Eye size={18} />}
                    </button>
                  }
                  required
                />

                {error && (
                  <p className="auth-error">
                    {error}
                  </p>
                )}

                <div className="auth-meta">
                  <label className="auth-meta__remember">
                    <input type="checkbox" defaultChecked />
                    <span>Remember me</span>
                  </label>
                  <Link to="/forgot-password" className="auth-meta__link">
                    Forgot password?
                  </Link>
                </div>

                <Button type="submit" variant="primary" isLoading={isLoading} className="auth-cta" glow icon={<ArrowRight size={18} />}>
                  Sign in
                </Button>
              </form>

              <div className="auth-trust">
                <div className="auth-trust__item">
                  <ShieldCheck size={14} />
                  Secure Authentication
                </div>
                <div className="auth-trust__item">
                  <Cpu size={14} />
                  AI Powered Insights
                </div>
                <div className="auth-trust__item">
                  <LineChart size={14} />
                  Real-Time Monitoring
                </div>
              </div>

              <div className="auth-footer">
                <p>
                  Don&apos;t have an account?{' '}
                  <Link to="/signup">Create account</Link>
                </p>
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </div>
  );
};
