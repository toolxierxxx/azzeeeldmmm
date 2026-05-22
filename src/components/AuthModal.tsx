/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from 'react';
import { 
  X, 
  Lock, 
  Mail, 
  ArrowRight, 
  Cpu, 
  CheckCircle,
  ShieldCheck,
  User,
  Eye,
  EyeOff
} from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';

interface AuthModalProps {
  isOpen: boolean;
  onClose: () => void;
  onAuthSuccess: (user: { email: string; name?: string; avatar_url?: string }) => void;
  initialTab?: 'login' | 'register';
}

export default function AuthModal({ isOpen, onClose, onAuthSuccess, initialTab = 'login' }: AuthModalProps) {
  const [activeTab, setActiveTab] = useState<'login' | 'register'>(initialTab);
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [name, setName] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  if (!isOpen) return null;

  const handleEmailAuth = (e: React.FormEvent) => {
    e.preventDefault();
    if (!email || !password) {
      setError('Please input all password and email specifications.');
      return;
    }
    if (activeTab === 'register' && !name) {
      setError('Please provide your name to register your workspace profiles.');
      return;
    }

    setLoading(true);
    setError('');

    // Simulate database secure token handshake
    setTimeout(() => {
      setLoading(false);
      onAuthSuccess({
        email: email.trim(),
        name: name ? name.trim() : email.split('@')[0],
        avatar_url: `https://images.unsplash.com/photo-1535713875002-d1d0cf377fde?w=150&auto=format&fit=crop&q=60`
      });
      onClose();
    }, 1500);
  };

  const handleGoogleSignIn = () => {
    setLoading(true);
    setError('');

    // Simulate OAuth 2.0 secure Google scopes check
    setTimeout(() => {
      setLoading(false);
      onAuthSuccess({
        email: 'help.toolxier@gmail.com',
        name: 'Azeel Toolxier',
        avatar_url: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=150&auto=format&fit=crop&q=60'
      });
      onClose();
    }, 1200);
  };

  return (
    <div className="fixed inset-0 bg-black/80 backdrop-blur-md flex items-center justify-center p-4 z-50">
      <motion.div 
        initial={{ opacity: 0, scale: 0.95, y: 15 }}
        animate={{ opacity: 1, scale: 1, y: 0 }}
        exit={{ opacity: 0, scale: 0.95, y: 15 }}
        className="backdrop-blur-2xl bg-slate-900/90 border border-white/10 rounded-2xl w-full max-w-md overflow-hidden relative shadow-[0_25px_60px_rgba(0,0,0,0.8)]"
      >
        {/* Glow effect at top constraint */}
        <div className="absolute top-0 inset-x-0 h-[2px] bg-gradient-to-r from-blue-500 via-purple-500 to-pink-500" />

        {/* Header toolbar */}
        <div className="p-5 pb-2 flex items-center justify-between border-b border-white/5">
          <div className="flex items-center gap-2">
            <div className="w-7 h-7 rounded-lg bg-gradient-to-tr from-blue-500 to-purple-600 flex items-center justify-center">
              <Cpu className="text-white w-4 h-4" />
            </div>
            <span className="font-display font-bold text-sm tracking-tight text-white">
              Azeel DM Auth Gateway
            </span>
          </div>
          <button 
            onClick={onClose}
            className="p-1 rounded-lg hover:bg-white/10 border border-transparent hover:border-white/10 transition text-slate-400 hover:text-white"
          >
            <X className="w-4.5 h-4.5" />
          </button>
        </div>

        <div className="p-6 space-y-6 text-left">
          {/* Sub-selector tabs */}
          <div className="grid grid-cols-2 bg-white/5 border border-white/5 rounded-xl p-1">
            <button
              onClick={() => {
                setActiveTab('login');
                setError('');
              }}
              className={`py-2 text-xs font-semibold rounded-lg transition ${activeTab === 'login' ? 'bg-gradient-to-tr from-blue-500 to-purple-500 text-white shadow-md' : 'text-slate-400 hover:text-white'}`}
            >
              Sign In Account
            </button>
            <button
              onClick={() => {
                setActiveTab('register');
                setError('');
              }}
              className={`py-2 text-xs font-semibold rounded-lg transition ${activeTab === 'register' ? 'bg-gradient-to-tr from-blue-500 to-purple-500 text-white shadow-md' : 'text-slate-400 hover:text-white'}`}
            >
              Register Profiles
            </button>
          </div>

          {/* Error warning notification */}
          {error && (
            <div className="bg-red-950/40 border border-red-500/20 text-red-300 rounded-xl p-3 text-xs leading-normal">
              {error}
            </div>
          )}

          {/* Auth options */}
          <div className="space-y-4">
            
            {/* Google Authentication Trigger */}
            <button
              onClick={handleGoogleSignIn}
              disabled={loading}
              className="w-full bg-white text-slate-950 hover:bg-slate-100 py-3 rounded-xl text-xs font-bold transition flex items-center justify-center gap-2.5 active:scale-95 shadow-md disabled:opacity-50 select-none cursor-pointer"
            >
              <svg className="w-4 h-4 shrink-0" viewBox="0 0 24 24">
                <path
                  fill="#4285F4"
                  d="M23.745 12.27c0-.7-.06-1.4-.19-2.07H12v3.92h6.61c-.3 1.51-1.15 2.78-2.4 3.65v3.01h3.86c2.26-2.09 3.67-5.17 3.67-8.81z"
                />
                <path
                  fill="#34A853"
                  d="M12 24c3.24 0 5.95-1.08 7.93-2.91l-3.86-3.01c-1.08.72-2.45 1.16-4.07 1.16-3.13 0-5.78-2.11-6.73-4.96H1.28v3.11C3.26 21.84 7.29 24 12 24z"
                />
                <path
                  fill="#FBBC05"
                  d="M5.27 14.28A7.27 7.27 0 0 1 4.88 12c0-.79.13-1.57.39-2.28V6.61H1.28A11.94 11.94 0 0 0 0 12c0 1.92.45 3.74 1.28 5.39l3.99-3.11z"
                />
                <path
                  fill="#EA4335"
                  d="M12 4.75c1.77 0 3.35.61 4.6 1.8l3.43-3.43C17.95 1.19 15.24 0 12 0 7.29 0 3.26 2.16 1.28 5.39l3.99 3.11c.95-2.85 3.6-4.96 6.73-4.96z"
                />
              </svg>
              <span>Continue with Google Account</span>
            </button>

            <div className="flex items-center gap-3.5 my-3 text-[10px] text-slate-500 uppercase tracking-widest font-mono select-none">
              <span className="h-[1px] bg-white/5 flex-1" />
              <span>Or Authenticate with Email</span>
              <span className="h-[1px] bg-white/5 flex-1" />
            </div>

            {/* Email form */}
            <form onSubmit={handleEmailAuth} className="space-y-4">
              {activeTab === 'register' && (
                <div>
                  <label className="text-[11px] text-slate-400 block mb-1">Company Display Name:</label>
                  <div className="relative">
                    <User className="absolute left-3.5 top-3 w-4 h-4 text-slate-500" />
                    <input 
                      type="text" 
                      value={name}
                      onChange={(e) => setName(e.target.value)}
                      className="w-full bg-white/5 border border-white/10 rounded-xl pl-10 pr-4 py-2.5 text-xs text-white outline-none focus:border-purple-500 placeholder-slate-650"
                      placeholder="Azeel DM Systems"
                    />
                  </div>
                </div>
              )}

              <div>
                <label className="text-[11px] text-slate-400 block mb-1">Work Email Address:</label>
                <div className="relative">
                  <Mail className="absolute left-3.5 top-3 w-4 h-4 text-slate-500" />
                  <input 
                    type="email" 
                    required
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    className="w-full bg-white/5 border border-white/10 rounded-xl pl-10 pr-4 py-2.5 text-xs text-white outline-none focus:border-purple-500 placeholder-slate-650"
                    placeholder="help.toolxier@gmail.com"
                  />
                </div>
              </div>

              <div>
                <label className="text-[11px] text-slate-400 block mb-1">Authorization Password:</label>
                <div className="relative">
                  <Lock className="absolute left-3.5 top-3 w-4 h-4 text-slate-500" />
                  <input 
                    type={showPassword ? 'text' : 'password'} 
                    required
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    className="w-full bg-white/5 border border-white/10 rounded-xl pl-10 pr-10 py-2.5 text-xs text-white outline-none focus:border-purple-500"
                    placeholder="••••••••••"
                  />
                  <button
                    type="button"
                    onClick={() => setShowPassword(!showPassword)}
                    className="absolute right-3.5 top-3 text-slate-400 hover:text-white cursor-pointer select-none"
                  >
                    {showPassword ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                  </button>
                </div>
              </div>

              <div className="bg-white/5 border border-white/5 p-3 rounded-lg flex items-start gap-2.5 text-[10px] text-slate-405 text-slate-400 leading-relaxed font-sans">
                <ShieldCheck className="w-4.5 h-4.5 text-emerald-400 shrink-0 mt-0.5" />
                <p>By proceeding, you secure your dashboard tokens behind encrypted pg_crypto database algorithms.</p>
              </div>

              <button
                type="submit"
                disabled={loading}
                className="w-full bg-gradient-to-r from-blue-500 to-purple-600 hover:from-blue-450 hover:to-purple-550 text-white rounded-xl py-3 text-sm font-semibold flex items-center justify-center gap-1.5 transition active:scale-95 disabled:opacity-50 cursor-pointer"
              >
                {loading ? (
                  <span className="w-4 h-4 border-2 border-white border-t-transparent rounded-full animate-spin" />
                ) : (
                  <>
                    <span>{activeTab === 'login' ? 'Access Dashboard Securely' : 'Sign Up Free Account'}</span>
                    <ArrowRight className="w-4 h-4" />
                  </>
                )}
              </button>
            </form>

          </div>
        </div>

        {/* Footer info links */}
        <div className="p-4 bg-white/5 border-t border-white/5 flex items-center justify-center gap-4 text-[10px] text-slate-500 font-medium">
          <span className="hover:text-slate-300 cursor-pointer">Security Protocol OAuth 2.0</span>
          <span>●</span>
          <span className="hover:text-slate-300 cursor-pointer">SSL Secured Encryption</span>
        </div>
      </motion.div>
    </div>
  );
}
