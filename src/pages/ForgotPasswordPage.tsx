import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { Mail, Leaf, ArrowLeft, CheckCircle } from 'lucide-react';
import { Button } from '@/components/ui/Button';
import { Input } from '@/components/ui/Input';

export const ForgotPasswordPage: React.FC = () => {
  const [email, setEmail] = useState('');
  const [sent, setSent] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    await new Promise((r) => setTimeout(r, 1000));
    setSent(true);
  };

  return (
    <div className="min-h-screen flex bg-slate-50 dark:bg-slate-900 relative overflow-hidden">
      <div className="hidden lg:flex flex-1 flex-col justify-center items-center relative p-16 overflow-hidden bg-emerald-950">
        <div className="absolute inset-0 opacity-20 bg-[radial-gradient(ellipse_at_center,_var(--tw-gradient-stops))] from-emerald-500 via-emerald-900 to-transparent" />
        <div className="absolute inset-0 bg-[url('https://images.unsplash.com/photo-1592982537447-7440770cbfc9?auto=format&fit=crop&q=80')] bg-cover bg-center mix-blend-overlay opacity-30" />
        
        <div className="max-w-sm relative z-10 text-center">
          <div className="w-16 h-16 rounded-2xl bg-gradient-to-br from-emerald-400 to-emerald-600 flex items-center justify-center mb-8 mx-auto shadow-xl shadow-emerald-500/20 ring-1 ring-white/20">
            <Leaf className="text-white" size={32} />
          </div>
          <h1 className="text-4xl font-black font-display text-white mb-4 tracking-tight">Account Recovery</h1>
          <p className="text-emerald-100/80 text-base font-medium">We'll send you a secure link to reset your password and regain access to your farm data.</p>
        </div>
      </div>

      <div className="flex-1 flex items-center justify-center p-6 md:p-10 z-10">
        <motion.div initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} className="w-full max-w-[420px]">
          <div className="bg-white/80 dark:bg-slate-900/80 backdrop-blur-2xl rounded-[2rem] p-8 md:p-10 shadow-2xl shadow-slate-200/50 dark:shadow-black/50 border border-slate-200/50 dark:border-slate-800/50 relative overflow-hidden">
            <div className="absolute top-0 inset-x-0 h-1 bg-gradient-to-r from-emerald-400 to-emerald-600" />
            
            <div className="lg:hidden flex items-center gap-3 mb-8 justify-center">
              <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-emerald-400 to-emerald-600 flex items-center justify-center shadow-lg shadow-emerald-500/20">
                <Leaf className="text-white" size={20} />
              </div>
              <h1 className="text-2xl font-black font-display text-slate-900 dark:text-white tracking-tight">AGREON</h1>
            </div>

            {sent ? (
              <motion.div initial={{ opacity: 0, scale: 0.96 }} animate={{ opacity: 1, scale: 1 }} className="text-center py-4">
                <div className="w-20 h-20 rounded-2xl bg-emerald-500/10 flex items-center justify-center mx-auto mb-6 border border-emerald-500/20 shadow-inner">
                  <CheckCircle className="text-emerald-500" size={40} />
                </div>
                <h2 className="text-3xl font-black text-slate-900 dark:text-white font-display tracking-tight mb-3">Check Your Email</h2>
                <p className="text-sm font-medium text-slate-500 mb-8 leading-relaxed">
                  We've sent a secure reset link to <br/><span className="text-emerald-600 dark:text-emerald-400 font-bold bg-emerald-500/10 px-2 py-0.5 rounded-md mt-1 inline-block">{email}</span>
                </p>
                <Link to="/login">
                  <Button variant="outline" className="w-full !h-12" icon={<ArrowLeft size={16} />}>Back to Sign In</Button>
                </Link>
              </motion.div>
            ) : (
              <>
                <h2 className="text-3xl font-black text-slate-900 dark:text-white font-display tracking-tight mb-2">Reset Password</h2>
                <p className="text-sm font-medium text-slate-500 mb-8">Enter your email to receive a secure reset link</p>
                <form onSubmit={handleSubmit} className="space-y-5">
                  <Input label="Email Address" type="email" value={email} onChange={(e) => setEmail(e.target.value)} placeholder="your@email.com" icon={<Mail size={16} />} required />
                  <Button type="submit" variant="primary" className="w-full mt-2 !h-12 text-base" glow>Send Reset Link</Button>
                </form>
                <p className="text-center text-sm font-semibold text-slate-500 mt-8">
                  <Link to="/login" className="text-emerald-600 dark:text-emerald-400 hover:text-emerald-700 dark:hover:text-emerald-300 inline-flex items-center gap-1.5 font-bold transition-colors">
                    <ArrowLeft size={16} /> Back to Sign In
                  </Link>
                </p>
              </>
            )}
          </div>
        </motion.div>
      </div>
    </div>
  );
};
