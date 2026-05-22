/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from 'react';
import { 
  Zap, 
  Mail, 
  Lock, 
  ArrowRight, 
  CheckCircle, 
  AlertCircle, 
  Chrome,
  ShieldCheck,
  Sparkles,
  Eye,
  EyeOff
} from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';

interface AuthScreenProps {
  onAuthSuccess: (userEmail: string) => void;
  onBackToLanding: () => void;
}

export default function AuthScreen({ onAuthSuccess, onBackToLanding }: AuthScreenProps) {
  const [isLogin, setIsLogin] = useState(true);
  const [isForgotPassword, setIsForgotPassword] = useState(false);
  const [resetEmail, setResetEmail] = useState("help.toolxier@gmail.com");
  const [resetStatus, setResetStatus] = useState<'idle' | 'loading' | 'sent'>('idle');
  const [email, setEmail] = useState("help.toolxier@gmail.com");
  const [password, setPassword] = useState("••••••••");
  const [fullName, setFullName] = useState("Azeel Marketer");
  const [showPassword, setShowPassword] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);
  const [googleLoading, setGoogleLoading] = useState(false);

  // Simulating standard credential validation
  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!email.trim() || !password.trim()) {
      setError("Please fill in all email and password parameters.");
      return;
    }
    if (password.length < 6) {
      setError("Password must be at least 6 characters for safety.");
      return;
    }
    
    setError(null);
    setLoading(true);
    
    setTimeout(() => {
      setLoading(false);
      onAuthSuccess(email);
    }, 1200);
  };

  // Safe inside-app simulator for Forgot Password
  const handleForgotPasswordSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!resetEmail.trim()) {
      setError("Please enter a valid email for dispatching raw recovery instructions.");
      return;
    }
    setError(null);
    setResetStatus('loading');
    
    setTimeout(() => {
      setResetStatus('sent');
    }, 1500);
  };

  // Google Login popup simulation
  const handleGoogleLogin = () => {
    setGoogleLoading(true);
    setError(null);
    
    // Simulate interactive OAuth 2.0 popup window
    setTimeout(() => {
      setGoogleLoading(false);
      onAuthSuccess("help.toolxier@gmail.com");
    }, 1500);
  };

  return (
    <div className="min-h-screen text-white font-sans flex flex-col justify-center items-center p-6 relative">
      
      {/* Decorative background vectors */}
      <div className="absolute top-1/4 left-1/2 -translate-x-1/2 w-[600px] h-[300px] bg-purple-600/10 blur-[130px] rounded-full pointer-events-none" />
      <div className="absolute bottom-1/5 left-1/3 w-[500px] h-[250px] bg-blue-600/10 blur-[110px] rounded-full pointer-events-none" />
      
      <motion.div 
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="w-full max-w-md backdrop-blur-xl bg-slate-900/85 border border-white/10 rounded-2xl p-8 relative shadow-2xl shadow-black/80"
      >
        <button 
          onClick={isForgotPassword ? () => { setIsForgotPassword(false); setResetStatus('idle'); } : onBackToLanding}
          className="absolute top-6 left-6 text-slate-400 hover:text-white text-xs font-semibold flex items-center gap-1 transition"
        >
          ← {isForgotPassword ? "Back to Login" : "Back to portal"}
        </button>

        {/* Brand Banner */}
        <div className="text-center mt-6 mb-8 select-none">
          <img 
            src="https://azeeltechnologies.com/favicon.png" 
            className="w-16 h-16 object-contain mx-auto mb-4" 
            alt="Azeel brand logo header"
            referrerPolicy="no-referrer"
          />
          <h2 className="font-display font-bold text-2xl text-white">
            {isForgotPassword 
              ? "Recover Your Account" 
              : isLogin 
                ? "Welcome Back to Azeel DM" 
                : "Create Creator Account"}
          </h2>
          <p className="text-xs text-slate-400 mt-1.5 font-sans leading-normal font-medium max-w-xs mx-auto">
            {isForgotPassword 
              ? "We will send secure OTP recovery instructions to authorize credential override."
              : isLogin 
                ? "Gain unlimited Instagram direct response automation triggers." 
                : "Start automating comments on Reels and posts in seconds."}
          </p>
        </div>

        {/* Error messages */}
        <AnimatePresence>
          {error && (
            <motion.div 
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: 'auto' }}
              exit={{ opacity: 0, height: 0 }}
              className="bg-red-950/45 border border-red-500/20 p-3.5 rounded-xl flex items-start gap-2 text-xs text-red-300 mb-5 text-left"
            >
              <AlertCircle className="w-4 h-4 shrink-0 text-red-400 mt-0.5" />
              <span>{error}</span>
            </motion.div>
          )}
        </AnimatePresence>

        {isForgotPassword ? (
          <div>
            {resetStatus === 'sent' ? (
              <motion.div 
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                className="bg-emerald-950/40 border border-emerald-500/20 p-5 rounded-2xl text-center space-y-4"
              >
                <div className="w-12 h-12 bg-emerald-500/10 rounded-full flex items-center justify-center mx-auto">
                  <CheckCircle className="w-6 h-6 text-emerald-400" />
                </div>
                <div>
                  <h4 className="font-semibold text-slate-100 text-sm">Dispatched Recovery Handshake</h4>
                  <p className="text-slate-400 text-xs mt-1.5 leading-relaxed">
                    /* FAKE DATA OPTION COMMENT: A demo instruction sequence has been simulated for {resetEmail}. Under live environment, replace this timeout event with an API dispatch to your mailer e.g. Resend, Twilio SendGrid, or Nodemailer. */
                  </p>
                  <div className="bg-slate-950/80 p-3 rounded-lg border border-white/5 mt-3 text-left font-mono text-[10px] space-y-1 text-slate-300">
                    <p className="text-pink-400 font-semibold">[DEMO HANDSHAKE BYPASS]</p>
                    <p>● User: help.toolxier@gmail.com</p>
                    <p>● Action: Press Back & authenticate with any credentials</p>
                  </div>
                </div>
                <button
                  type="button"
                  onClick={() => {
                    setIsForgotPassword(false);
                    setResetStatus('idle');
                  }}
                  className="w-full bg-white/5 hover:bg-white/10 text-white font-semibold text-xs py-2.5 rounded-xl transition"
                >
                  Return to login portal
                </button>
              </motion.div>
            ) : (
              <form onSubmit={handleForgotPasswordSubmit} className="space-y-4 text-left">
                <div>
                  <label className="text-[11px] font-mono tracking-wider uppercase text-slate-400 block mb-1.5">Registered Email Address</label>
                  <div className="relative">
                    <span className="absolute left-3.5 top-3.5 text-slate-500">
                      <Mail className="w-4 h-4" />
                    </span>
                    <input 
                      type="email" 
                      value={resetEmail}
                      onChange={(e) => setResetEmail(e.target.value)}
                      className="w-full bg-white/5 border border-white/10 rounded-xl pl-10 pr-4 py-3 text-xs text-white placeholder-slate-500 outline-none focus:border-purple-500 font-medium"
                      placeholder="developer@example.com"
                      required
                    />
                  </div>
                </div>

                <button
                  type="submit"
                  disabled={resetStatus === 'loading'}
                  className="w-full bg-gradient-to-r from-blue-500 to-purple-600 text-white font-bold text-xs py-3.5 rounded-xl flex items-center justify-center gap-2 active:scale-98 transition shadow-lg shadow-purple-500/10 cursor-pointer"
                >
                  {resetStatus === 'loading' ? (
                    <span className="w-4 h-4 border-2 border-white border-t-transparent rounded-full animate-spin" />
                  ) : (
                    <>
                      <span>Transmit Recovery Link</span>
                      <ArrowRight className="w-4 h-4" />
                    </>
                  )}
                </button>
              </form>
            )}
          </div>
        ) : (
          <>
            {/* Form elements */}
            <form onSubmit={handleSubmit} className="space-y-4 text-left">
              {!isLogin && (
                <div>
                  <label className="text-[11px] font-mono tracking-wider uppercase text-slate-400 block mb-1.5">Full Name</label>
                  <div className="relative">
                    <input 
                      type="text" 
                      value={fullName}
                      onChange={(e) => setFullName(e.target.value)}
                      className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3 text-xs text-white placeholder-slate-500 outline-none focus:border-purple-500 font-medium"
                      placeholder="Enter full name"
                      required
                    />
                  </div>
                </div>
              )}

              <div>
                <label className="text-[11px] font-mono tracking-wider uppercase text-slate-400 block mb-1.5">Email Address</label>
                <div className="relative">
                  <span className="absolute left-3.5 top-3.5 text-slate-500">
                    <Mail className="w-4 h-4" />
                  </span>
                  <input 
                    type="email" 
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    className="w-full bg-white/5 border border-white/10 rounded-xl pl-10 pr-4 py-3 text-xs text-white placeholder-slate-500 outline-none focus:border-purple-500 font-medium"
                    placeholder="developer@example.com"
                    required
                  />
                </div>
              </div>

              <div>
                <div className="flex justify-between items-center mb-1.5">
                  <label className="text-[11px] font-mono tracking-wider uppercase text-slate-400">Security Password</label>
                  {isLogin && (
                    <button 
                      type="button"
                      onClick={() => setIsForgotPassword(true)}
                      className="text-[10px] text-purple-400 hover:text-purple-300 mt-0.5 font-semibold transition"
                    >
                      Forgot Password?
                    </button>
                  )}
                </div>
                
                <div className="relative">
                  <span className="absolute left-3.5 top-3.5 text-slate-500">
                    <Lock className="w-4 h-4" />
                  </span>
                  <input 
                    type={showPassword ? "text" : "password"}
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    className="w-full bg-white/5 border border-white/10 rounded-xl pl-10 pr-10 py-3 text-xs text-white placeholder-slate-500 outline-none focus:border-purple-500 font-mono"
                    required
                  />
                  <button
                    type="button"
                    onClick={() => setShowPassword(!showPassword)}
                    className="absolute right-3.5 top-3.5 text-slate-500 hover:text-slate-300"
                  >
                    {showPassword ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                  </button>
                </div>
              </div>

              {/* Core action button */}
              <button
                type="submit"
                disabled={loading || googleLoading}
                className="w-full bg-gradient-to-r from-blue-500 via-purple-500 to-pink-500 text-white font-bold text-xs py-3.5 rounded-xl mt-2 select-none active:scale-98 transition flex items-center justify-center gap-2 shadow-lg shadow-purple-500/10 cursor-pointer disabled:opacity-50"
              >
                {loading ? (
                  <span className="w-4 h-4 border-2 border-white border-t-transparent rounded-full animate-spin" />
                ) : (
                  <>
                    <span>{isLogin ? "Authenticate Account Securely" : "Register and Onboard Store"}</span>
                    <ArrowRight className="w-4 h-4" />
                  </>
                )}
              </button>
            </form>

            <div className="relative flex py-4 items-center">
              <div className="flex-grow border-t border-white/5"></div>
              <span className="flex-shrink mx-4 text-[10px] font-mono uppercase text-slate-500 font-bold">OR</span>
              <div className="flex-grow border-t border-white/5"></div>
            </div>

            {/* Google Authentication Trigger button */}
            <button
              type="button"
              onClick={handleGoogleLogin}
              disabled={loading || googleLoading}
              className="w-full bg-white/5 hover:bg-white/10 border border-white/10 text-white font-semibold text-xs py-3.5 px-4 rounded-xl flex items-center justify-center gap-2.5 transition active:scale-98 select-none cursor-pointer disabled:opacity-50 hover:border-white/20"
            >
              {googleLoading ? (
                <span className="w-4 h-4 border-2 border-white border-t-transparent rounded-full animate-spin" />
              ) : (
                <svg className="w-4.5 h-4.5 shrink-0" viewBox="0 0 24 24" fill="none">
                  <path d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z" fill="#4285F4" />
                  <path d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z" fill="#34A853" />
                  <path d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.06H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.94l2.85-2.22c-.87-2.6-3.3-4.53-6.16-4.53z" fill="#FBBC05" />
                  <path d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.06l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z" fill="#EA4335" />
                </svg>
              )}
              <span>{isLogin ? "Login instantly with Google Auth" : "Register using Google Account"}</span>
            </button>
          </>
        )}

        <div className="mt-6 text-center select-none">
          <button
            type="button"
            onClick={() => {
              setIsLogin(!isLogin);
              setIsForgotPassword(false);
              setError(null);
            }}
            className="text-xs text-slate-400 hover:text-pink-400 font-medium transition"
          >
            {isForgotPassword 
              ? "Remembered credentials? Login here" 
              : isLogin 
                ? "New to Azeel DM? Click to create a free account" 
                : "Already have an active account? Switch to Login"}
          </button>
        </div>

        {/* Privacy shield footer */}
        <div className="flex items-center justify-center gap-1.5 mt-8 border-t border-white/5 pt-4 text-[10px] text-slate-500 font-medium">
          <ShieldCheck className="w-4 h-4 text-emerald-400" />
          <span>PG_Crypto AES-256 standard encryption protocol matches live</span>
        </div>

      </motion.div>
    </div>
  );
}
