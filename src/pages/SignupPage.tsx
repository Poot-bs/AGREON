import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import { Mail, Lock, User, Building2, Leaf, ArrowRight, Tractor, Shield } from 'lucide-react';
import { useAuthStore } from '@/store/authStore';
import { Button } from '@/components/ui/Button';
import { Input } from '@/components/ui/Input';

export const SignupPage: React.FC = () => {
  const [step, setStep] = useState<1 | 2>(1);
  const [form, setForm] = useState({ name: '', email: '', password: '', role: '' as 'farmer' | 'admin' | '', farmName: '' });
  const { signup, isLoading } = useAuthStore();
  const navigate = useNavigate();

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (step === 1) { setStep(2); return; }
    const success = await signup({ ...form, role: form.role || 'farmer' });
    if (success) navigate('/');
  };

  return (
    <div className="min-h-screen flex bg-slate-50 dark:bg-slate-900 relative overflow-hidden">
      <div className="hidden lg:flex flex-1 flex-col justify-center items-center relative p-16 overflow-hidden bg-emerald-950">
        <div className="absolute inset-0 opacity-20 bg-[radial-gradient(ellipse_at_center,_var(--tw-gradient-stops))] from-emerald-500 via-emerald-900 to-transparent" />
        <div className="absolute inset-0 bg-[url('https://images.unsplash.com/photo-1625246333195-78d9c38ad449?auto=format&fit=crop&q=80')] bg-cover bg-center mix-blend-overlay opacity-30" />
        
        <div className="max-w-md relative z-10">
          <div className="w-16 h-16 rounded-2xl bg-gradient-to-br from-emerald-400 to-emerald-600 flex items-center justify-center mb-8 shadow-xl shadow-emerald-500/20 ring-1 ring-white/20">
            <Leaf className="text-white" size={32} />
          </div>
          <h1 className="text-5xl font-black font-display text-white mb-6 tracking-tight leading-tight">
            Join <span className="text-transparent bg-clip-text bg-gradient-to-r from-emerald-400 to-emerald-200">AGREON</span>
          </h1>
          <p className="text-lg text-emerald-100/80 leading-relaxed font-medium">
            Start monitoring your fields with AI-powered insights, smart irrigation, and real-time alerts.
          </p>
        </div>
      </div>

      <div className="flex-1 flex items-center justify-center p-6 md:p-10 z-10">
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          className="w-full max-w-[420px]"
        >
          <div className="bg-white/80 dark:bg-slate-900/80 backdrop-blur-2xl rounded-[2rem] p-8 md:p-10 shadow-2xl shadow-slate-200/50 dark:shadow-black/50 border border-slate-200/50 dark:border-slate-800/50 relative overflow-hidden">
            <div className="absolute top-0 inset-x-0 h-1 bg-gradient-to-r from-emerald-400 to-emerald-600" />
            
            <div className="lg:hidden flex items-center gap-3 mb-8 justify-center">
              <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-emerald-400 to-emerald-600 flex items-center justify-center shadow-lg shadow-emerald-500/20">
                <Leaf className="text-white" size={20} />
              </div>
              <h1 className="text-2xl font-black font-display text-slate-900 dark:text-white tracking-tight">AGREON</h1>
            </div>

            <div className="flex gap-2 mb-8">
              {[1, 2].map((s) => (
                <div
                  key={s}
                  className={`flex-1 h-1.5 rounded-full transition-all duration-500 ${s <= step ? 'bg-emerald-500' : 'bg-slate-200 dark:bg-slate-800'}`}
                />
              ))}
            </div>

            <h2 className="text-3xl font-black text-slate-900 dark:text-white font-display tracking-tight mb-2">
              {step === 1 ? 'Create Account' : 'Select Your Role'}
            </h2>
            <p className="text-sm font-medium text-slate-500 mb-8">
              {step === 1 ? 'Join the smart farming revolution' : 'Choose how you will use AGREON'}
            </p>

            <form onSubmit={handleSubmit} className="space-y-5">
              {step === 1 ? (
                <>
                  <Input label="Full Name" value={form.name} onChange={(e) => setForm({ ...form, name: e.target.value })} placeholder="Yassine El Amrani" icon={<User size={16} />} required />
                  <Input label="Email" type="email" value={form.email} onChange={(e) => setForm({ ...form, email: e.target.value })} placeholder="you@email.com" icon={<Mail size={16} />} required />
                  <Input label="Password" type="password" value={form.password} onChange={(e) => setForm({ ...form, password: e.target.value })} placeholder="••••••••" icon={<Lock size={16} />} required />
                  <Input label="Farm Name" value={form.farmName} onChange={(e) => setForm({ ...form, farmName: e.target.value })} placeholder="Green Valley Farm" icon={<Building2 size={16} />} />
                  <Button type="submit" variant="primary" className="w-full mt-4 !h-12 text-base" glow icon={<ArrowRight size={18} />}>Continue</Button>
                </>
              ) : (
                <>
                  <div className="grid grid-cols-2 gap-4">
                    {[
                      { role: 'farmer', icon: Tractor, title: 'Farmer', desc: 'Manage fields & crops' },
                      { role: 'admin', icon: Shield, title: 'Admin', desc: 'Full platform access' },
                    ].map((r) => (
                      <button
                        key={r.role}
                        type="button"
                        onClick={() => setForm({ ...form, role: r.role as 'farmer' | 'admin' })}
                        className={`p-5 rounded-2xl border-2 transition-all duration-300 text-left ${
                          form.role === r.role
                            ? 'border-emerald-500 bg-emerald-500/5 shadow-[0_8px_24px_rgba(16,185,129,0.15)] ring-1 ring-emerald-500/20 scale-[1.02]'
                            : 'border-slate-200 dark:border-slate-800 hover:border-emerald-500/30 hover:bg-slate-50 dark:hover:bg-slate-800/50'
                        }`}
                      >
                        <div className={`w-12 h-12 rounded-xl flex items-center justify-center mb-4 ${form.role === r.role ? 'bg-emerald-500 text-white shadow-md' : 'bg-slate-100 dark:bg-slate-800 text-slate-500'}`}>
                           <r.icon size={24} />
                        </div>
                        <div className={`text-base font-black font-display tracking-tight mb-1 ${form.role === r.role ? 'text-emerald-600 dark:text-emerald-400' : 'text-slate-900 dark:text-white'}`}>{r.title}</div>
                        <div className="text-[11px] font-bold text-slate-500 uppercase tracking-wider">{r.desc}</div>
                      </button>
                    ))}
                  </div>
                  <div className="flex gap-3 pt-4">
                    <Button type="button" variant="outline" onClick={() => setStep(1)} className="flex-1 !h-12">Back</Button>
                    <Button type="submit" variant="primary" isLoading={isLoading} className="flex-1 !h-12 text-base" glow icon={<ArrowRight size={18} />}>Create Account</Button>
                  </div>
                </>
              )}
            </form>

            <p className="text-center text-sm font-semibold text-slate-500 mt-8">
              Already have an account?{' '}
              <Link to="/login" className="text-emerald-600 dark:text-emerald-400 hover:text-emerald-700 dark:hover:text-emerald-300 font-bold transition-colors">Sign In</Link>
            </p>
          </div>
        </motion.div>
      </div>
    </div>
  );
};
