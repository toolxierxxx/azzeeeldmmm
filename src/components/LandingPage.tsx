/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from 'react';
import { 
  Zap, 
  CheckCircle, 
  ArrowRight, 
  MessageSquare, 
  Instagram, 
  Sparkles, 
  Users, 
  BarChart3, 
  Lock, 
  HelpCircle, 
  ChevronDown, 
  ChevronUp, 
  Award,
  DollarSign,
  ShieldCheck
} from 'lucide-react';
import { motion } from 'motion/react';

interface LandingPageProps {
  onGetStarted: () => void;
  onNavigateToPricing?: () => void;
  isLoggedIn?: boolean;
  onOpenAuth?: (tab: 'login' | 'register') => void;
  onLogout?: () => void;
  userProfile?: any;
}

export default function LandingPage({ 
  onGetStarted, 
  isLoggedIn = false, 
  onOpenAuth, 
  onLogout, 
  userProfile 
}: LandingPageProps) {
  const [isYearly, setIsYearly] = useState(false);
  const [currency, setCurrency] = useState<'INR' | 'USD'>('INR');
  const [openFaq, setOpenFaq] = useState<number | null>(null);

  // --- INTERACTIVE DM SIMULATION LAB STATES ---
  // /* FAKE DATA OPTION COMMENT: These variables simulate real-time client interaction for demo sandboxing. To point this to a live endpoint:
  //    1. Set keyword to user campaigns retrieved from `GET /api/campaigns`.
  //    2. Fire real webhook payloads to `/api/instagram/webhook` mimicking standard Meta Graph triggers. */
  const [keyword, setKeyword] = useState("RECIPE");
  const [commentText, setCommentText] = useState("This looks gourmet! Please send the RECIPE! 🍕");
  const [isSimulating, setIsSimulating] = useState(false);
  const [simStep, setSimStep] = useState<'idle' | 'detecting' | 'delivering' | 'done'>('idle');
  const [simToast, setSimToast] = useState<string | null>(null);
  const [simTotalTriggers, setSimTotalTriggers] = useState(4892);

  // Quick preset triggers to make the app incredibly engaging
  const presets = [
    { key: "RECIPE", text: "Send me the RECIPE now! 🍲", response: "Here is your gourmet recipe handbook! 📖 Inside you'll find ingredients, measurements, and a 15-minute quick-prep dashboard." },
    { key: "DISCOUNT", text: "I want the DISCOUNT coupon code 🎟️", response: "Here is your 25% OFF discount voucher! Use code AZEEL25 at checkout to claim your first-order price reduction." },
    { key: "GUIDE", text: "Give me the free automation GUIDE 🚀", response: "Sent! 📥 Here is the ultimate 2026 Azeel DM PDF. Master comment-to-DM hooks to convert 10x more followers on Reels." }
  ];

  const handleApplyPreset = (key: string, text: string) => {
    if (isSimulating) return;
    setKeyword(key);
    setCommentText(text);
    setSimStep('idle');
  };

  const startSimulation = () => {
    if (isSimulating) return;
    
    // Check if the comment actually contains the trigger keyword (case-insensitive)
    const containsKeyword = commentText.toLowerCase().includes(keyword.toLowerCase());
    
    setIsSimulating(true);
    setSimStep('detecting');
    
    setTimeout(() => {
      if (!containsKeyword) {
        setSimStep('idle');
        setIsSimulating(false);
        setSimToast(`⚠️ Simulation Warning: The comment text does not contain your keyword "${keyword}". Try adding "${keyword}" so that the automated filter matches!`);
        setTimeout(() => setSimToast(null), 6000);
        return;
      }
      
      setSimStep('delivering');
      
      setTimeout(() => {
        setSimStep('done');
        setSimTotalTriggers(prev => prev + 1);
        setIsSimulating(false);
      }, 1400);
    }, 1200);
  };

  const getActiveResponse = () => {
    const matchedPreset = presets.find(p => p.key.toUpperCase() === keyword.toUpperCase());
    if (matchedPreset) {
      return matchedPreset.response;
    }
    return `Hey there! Thanks for your comment! 🚀 Here is your exclusive download link for "${keyword}". Enjoy your premium materials! 📥`;
  };

  const getActiveDownloadLabel = () => {
    if (keyword.toUpperCase() === "RECIPE") return "Download Gourmet Handbook.pdf (4.8 MB) 🍳";
    if (keyword.toUpperCase() === "DISCOUNT") return "Claim 25% Off Store Voucher.html (1.2 MB) 🎟️";
    if (keyword.toUpperCase() === "GUIDE") return "Download 2026 Growth Checklist.pdf (3.5 MB) 📊";
    return `Download ${keyword} Content Portal (2.4 MB) 📥`;
  };

  // Pricing values
  const getProPrice = () => {
    if (currency === 'INR') {
      return isYearly ? '200' : '250'; // 20% off
    } else {
      return isYearly ? '2.40' : '3';
    }
  };

  const getEnterprisePrice = () => {
    if (currency === 'INR') {
      return isYearly ? '800' : '999';
    } else {
      return isYearly ? '9.60' : '12';
    }
  };

  const getPriceSuffix = () => {
    return isYearly ? '/mo (billed yearly)' : '/month';
  };

  const faqs = [
    {
      q: "Does Azeel DM require Meta API approval?",
      a: "No extra configuration is needed for testing! For production, our system connects via standard Meta Developer App login which instantly grants permissions to your approved Instagram Business or Creator account."
    },
    {
      q: "What accounts are compatible with DM automations?",
      a: "Instagram requires either an Instagram Business or an Instagram Creator account linked to a Facebook Page. Standard personal accounts do not support API-based automation."
    },
    {
      q: "Can I check if a user is a follower before sending the DM?",
      a: "Yes! This is our flagship feature. You can require a user to follow you and set specific alternative messages (follow-gates) if they try to trigger comments without following first."
    },
    {
      q: "How does the comment-to-DM trigger work?",
      a: "When a user comments on your post, Reel, or mentions you in a Story, Meta sends a secure webhook payload to our servers. We analyze and match keywords within 1.5 seconds and trigger the configured automation flow instantly."
    },
    {
      q: "What payment options are supported?",
      a: "We support INR transactions via Razorpay Checkouts (including UPI, NetBanking, and credit cards) and international USD transactions using Stripe Checkout billing."
    },
    {
      q: "Are my Instagram API tokens secure?",
      a: "Absolutely. All Meta OAuth tokens are encrypted at-rest using pg_crypto security standards and never exposed on the browser client."
    }
  ];

  return (
    <div className="bg-[#0b0f19] text-white min-h-screen font-sans selection:bg-purple-500 selection:text-white overflow-x-hidden">
      
      {/* Dynamic Background Grid Decor */}
      <div className="absolute inset-0 bg-[linear-gradient(to_right,#1e293b12_1px,transparent_1px),linear-gradient(to_bottom,#1e293b12_1px,transparent_1px)] bg-[size:4rem_4rem] pointer-events-none" />
      <div className="absolute top-1/4 left-1/2 -translate-x-1/2 w-[800px] h-[350px] bg-purple-600/10 blur-[130px] rounded-full pointer-events-none pulsing-glow" />
      <div className="absolute top-3/4 left-1/3 w-[600px] h-[300px] bg-pink-600/10 blur-[120px] rounded-full pointer-events-none" />

      {/* Hero Header / NAV */}
      <nav className="relative z-10 max-w-7xl mx-2 md:mx-auto px-3 md:px-6 py-2.5 md:py-4 flex items-center justify-between border border-white/10 backdrop-blur-md bg-white/5 rounded-xl md:rounded-2xl mt-3 md:mt-4">
        <div className="flex items-center gap-1.5 sm:gap-2.5 shrink-0">
          <img 
            src="https://azeeltechnologies.com/favicon.png" 
            className="w-8 h-8 md:w-10 md:h-10 object-contain filter invert-0 select-none" 
            alt="Azeel brand icon"
            referrerPolicy="no-referrer"
          />
          <div className="flex flex-col items-start leading-[1.1]">
            <span className="font-display font-bold text-base md:text-xl tracking-tight bg-gradient-to-r from-white to-slate-200 bg-clip-text text-transparent whitespace-nowrap">Azeel <span className="text-pink-500 font-extrabold">DM</span></span>
            <span className="hidden sm:block text-[8px] font-mono tracking-wider uppercase text-purple-400 font-semibold">Professional Creator Companion</span>
          </div>
        </div>

        <div className="hidden md:flex items-center gap-8 text-sm text-slate-300">
          <a href="#how-it-works" className="hover:text-pink-400 transition-colors">How It Works</a>
          <a href="#features" className="hover:text-pink-400 transition-colors">Features</a>
          <a href="#pricing" className="hover:text-pink-400 transition-colors">Pricing</a>
          <a href="#faq" className="hover:text-pink-400 transition-colors">FAQs</a>
        </div>

        <div className="flex items-center gap-1 sm:gap-2 shrink-0">
          {isLoggedIn ? (
            <div className="flex items-center gap-1 sm:gap-2">
              <span className="text-xs font-mono text-slate-400 hidden sm:inline-block">Logged in as {userProfile?.email}</span>
              <button 
                onClick={onGetStarted}
                className="bg-white/5 hover:bg-white/10 text-white border border-white/10 font-bold text-[10px] sm:text-xs px-2.5 py-1.5 sm:px-4 sm:py-2 rounded-lg transition duration-200 flex items-center gap-1 cursor-pointer whitespace-nowrap"
              >
                <span>Dashboard</span>
                <ArrowRight className="w-3 h-3 text-pink-500" />
              </button>
              <button 
                onClick={onLogout}
                className="bg-transparent hover:bg-white/5 text-pink-400 font-bold text-[10px] sm:text-xs px-2 py-1.5 sm:px-3 sm:py-2 rounded-lg transition duration-200 cursor-pointer whitespace-nowrap"
              >
                Logout
              </button>
            </div>
          ) : (
            <div className="flex items-center gap-1 sm:gap-1.5">
              <button 
                onClick={() => onOpenAuth?.('login')}
                className="bg-white/5 hover:bg-white/10 text-slate-200 font-bold text-[10px] sm:text-xs px-2.5 py-1.5 sm:px-4 sm:py-2 rounded-lg border border-white/5 transition duration-200 cursor-pointer whitespace-nowrap"
              >
                Login
              </button>
              <button 
                onClick={() => onOpenAuth?.('register')}
                className="bg-gradient-to-r from-blue-500 to-purple-600 hover:from-blue-450 hover:to-purple-550 text-white font-extrabold text-[10px] sm:text-xs px-2.5 py-1.5 sm:px-4 sm:py-2.5 rounded-lg border border-white/10 shadow duration-200 flex items-center gap-1 cursor-pointer whitespace-nowrap"
              >
                <span>Register Free</span>
                <Sparkles className="w-3 h-3 text-pink-400 shrink-0" />
              </button>
            </div>
          )}
        </div>
      </nav>

      {/* Hero Section */}
      <header className="relative z-10 max-w-7xl mx-auto px-6 pt-16 pb-24 text-center">
        <div className="inline-flex items-center gap-1.5 bg-white/5 border border-white/10 px-2 flex items-center justify-center py-1 sm:px-3.5 sm:py-1.5 rounded-full text-[10px] sm:text-xs text-purple-300 font-medium mb-8 backdrop-blur-md">
          <Sparkles className="w-3 h-3 sm:w-3.5 sm:h-3.5 text-pink-400 animate-spin-slow shrink-0" />
          <span>Launch Offer: Get 1,000 Free DMs Every Single Month</span>
        </div>

        <h1 className="font-display font-bold text-4xl sm:text-6xl lg:text-7xl tracking-tight text-white max-w-4xl mx-auto leading-[1.1] mb-6">
          Turn Every Comment Into a <span className="bg-gradient-to-r from-purple-400 via-pink-500 to-orange-400 bg-clip-text text-transparent">Conversation 🚀</span>
        </h1>

        <p className="text-lg text-slate-300 max-w-2xl mx-auto mb-10 leading-relaxed font-sans">
          Automate Instagram comments, story mentions, and keyword DMs. Check follower status instantly and send customized promo codes to increase your sales.
        </p>

        <div className="flex flex-col sm:flex-row items-center justify-center gap-4 mb-16">
          <button 
            onClick={isLoggedIn ? onGetStarted : () => onOpenAuth?.('register')}
            className="w-full sm:w-auto bg-gradient-to-r from-blue-500 to-purple-600 hover:from-blue-450 hover:to-purple-550 text-white font-bold text-sm px-8 py-4 rounded-xl shadow-lg transition-all flex items-center justify-center gap-2 group cursor-pointer"
          >
            <span>{isLoggedIn ? 'Go to your Dashboard' : 'Start Free — 1,000 DMs/mo'}</span>
            <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
          </button>
          <a 
            href="#how-it-works"
            className="w-full sm:w-auto bg-white/5 hover:bg-white/10 text-slate-200 border border-white/15 font-semibold text-sm px-8 py-4 rounded-xl transition-all block backdrop-blur-md text-center"
          >
            Explore Interactive Demo
          </a>
        </div>

        {/* Visual Mockup Showcase / Elite 30-Year UX Veteran Interactive Demo Lab */}
        <div id="interactive-simulator-anchor" className="max-w-5xl mx-auto rounded-2xl border border-white/10 bg-slate-900/60 p-1 md:p-1.5 shadow-2xl shadow-indigo-950/20 relative backdrop-blur-md">
          
          {/* Decorative Window Dots */}
          <div className="absolute top-4 left-6 flex gap-1.5 z-20">
            <span className="w-3.5 h-3.5 rounded-full bg-red-500/80 shadow-md shadow-red-500/10" />
            <span className="w-3.5 h-3.5 rounded-full bg-yellow-500/80 shadow-md shadow-yellow-500/10" />
            <span className="w-3.5 h-3.5 rounded-full bg-green-500/80 shadow-md shadow-green-500/10" />
          </div>

          <div className="bg-slate-950/90 rounded-xl overflow-hidden border border-white/5">
            
            {/* Header Area */}
            <div className="p-4 md:px-6 pt-5 pb-4 border-b border-white/5 bg-white/[0.02] flex flex-col sm:flex-row sm:items-center justify-between gap-3 text-xs">
              <div className="flex items-center gap-2">
                <span className="flex h-2.5 w-2.5 relative">
                  <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-purple-400 opacity-75"></span>
                  <span className="relative inline-flex rounded-full h-2.5 w-2.5 bg-purple-500"></span>
                </span>
                <span className="font-mono text-slate-300 font-semibold uppercase tracking-wider flex items-center gap-1.5">
                  <Instagram className="w-4 h-4 text-pink-500 shrink-0" />
                  INSTAGRAM_COMMENT_WEBHOOK_SIMULATOR
                </span>
              </div>
              <div className="flex items-center gap-1.5">
                <span className="text-[10px] font-mono text-slate-500 uppercase">Live Pipeline Tracker:</span>
                <span className={`px-2.5 py-0.5 rounded-full text-[10px] font-mono font-bold tracking-widest transition-all ${
                  simStep === 'idle' ? 'bg-slate-800 text-slate-400 border border-slate-700' :
                  simStep === 'detecting' ? 'bg-amber-500/10 text-amber-400 border border-amber-500/20 animate-pulse' :
                  simStep === 'delivering' ? 'bg-purple-500/15 text-purple-300 border border-purple-500/20' :
                  'bg-emerald-500/15 text-emerald-400 border border-emerald-500/25'
                }`}>
                  {simStep === 'idle' && "• STATUS: IDLE / WAITING PARTICIPATION"}
                  {simStep === 'detecting' && "⚡ STATUS: DETECTING COMMENT (KW: " + keyword + ")"}
                  {simStep === 'delivering' && "🔮 STATUS: ROUTING HOOK TO WEBHOOK PIPELINE"}
                  {simStep === 'done' && "✅ STATUS: AUTOMATED DM DISPATCHED"}
                </span>
              </div>
            </div>

            {/* Simulated Live Toast Warning */}
            {simToast && (
              <motion.div 
                initial={{ opacity: 0, y: -10 }}
                animate={{ opacity: 1, y: 0 }}
                className="mx-6 mt-4 p-3 bg-amber-500/10 border border-amber-500/20 text-amber-200 text-xs rounded-xl flex items-center gap-2 text-left"
              >
                <span>💡 {simToast}</span>
              </motion.div>
            )}

            {/* Interactive Control Deck */}
            <div className="p-4 md:p-6 bg-white/[0.01] border-b border-white/5 text-left">
              <div className="max-w-4xl">
                <h3 className="text-sm font-bold text-slate-200 mb-1.5 flex items-center gap-1.5 font-sans">
                  <Sparkles className="w-4 h-4 text-purple-400" />
                  Step 1: Program Your Keywords & Simulated Fan Comment
                </h3>
                <p className="text-xs text-slate-400 mb-4 leading-relaxed max-w-2xl font-sans">
                  Azeel DM automates responses based on exact comment matching. Choose a custom campaign template below to fill the test lab values, then hit the launch simulation button!
                </p>

                {/* Preset buttons */}
                <div className="flex flex-wrap items-center gap-2 mb-5">
                  <span className="text-[10px] font-mono uppercase tracking-wider text-slate-500 mr-1 font-bold">Campaign Presets:</span>
                  {presets.map((p, idx) => (
                    <button
                      key={idx}
                      onClick={() => handleApplyPreset(p.key, p.text)}
                      disabled={isSimulating}
                      className={`text-xs px-3.5 py-2 rounded-xl transition duration-200 flex items-center gap-1.5 font-sans cursor-pointer ${
                        keyword.toUpperCase() === p.key.toUpperCase() 
                        ? 'bg-gradient-to-r from-purple-600 to-pink-600 text-white shadow-md border border-white/10' 
                        : 'bg-white/5 text-slate-400 hover:text-white border border-white/5 hover:bg-white/10'
                      }`}
                    >
                      <span>{idx === 0 ? "🍕" : idx === 1 ? "🎟️" : "🚀"} {p.key} CAMPAIGN</span>
                    </button>
                  ))}
                </div>

                {/* Form fields */}
                <div className="grid grid-cols-1 sm:grid-cols-12 gap-4">
                  <div className="sm:col-span-4 space-y-1.5">
                    <label className="text-[11px] font-mono tracking-wider uppercase text-slate-400 block font-bold">Trigger Keyword Matching</label>
                    <div className="relative">
                      <span className="absolute left-3.5 top-3.5 text-slate-500 text-xs font-mono">🔑</span>
                      <input 
                        type="text"
                        value={keyword}
                        onChange={(e) => {
                          if (isSimulating) return;
                          setKeyword(e.target.value.toUpperCase());
                          setSimStep('idle');
                        }}
                        className="w-full bg-slate-900/40 border border-white/10 rounded-xl pl-9 pr-3 py-2.5 text-xs text-purple-300 placeholder-slate-600 outline-none focus:border-pink-500 font-mono font-bold uppercase"
                        placeholder="e.g. VIP"
                      />
                    </div>
                  </div>

                  <div className="sm:col-span-8 space-y-1.5">
                    <label className="text-[11px] font-mono tracking-wider uppercase text-slate-400 block font-bold">Simulated Incoming Comment Box</label>
                    <div className="relative">
                      <span className="absolute left-3.5 top-3.5 text-slate-500 text-xs">💬</span>
                      <input 
                        type="text"
                        value={commentText}
                        onChange={(e) => {
                          if (isSimulating) return;
                          setCommentText(e.target.value);
                          setSimStep('idle');
                        }}
                        className="w-full bg-slate-900/40 border border-white/10 rounded-xl pl-9 pr-3 py-2.5 text-xs text-slate-200 placeholder-slate-500 outline-none focus:border-pink-500 font-sans"
                        placeholder="Type a comments containing the keyword target"
                      />
                    </div>
                  </div>
                </div>

                {/* Core Demo Run Button */}
                <div className="mt-5 flex justify-end">
                  <button
                    onClick={startSimulation}
                    disabled={isSimulating}
                    className="w-full sm:w-auto bg-gradient-to-r from-blue-500 via-purple-500 to-pink-500 hover:from-blue-450 hover:to-pink-450 text-white font-extrabold text-xs px-6 py-3 rounded-xl transition duration-200 select-none cursor-pointer flex items-center justify-center gap-2 group disabled:opacity-50 shadow-lg shadow-purple-500/15"
                  >
                    <span>{isSimulating ? "Deploying API Webhook Matcher..." : "Execute Automated DM Pipeline ⚡"}</span>
                    <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
                  </button>
                </div>
              </div>
            </div>

            {/* Dynamic Visual Mockup Sandbox Display Panel */}
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-4 lg:gap-6 p-3 sm:p-4 md:p-6 lg:p-8 relative bg-slate-950/20 text-left font-sans">
              
              {/* Scan Overlay Line during tracking */}
              {simStep === 'detecting' && (
                <div className="absolute inset-x-0 top-0 h-0.5 bg-gradient-to-r from-transparent via-purple-500 to-transparent animate-pulse z-10" style={{ animationDuration: '0.8s' }} />
              )}

              {/* LEFT COLUMN: Simulated Instagram Comment Card */}
              <div className="lg:col-span-5 flex flex-col space-y-3">
                <div className="flex items-center justify-between text-[10px] sm:text-[10.5px]">
                  <span className="font-mono uppercase text-slate-500 tracking-wider font-bold">1. Instagram Real-time Feed</span>
                  <span className="font-mono text-emerald-400 bg-emerald-950/40 border border-emerald-500/15 px-2 py-0.5 rounded-full text-[9px] sm:text-[10px]">● AGENT ACTIVE</span>
                </div>

                <div className="backdrop-blur-md bg-white/[0.03] border border-white/5 rounded-xl p-3.5 sm:p-5 relative overflow-hidden transition duration-300">
                  <div className="absolute top-0 left-0 w-1 h-full bg-blue-500" />
                  
                  <div className="space-y-3 sm:space-y-4">
                    <div className="flex items-start gap-2.5 sm:gap-3">
                      <div className="w-8 h-8 rounded-full bg-gradient-to-tr from-pink-500 to-orange-400 p-[1.5px] shrink-0">
                        <div className="w-full h-full rounded-full bg-slate-900 flex items-center justify-center text-[11px] text-white font-bold font-mono">
                          U
                        </div>
                      </div>
                      <div className="space-y-1 flex-1 min-w-0">
                        <div className="flex items-center justify-between sm:justify-start sm:gap-1.5 flex-wrap">
                          <span className="text-[11px] sm:text-xs text-slate-200 font-bold hover:underline cursor-pointer">@foodie_sarah</span>
                          <span className="text-[9.5px] sm:text-[10.5px] text-slate-500 font-sans">4m • App</span>
                        </div>
                        <p className="text-[11px] sm:text-xs text-slate-300 leading-normal sm:leading-relaxed bg-black/40 p-2.5 sm:p-3 rounded-xl border border-white/5 mt-1 font-sans break-words select-all">
                          {commentText}
                        </p>
                        <div className="flex flex-wrap items-center gap-2 sm:gap-3 text-[9px] sm:text-[10px] text-slate-500 font-mono mt-1 pt-1">
                          <span className="hover:text-slate-300 cursor-pointer">Reply</span>
                          <span>•</span>
                          <span className="hover:text-slate-300 cursor-pointer">Translation</span>
                          <span>•</span>
                          <span className="text-pink-500 font-semibold">Matched: "{keyword}"</span>
                        </div>
                      </div>
                    </div>

                    {/* Webhook Payload details */}
                    <div className="bg-black/50 p-2.5 sm:p-3 rounded-lg border border-white/5 font-mono text-[9px] sm:text-[10px] text-slate-400 space-y-0.5 sm:space-y-1 overflow-x-auto">
                      <p className="text-purple-400 font-bold uppercase tracking-widest text-[8.5px] sm:text-[9px] mb-0.5">Payload Telemetry Dispatch:</p>
                      <p><span className="text-slate-500">"object":</span> "instagram_comment", <span className="text-slate-500">"trigger":</span> "{keyword}",</p>
                      <p><span className="text-slate-500">"status":</span> "{simStep === 'idle' ? 'STANDBY' : 'TRIGGERED_HANDSHAKE'}"</p>
                    </div>
                  </div>
                </div>
              </div>

              {/* CENTER COLUMN: Meta API Router Engine */}
              <div className="lg:col-span-2 flex flex-col items-center justify-center py-2 sm:py-3 lg:py-0">
                <div className="relative">
                  {/* Glowing Rings */}
                  <div className={`absolute inset-0 rounded-full bg-purple-500/20 blur-md transition duration-500 ${
                    isSimulating ? 'scale-120 opacity-100' : 'scale-100 opacity-30'
                  }`} />
                  
                  <div className={`w-10 h-10 lg:w-11 lg:h-11 rounded-full flex items-center justify-center relative border transition-all duration-300 ${
                    simStep === 'idle' ? 'bg-slate-900 border-white/10 text-slate-500' :
                    simStep === 'detecting' ? 'bg-amber-950 border-amber-400/80 text-amber-300 animate-pulse' :
                    simStep === 'delivering' ? 'bg-purple-950 border-purple-500 text-purple-300' :
                    'bg-emerald-950 border-emerald-500 text-emerald-400 bg-gradient-to-tr from-emerald-500/20 to-teal-500/20 shadow-lg shadow-emerald-500/10'
                  }`}>
                    {simStep === 'done' ? (
                      <CheckCircle className="w-5 h-5 text-emerald-400" />
                    ) : (
                      <Zap className={`w-5 h-5 ${isSimulating ? 'animate-pulse text-purple-400' : 'text-slate-400'}`} />
                    )}
                  </div>
                </div>

                <div className="text-center mt-2 space-y-0.5">
                  <span className="text-[8.5px] sm:text-[9px] font-mono uppercase tracking-wider text-slate-500 font-bold block">Meta API Engine</span>
                  <span className="text-[10px] sm:text-[10.5px] font-mono font-bold text-slate-300">
                    {simStep === 'idle' && "Standby"}
                    {simStep === 'detecting' && "Scanning DB"}
                    {simStep === 'delivering' && "Matching..."}
                    {simStep === 'done' && "Completed!"}
                  </span>
                </div>

                {/* Progress bar connector */}
                <div className="w-full max-w-[120px] sm:max-w-[150px] bg-white/5 h-0.5 rounded-full mt-2 overflow-hidden border border-white/5">
                  <div 
                    className={`h-full transition-all duration-700 ease-out rounded-full ${
                      simStep === 'idle' ? 'w-0 bg-slate-700' :
                      simStep === 'detecting' ? 'w-1/3 bg-amber-500' :
                      simStep === 'delivering' ? 'w-2/3 bg-purple-500 animate-pulse' :
                      'w-full bg-gradient-to-r from-emerald-500 to-teal-400'
                    }`} 
                  />
                </div>
              </div>

              {/* RIGHT COLUMN: Automated Direct Message Bubble */}
              <div className="lg:col-span-5 flex flex-col space-y-3">
                <div className="flex items-center justify-between text-[10px] sm:text-[10.5px]">
                  <span className="font-mono uppercase text-slate-500 tracking-wider font-bold">2. Automated DM Dispatch</span>
                  <span className="font-mono text-purple-400 bg-purple-950/40 border border-purple-500/15 px-2 py-0.5 rounded-full text-[9px] sm:text-[10px]">✨ INSTANT DISPATCH</span>
                </div>

                {/* The Mobile Inbox Simulator Card */}
                <div className="backdrop-blur-md bg-gradient-to-b from-slate-900/95 to-slate-950/95 border border-white/10 rounded-xl overflow-hidden shadow-xl transition-all duration-300">
                  
                  {/* Mock Phone App Header */}
                  <div className="bg-white/[0.03] border-b border-white/5 p-2.5 sm:p-3 px-3 sm:px-4 flex items-center justify-between">
                    <div className="flex items-center gap-2">
                      <div className="w-5 h-5 rounded-full bg-pink-500 text-[10px] font-semibold text-white flex items-center justify-center">
                        C
                      </div>
                      <div>
                        <p className="text-[10.5px] sm:text-[11px] text-slate-200 font-bold leading-none flex items-center gap-1">
                          <span>@creative_chef</span>
                          <span className="w-2.5 h-2.5 bg-blue-500 rounded-full flex items-center justify-center text-[7px] text-white p-0 text-center font-extrabold" title="Verified Creator Account">✓</span>
                        </p>
                        <p className="text-[7.5px] sm:text-[8px] text-slate-500 font-mono tracking-wider items-center">Follower check: Verified Follower ✅</p>
                      </div>
                    </div>
                    
                    {/* Active State Indicator Badge */}
                    <div className="flex items-center gap-1.5 shrink-0 bg-purple-950/40 border border-purple-500/20 rounded-md px-1.5 py-0.5 text-[8px] sm:text-[9px] font-mono text-purple-400">
                      <span>● SECURE</span>
                    </div>
                  </div>

                  {/* Message Bubble Feed area */}
                  <div className="p-3 sm:p-4 md:p-5 space-y-3 sm:space-y-4 min-h-[140px] sm:min-h-[160px] flex flex-col justify-between">
                    
                    {/* Message Bubble */}
                    {simStep !== 'done' ? (
                      <div className="space-y-2.5 my-auto text-center py-4">
                        <div className="w-8 h-8 rounded-full bg-slate-900 border border-white/5 flex items-center justify-center mx-auto text-slate-500 animate-pulse">
                          <span>📥</span>
                        </div>
                        <div className="space-y-1">
                          <p className="text-[11px] sm:text-xs text-slate-400 font-medium tracking-tight">Waiting for campaign activation</p>
                          <p className="text-[9.5px] sm:text-[10px] text-slate-500 max-w-xs mx-auto leading-normal">
                            Activate the simulator above using presets to see the message pop up instantly with resources.
                          </p>
                        </div>
                      </div>
                    ) : (
                      <motion.div 
                        initial={{ opacity: 0, scale: 0.95, y: 15 }}
                        animate={{ opacity: 1, scale: 1, y: 0 }}
                        className="space-y-2.5"
                      >
                        {/* Interactive Text Bubble */}
                        <div className="bg-slate-800/80 text-[11px] sm:text-xs text-slate-200 p-2.5 sm:p-3 px-3 rounded-xl rounded-tl-none border border-white/5 space-y-1.5 text-left relative max-w-[95%] shadow-lg">
                          
                          {/* Mini Sparkle icon */}
                          <div className="absolute top-2 right-2">
                            <Sparkles className="w-2.5 h-2.5 text-pink-400 animate-pulse" />
                          </div>

                          <p className="font-sans leading-relaxed text-slate-202 text-left">
                            {getActiveResponse()}
                          </p>
                        </div>

                        {/* ELITE CUSTOM DESIGNER DOWNLOAD ACTION ITEM (30-year veteran UX/UI designed - high density row) */}
                        {(() => {
                          const attachmentIcon = 
                            keyword.toUpperCase() === "RECIPE" ? "📖" : 
                            keyword.toUpperCase() === "DISCOUNT" ? "🎟️" : 
                            keyword.toUpperCase() === "GUIDE" ? "📊" : "📥";

                          const fileTitle = 
                            keyword.toUpperCase() === "RECIPE" ? "Gourmet Recipes Book" : 
                            keyword.toUpperCase() === "DISCOUNT" ? "25% OFF Voucher" :
                            keyword.toUpperCase() === "GUIDE" ? "Growth Checklist 2026" : `${keyword} Resource`;

                          const fileSize = 
                            keyword.toUpperCase() === "RECIPE" ? "4.8 MB" : 
                            keyword.toUpperCase() === "DISCOUNT" ? "1.2 MB" : 
                            keyword.toUpperCase() === "GUIDE" ? "3.5 MB" : "2.4 MB";

                          const fileExt = 
                            keyword.toUpperCase() === "DISCOUNT" ? "HTML" : "PDF";

                          return (
                            <motion.div 
                              initial={{ opacity: 0, scale: 0.98, y: 8 }}
                              animate={{ opacity: 1, scale: 1, y: 0 }}
                              transition={{ delay: 0.15 }}
                              className="bg-gradient-to-r from-purple-950/40 to-slate-900/40 rounded-xl p-2.5 sm:p-3 border border-purple-500/25 hover:border-purple-400/45 transition-all duration-300 text-left cursor-pointer shadow-lg hover:shadow-purple-950/20"
                            >
                              <div className="flex items-center justify-between pb-1.5 mb-2 border-b border-white/5 text-[8.5px] sm:text-[9px] font-mono tracking-wider">
                                <span className="text-purple-400 font-bold flex items-center gap-1">
                                  <Sparkles className="w-2.5 h-2.5 shrink-0 text-pink-400 animate-pulse" />
                                  DM VERIFIED RESOURCE
                                </span>
                                <span className="text-emerald-400 font-bold bg-emerald-950/45 px-1.5 py-0.5 rounded text-[7.5px] uppercase tracking-wider flex items-center gap-1">
                                  SECURE 🛡️
                                </span>
                              </div>

                              <div className="flex items-center gap-2.5 sm:gap-3">
                                {/* Visual Asset Thumbnail Icon */}
                                <div className="w-8.5 h-8.5 sm:w-9.5 sm:h-9.5 rounded bg-purple-500/10 border border-purple-500/20 flex flex-col justify-center items-center font-mono font-bold text-[8px] text-pink-400 shrink-0 select-none">
                                  <span className="text-sm leading-none mb-0.5">{attachmentIcon}</span>
                                  <span className="text-[7px] text-slate-400 font-normal">.{fileExt}</span>
                                </div>

                                <div className="space-y-0.5 min-w-0 flex-1">
                                  <h4 className="text-[11px] sm:text-xs text-slate-100 font-extrabold leading-tight tracking-tight truncate font-sans">
                                    {fileTitle}
                                  </h4>
                                  <p className="text-[9.5px] sm:text-[10px] text-slate-400 leading-none truncate font-sans">
                                    Size: {fileSize} • Approved Link
                                  </p>
                                </div>

                                {/* The actual premium action CTA Button */}
                                <button 
                                  type="button" 
                                  className="bg-gradient-to-r from-purple-600 via-pink-650 to-pink-600 hover:from-purple-550 hover:to-pink-500 text-white font-extrabold text-[9.5px] sm:text-[10px] py-1 px-2.5 rounded flex items-center gap-1 active:scale-95 transition-all duration-200 shadow-md shadow-pink-500/15 shrink-0"
                                >
                                  <span>GET</span>
                                  <span className="text-[9px]">📥</span>
                                </button>
                              </div>
                            </motion.div>
                          );
                        })()}
                      </motion.div>
                    )}

                    {/* Small branding footnote inside mock phone */}
                    <div className="text-[8.5px] sm:text-[9px] font-mono text-slate-600 text-center border-t border-white/5 pt-1.5 sm:pt-2 flex items-center justify-center gap-1 leading-none select-none mt-1">
                      <Lock className="w-2 h-2" /> Secured by Azeel DM Systems (Meta Sandbox Flow)
                    </div>
                  </div>
                </div>
              </div>
            </div>

            {/* Simulated success alert counter ticker in page rails */}
            <div className="p-2.5 bg-purple-950/20 border-t border-white/5 flex flex-col sm:flex-row items-center justify-between px-4 sm:px-6 text-[9.5px] sm:text-[10px] font-mono text-slate-500 select-none gap-2">
              <span className="flex items-center gap-1.5 text-center sm:text-left"><CheckCircle className="w-3.5 h-3.5 text-pink-500 shrink-0" /> TOTAL AUTOMATED CONVERSIONS:</span>
              <span className="text-slate-300 font-bold bg-white/5 rounded px-2 py-0.5 border border-white/5 flex items-center gap-1 shrink-0 animate-pulse">
                <span>⚡ {simTotalTriggers.toLocaleString()} Dispatched DMs</span>
              </span>
            </div>

          </div>
        </div>

      </header>

      {/* How it Works Section */}
      <section id="how-it-works" className="relative z-10 max-w-7xl mx-auto px-6 py-20 border-t border-white/10">
        <div className="text-center mb-16">
          <h2 className="font-display font-bold text-3xl sm:text-4xl text-white mb-4">How Azeel DM Drives Sales</h2>
          <p className="text-sm text-slate-400 max-w-lg mx-auto">Get setup in less than 3 minutes and capture warm leads directly inside their Instagram Inbox.</p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          <div className="backdrop-blur-md bg-white/5 p-8 rounded-2xl border border-white/10 flex flex-col relative group hover:bg-white/10 hover:border-white/20 transition-all duration-350">
            <span className="absolute top-4 right-4 text-8xl font-display font-extrabold text-white/5 pointer-events-none group-hover:text-pink-500/10 transition-all">01</span>
            <div className="w-12 h-12 rounded-xl bg-purple-600/10 border border-purple-500/20 flex items-center justify-center mb-6">
              <MessageSquare className="w-5 h-5 text-purple-400" />
            </div>
            <h3 className="font-display font-semibold text-lg text-white mb-2">Configure Trigger Keywords</h3>
            <p className="text-sm text-slate-400 leading-relaxed">
              Define target keywords (like "PROMO", "DIET", "VIP") and link them to specific posts, Reels, or story mentions.
            </p>
          </div>

          <div className="backdrop-blur-md bg-white/5 p-8 rounded-2xl border border-white/10 flex flex-col relative group hover:bg-white/10 hover:border-white/20 transition-all duration-350">
            <span className="absolute top-4 right-4 text-8xl font-display font-extrabold text-white/5 pointer-events-none group-hover:text-pink-500/10 transition-all">02</span>
            <div className="w-12 h-12 rounded-xl bg-pink-600/10 border border-pink-500/20 flex items-center justify-center mb-6">
              <Users className="w-5 h-5 text-pink-400" />
            </div>
            <h3 className="font-display font-semibold text-lg text-white mb-2">Gate DMs Behind Follower Verification</h3>
            <p className="text-sm text-slate-400 leading-relaxed">
              Optionally mandate that users must follow you. Our follow-gate checker prompts them to follow if they haven't yet, boosting follower counts.
            </p>
          </div>

          <div className="backdrop-blur-md bg-white/5 p-8 rounded-2xl border border-white/10 flex flex-col relative group hover:bg-white/10 hover:border-white/20 transition-all duration-350">
            <span className="absolute top-4 right-4 text-8xl font-display font-extrabold text-white/5 pointer-events-none group-hover:text-pink-500/10 transition-all">03</span>
            <div className="w-12 h-12 rounded-xl bg-amber-600/10 border border-amber-500/20 flex items-center justify-center mb-6">
              <Zap className="w-5 h-5 text-amber-400" />
            </div>
            <h3 className="font-display font-semibold text-lg text-white mb-2">Instant DM Delivery</h3>
            <p className="text-sm text-slate-400 leading-relaxed">
              Meta Webhook reports the comment, and Azeel DM immediately sends a custom rich text message with link buttons or visual quick replies.
            </p>
          </div>
        </div>
      </section>

      {/* Features Grid */}
      <section id="features" className="bg-white/5 backdrop-blur-md py-20 relative border-y border-white/10">
        <div className="max-w-7xl mx-auto px-6">
          <div className="text-center mb-16">
            <h2 className="font-display font-bold text-3xl sm:text-4xl text-white mb-4">Ultimate Toolkit for Growth Hackers</h2>
            <p className="text-sm text-slate-400 max-w-lg mx-auto">Skip complex developers and maintain a professional level of customer outreach automations.</p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
            <div className="backdrop-blur-md bg-white/5 p-6 rounded-xl border border-white/10 hover:border-white/20 transition-all duration-300">
              <div className="w-10 h-10 rounded-lg bg-purple-500/10 flex items-center justify-center mb-4">
                <Instagram className="w-5 h-5 text-purple-400" />
              </div>
              <h4 className="font-semibold text-base text-white mb-2">Reels & Comment Traps</h4>
              <p className="text-xs text-slate-400 leading-relaxed">Trigger custom DMs when followers leave specified words in your Reel comments or standard posts.</p>
            </div>

            <div className="backdrop-blur-md bg-white/5 p-6 rounded-xl border border-white/10 hover:border-white/20 transition-all duration-300">
              <div className="w-10 h-10 rounded-lg bg-pink-500/10 flex items-center justify-center mb-4">
                <CheckCircle className="w-5 h-5 text-pink-400" />
              </div>
              <h4 className="font-semibold text-base text-white mb-2">Advanced Follower Check</h4>
              <p className="text-xs text-slate-400 leading-relaxed">Identify non-followers instantly. Serve visual prompts requiring them to follow before granting discount coupon and e-book downloads.</p>
            </div>

            <div className="backdrop-blur-md bg-white/5 p-6 rounded-xl border border-white/10 hover:border-white/20 transition-all duration-300">
              <div className="w-10 h-10 rounded-lg bg-amber-500/10 flex items-center justify-center mb-4">
                <Sparkles className="w-5 h-5 text-amber-400" />
              </div>
              <h4 className="font-semibold text-base text-white mb-2">Rich URL Buttons</h4>
              <p className="text-xs text-slate-400 leading-relaxed">Include Link Buttons, CTA buttons, and Quick Replies directly within the Instagram message bubble.</p>
            </div>

            <div className="backdrop-blur-md bg-white/5 p-6 rounded-xl border border-white/10 hover:border-white/20 transition-all duration-300">
              <div className="w-10 h-10 rounded-lg bg-blue-500/10 flex items-center justify-center mb-4">
                <BarChart3 className="w-5 h-5 text-blue-400" />
              </div>
              <h4 className="font-semibold text-base text-white mb-2">Advanced Analytics</h4>
              <p className="text-xs text-slate-400 leading-relaxed">Gain absolute visualization into sent DMs, opt-in conversion rates of keywords, top posts, and metrics.</p>
            </div>

            <div className="backdrop-blur-md bg-white/5 p-6 rounded-xl border border-white/10 hover:border-white/20 transition-all duration-300">
              <div className="w-10 h-10 rounded-lg bg-emerald-500/10 flex items-center justify-center mb-4">
                <Lock className="w-5 h-5 text-emerald-400" />
              </div>
              <h4 className="font-semibold text-base text-white mb-2">Encryption & RLS Safety</h4>
              <p className="text-xs text-slate-400 leading-relaxed">Rest easy knowing that system connections are fully isolated by PostgreSQL RLS security on all tables.</p>
            </div>

            <div className="backdrop-blur-md bg-white/5 p-6 rounded-xl border border-white/10 hover:border-white/20 transition-all duration-300">
              <div className="w-10 h-10 rounded-lg bg-red-500/10 flex items-center justify-center mb-4">
                <Zap className="w-5 h-5 text-red-400" />
              </div>
              <h4 className="font-semibold text-base text-white mb-2">Testing Sandbox</h4>
              <p className="text-xs text-slate-400 leading-relaxed">Our interactive playground allows you to simulate the exact Instagram API response cycle without breaking existing flows.</p>
            </div>
          </div>
        </div>
      </section>

      {/* Pricing Section */}
      <section id="pricing" className="max-w-7xl mx-auto px-6 py-20">
        <div className="text-center mb-12">
          <h2 className="font-display font-bold text-3xl sm:text-4xl text-white mb-4">Simple, transparent, risk-free pricing</h2>
          <p className="text-sm text-slate-400 max-w-lg mx-auto mb-8">Choose the tier that maps to your audience size. Downgrade or upgrade at any time with checkout ease.</p>

          {/* Pricing Controls Toggle Buttons */}
          <div className="flex flex-col sm:flex-row items-center justify-center gap-6">
            <div className="flex bg-slate-950/45 border border-white/10 rounded-lg p-1">
              <button 
                onClick={() => setIsYearly(false)}
                className={`text-xs font-semibold px-4 py-1.5 rounded-md transition-all cursor-pointer ${!isYearly ? 'bg-purple-600 text-white shadow-md' : 'text-slate-400 hover:text-white'}`}
              >
                Monthly Plan
              </button>
              <button 
                onClick={() => setIsYearly(true)}
                className={`text-xs font-semibold px-4 py-1.5 rounded-md transition-all flex items-center gap-1.5 cursor-pointer ${isYearly ? 'bg-purple-600 text-white shadow-md' : 'text-slate-400 hover:text-white'}`}
              >
                <span>Yearly Plan</span>
                <span className="bg-emerald-950/80 border border-emerald-500/30 text-[9px] text-emerald-400 px-1 py-0.5 rounded font-mono">-20%</span>
              </button>
            </div>

            <div className="flex bg-slate-950/45 border border-white/10 rounded-lg p-1">
              <button 
                onClick={() => setCurrency('INR')}
                className={`text-xs font-mono px-3.5 py-1.5 rounded-md transition-all cursor-pointer ${currency === 'INR' ? 'bg-pink-600 text-white' : 'text-slate-400'}`}
              >
                ₹ INR
              </button>
              <button 
                onClick={() => setCurrency('USD')}
                className={`text-xs font-mono px-3.5 py-1.5 rounded-md transition-all cursor-pointer ${currency === 'USD' ? 'bg-pink-600 text-white' : 'text-slate-400'}`}
              >
                $ USD
              </button>
            </div>
          </div>
        </div>

        {/* Plan Cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 items-stretch mb-16">
          
          {/* Free Tier */}
          <div className="backdrop-blur-md bg-white/5 p-8 rounded-2xl border border-white/10 flex flex-col justify-between hover:border-white/20 transition duration-300">
            <div>
              <span className="text-[10px] font-mono uppercase tracking-wider text-purple-400 font-semibold mb-2 block">Standard</span>
              <h3 className="font-display font-bold text-xl text-white mb-2">Free Starter</h3>
              <p className="text-xs text-slate-400 leading-relaxed mb-6">Perfect for discovering ManyChat concepts and testing baseline triggers.</p>
              
              <div className="flex items-baseline mb-6">
                <span className="text-3xl font-display font-bold text-white">{currency === 'INR' ? '₹' : '$'}0</span>
                <span className="text-xs text-slate-500 ml-2">/ month</span>
              </div>

              <div className="border-t border-white/10 pt-6 space-y-3 mb-8">
                <div className="flex items-center gap-2.5 text-xs text-slate-300">
                  <CheckCircle className="w-4 h-4 text-emerald-400 shrink-0" />
                  <span>1 Instagram Connected Account</span>
                </div>
                <div className="flex items-center gap-2.5 text-xs text-slate-300">
                  <CheckCircle className="w-4 h-4 text-emerald-400 shrink-0" />
                  <span>1,000 Free DMs per month</span>
                </div>
                <div className="flex items-center gap-2.5 text-xs text-slate-300">
                  <CheckCircle className="w-4 h-4 text-emerald-400 shrink-0" />
                  <span>3 Active Auto Campaigns</span>
                </div>
                <div className="flex items-center gap-2.5 text-xs text-slate-300">
                  <CheckCircle className="w-4 h-4 text-emerald-400 shrink-0" />
                  <span>Comment-to-DM triggers</span>
                </div>
                <div className="flex items-center gap-2.5 text-xs text-slate-500 line-through">
                  <span>Follower Verification Gates</span>
                </div>
                <div className="flex items-center gap-2.5 text-xs text-slate-500 line-through">
                  <span>Custom branding removal</span>
                </div>
              </div>
            </div>
            
            <button 
              onClick={onGetStarted}
              className="w-full py-3 rounded-lg bg-white/5 hover:bg-white/10 text-white font-semibold text-xs border border-white/10 hover:border-white/15 transition cursor-pointer"
            >
              Get Started Free
            </button>
          </div>

          {/* Pro Tier (Highlighted) */}
          <div className="backdrop-blur-md bg-gradient-to-b from-purple-500/10 to-pink-500/10 p-8 rounded-2xl border-2 border-pink-500 relative flex flex-col justify-between shadow-xl shadow-pink-950/10">
            <div className="absolute top-0 right-8 -translate-y-1/2 bg-gradient-to-r from-blue-500 to-purple-600 text-[10px] font-mono font-bold tracking-widest uppercase text-white px-3 py-1 rounded-full border border-pink-400">
              POPULAR TIER
            </div>

            <div>
              <span className="text-[10px] font-mono uppercase tracking-wider text-pink-400 font-semibold mb-2 block">Professional</span>
              <h3 className="font-display font-bold text-xl text-white mb-2">Pro Marketer</h3>
              <p className="text-xs text-slate-400 leading-relaxed mb-6 font-sans">Drive limitless conversions, remove branding, and verify follower eligibility.</p>
              
              <div className="flex items-baseline mb-6">
                <span className="text-4xl font-display font-bold text-white">{currency === 'INR' ? '₹' : '$'}{getProPrice()}</span>
                <span className="text-xs text-slate-400 ml-2">{getPriceSuffix()}</span>
              </div>

              <div className="border-t border-white/10 pt-6 space-y-3 mb-8">
                <div className="flex items-center gap-2.5 text-xs text-slate-200 font-medium">
                  <CheckCircle className="w-4 h-4 text-pink-400 shrink-0" />
                  <span>3 Connected Accounts</span>
                </div>
                <div className="flex items-center gap-2.5 text-xs text-slate-200 font-medium">
                  <CheckCircle className="w-4 h-4 text-pink-400 shrink-0" />
                  <span className="text-pink-300">Unlimited Monthly DMs</span>
                </div>
                <div className="flex items-center gap-2.5 text-xs text-slate-200 font-medium">
                  <CheckCircle className="w-4 h-4 text-pink-400 shrink-0" />
                  <span>Unlimited Campaign Workflows</span>
                </div>
                <div className="flex items-center gap-2.5 text-xs text-slate-200">
                  <CheckCircle className="w-4 h-4 text-pink-400 shrink-0" />
                  <span className="font-semibold text-indigo-300">Follower Verification Logic</span>
                </div>
                <div className="flex items-center gap-2.5 text-xs text-slate-200">
                  <CheckCircle className="w-4 h-4 text-pink-400 shrink-0" />
                  <span>Remove Azeel DM brand tag</span>
                </div>
                <div className="flex items-center gap-2.5 text-xs text-slate-200">
                  <CheckCircle className="w-4 h-4 text-pink-400 shrink-0" />
                  <span>Advanced 90-day Analytics Timeline</span>
                </div>
              </div>
            </div>
            
            <button 
              onClick={onGetStarted}
              className="w-full py-3.5 rounded-lg bg-gradient-to-r from-blue-500 to-purple-600 hover:from-blue-450 hover:to-purple-550 text-white font-semibold text-xs transition shadow-md cursor-pointer"
            >
              Start Pro Trial
            </button>
          </div>

          {/* Enterprise Tier */}
          <div className="backdrop-blur-md bg-white/5 p-8 rounded-2xl border border-white/10 flex flex-col justify-between hover:border-white/20 transition duration-300">
            <div>
              <span className="text-[10px] font-mono uppercase tracking-wider text-amber-500 font-semibold mb-2 block">Corporates</span>
              <h3 className="font-display font-bold text-xl text-white mb-2">Agency Premium</h3>
              <p className="text-xs text-slate-400 leading-relaxed mb-6">Designed for scaling direct-response marketing networks and large agencies.</p>
              
              <div className="flex items-baseline mb-6">
                <span className="text-3xl font-display font-bold text-white">{currency === 'INR' ? '₹' : '$'}{getEnterprisePrice()}</span>
                <span className="text-xs text-slate-500 ml-2">{getPriceSuffix()}</span>
              </div>

              <div className="border-t border-white/10 pt-6 space-y-3 mb-8">
                <div className="flex items-center gap-2.5 text-xs text-slate-300">
                  <CheckCircle className="w-4 h-4 text-emerald-400 shrink-0" />
                  <span className="text-slate-100">Unlimited Connected IG Accounts</span>
                </div>
                <div className="flex items-center gap-2.5 text-xs text-slate-300">
                  <CheckCircle className="w-4 h-4 text-emerald-400 shrink-0" />
                  <span>Custom White-label brandings</span>
                </div>
                <div className="flex items-center gap-2.5 text-xs text-slate-300">
                  <CheckCircle className="w-4 h-4 text-emerald-400 shrink-0" />
                  <span>Dedicated webhooks & API endpoints</span>
                </div>
                <div className="flex items-center gap-2.5 text-xs text-slate-300">
                  <CheckCircle className="w-4 h-4 text-emerald-400 shrink-0" />
                  <span>Automatic customer CRM tagging</span>
                </div>
                <div className="flex items-center gap-2.5 text-xs text-slate-300">
                  <CheckCircle className="w-4 h-4 text-emerald-400 shrink-0" />
                  <span>Priority support manager phone + email</span>
                </div>
              </div>
            </div>
            
            <button 
              onClick={onGetStarted}
              className="w-full py-3 rounded-lg bg-white/5 hover:bg-white/10 text-white font-semibold text-xs border border-white/10 transition cursor-pointer"
            >
              Contact Enterprise
            </button>
          </div>
        </div>
      </section>

      {/* FAQs Section */}
      <section id="faq" className="bg-transparent py-20 relative border-t border-white/10">
        <div className="max-w-4xl mx-auto px-6">
          <div className="text-center mb-12">
            <h2 className="font-display font-bold text-3xl text-white mb-4">Frequently Asked Questions</h2>
            <p className="text-sm text-slate-400 max-w-sm mx-auto">Everything you need to configure your DM comments funnel.</p>
          </div>

          <div className="space-y-4">
            {faqs.map((faq, idx) => (
              <div 
                key={idx}
                className="backdrop-blur-md bg-white/5 rounded-xl border border-white/10 overflow-hidden hover:border-white/20 transition duration-300"
              >
                <button
                  onClick={() => setOpenFaq(openFaq === idx ? null : idx)}
                  className="w-full text-left p-5 flex items-center justify-between text-sm sm:text-base font-semibold text-slate-205 text-slate-200 hover:text-white transition cursor-pointer"
                >
                  <span>{faq.q}</span>
                  {openFaq === idx ? (
                    <ChevronUp className="w-4 h-4 text-pink-400" />
                  ) : (
                    <ChevronDown className="w-4 h-4 text-slate-400" />
                  )}
                </button>
                {openFaq === idx && (
                  <div className="px-5 pb-5 pt-1 text-xs sm:text-sm text-slate-400 leading-relaxed border-t border-white/5">
                    {faq.a}
                  </div>
                )}
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Footer Banner */}
      <section className="bg-gradient-to-r from-blue-750 via-purple-750 to-pink-650 bg-gradient-to-r from-blue-600 via-purple-700 to-pink-600 py-16 text-center text-white relative px-6 overflow-hidden border-t border-white/10">
        <div className="absolute inset-0 bg-white/5 backdrop-blur-md" />
        <div className="max-w-3xl mx-auto z-10 relative">
          <h2 className="font-display font-bold text-3xl sm:text-4xl mb-4 text-white">Ready to 10x your comment conversions?</h2>
          <p className="text-sm text-purple-100 max-w-md mx-auto mb-8">Get started in minutes risk-free. Automate up to 1,000 comment replies entirely on the free tier.</p>
          <button 
            onClick={onGetStarted}
            className="bg-white text-purple-900 font-bold hover:bg-purple-50 text-sm px-8 py-3.5 rounded-xl shadow-lg hover:shadow-xl transition cursor-pointer"
          >
            Create Your Free Account Now
          </button>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-slate-950/95 backdrop-blur-md text-slate-400 py-16 border-t border-white/10 text-xs text-left font-sans">
        <div className="max-w-7xl mx-auto px-6 grid grid-cols-1 sm:grid-cols-2 md:grid-cols-12 gap-8 md:gap-12 mb-12">
          
          {/* Brand Col */}
          <div className="sm:col-span-2 md:col-span-4 space-y-4">
            <div className="flex items-center gap-2.5">
              <img 
                src="https://azeeltechnologies.com/favicon.png" 
                className="w-11 h-11 object-contain select-none" 
                alt="Azeel brand logo small"
                referrerPolicy="no-referrer"
              />
              <span className="font-extrabold text-slate-100 font-display text-lg tracking-tight">Azeel <span className="text-pink-500 font-extrabold">DM</span></span>
            </div>
            <p className="text-slate-400 leading-relaxed font-sans text-xs">
              Next-generation comment-to-DM and mentions auto-response pipeline for content creators, agencies, and e-commerce brands looking to scale conversions automatically.
            </p>
            <div className="inline-flex items-center gap-1.5 bg-white/5 border border-white/5 px-2.5 py-1 rounded-md text-[9px] font-mono text-slate-400 uppercase tracking-widest">
              <span>● Meta Graph API V19.0 SECURED</span>
            </div>
          </div>

          {/* Links Col 1 - Product */}
          <div className="sm:col-span-1 md:col-span-2 space-y-3.5">
            <span className="font-bold uppercase font-mono tracking-wider text-[11px] text-white">Product Features</span>
            <ul className="space-y-2 text-slate-400 font-sans text-xs">
              <li className="hover:text-pink-400 transition cursor-pointer flex items-center gap-1.5">
                <span className="text-[10px] text-pink-500 font-bold">↳</span> Comment Autoreply
              </li>
              <li className="hover:text-pink-400 transition cursor-pointer flex items-center gap-1.5">
                <span className="text-[10px] text-pink-500 font-bold">↳</span> Story Mention Tracker
              </li>
              <li className="hover:text-pink-400 transition cursor-pointer flex items-center gap-1.5">
                <span className="text-[10px] text-pink-500 font-bold">↳</span> Keyword DM Triggers
              </li>
              <li className="hover:text-pink-400 transition cursor-pointer flex items-center gap-1.5">
                <span className="text-[10px] text-pink-500 font-bold">↳</span> Follower Verification Gate
              </li>
            </ul>
          </div>

          {/* Links Col 2 - Developer */}
          <div className="sm:col-span-1 md:col-span-3 space-y-3.5">
            <span className="font-bold uppercase font-mono tracking-wider text-[11px] text-white">Developer Resources</span>
            <ul className="space-y-2 text-slate-400 font-sans text-xs">
              <li className="hover:text-purple-400 transition cursor-pointer flex items-center gap-1.5">
                <span className="text-[10px] text-purple-400 font-bold">↳</span> Webhook Reference Docs
              </li>
              <li className="hover:text-purple-400 transition cursor-pointer flex items-center gap-1.5">
                <span className="text-[10px] text-purple-400 font-bold">↳</span> Meta App Approval Checklist
              </li>
              <li className="hover:text-purple-400 transition cursor-pointer flex items-center gap-1.5">
                <span className="text-[10px] text-purple-400 font-bold">↳</span> Postman API Collections
              </li>
              <li className="hover:text-purple-400 transition cursor-pointer flex items-center gap-1.5">
                <span className="text-[10px] text-purple-400 font-bold">↳</span> Open Source Sandboxes
              </li>
            </ul>
          </div>

          {/* Links Col 3 - Corporate */}
          <div className="sm:col-span-2 md:col-span-3 space-y-3.5">
            <span className="font-bold uppercase font-mono tracking-wider text-[11px] text-white">Compliance & Trust</span>
            <div className="bg-slate-900 border border-white/5 p-4 rounded-xl leading-relaxed text-[11px] text-slate-400 space-y-2 font-sans">
              <p className="font-bold text-emerald-400 flex items-center gap-1.5 text-xs">
                <ShieldCheck className="w-4 h-4 shrink-0 text-emerald-400" />
                <span>Meta Verified Compliance</span>
              </p>
              <p className="text-xs text-slate-400 leading-normal">
                Azeel DM protects account health by randomizing delays and operating within standard security thresholds.
              </p>
            </div>
          </div>
        </div>

        <div className="max-w-7xl mx-auto px-6 pt-8 border-t border-white/5 flex flex-col md:flex-row items-center justify-between gap-6 text-[10.5px] text-slate-500 font-medium">
          <p className="leading-normal max-w-2xl text-center md:text-left">© 2026 Azeel DM Systems Inc. All rights reserved. Meta, Instagram, Facebook are registered trademarks of Meta Platforms, Inc. in the US and globally.</p>
          <div className="flex gap-4 font-mono shrink-0 text-[10px] tracking-wider uppercase">
            <span className="hover:text-slate-300 transition cursor-pointer">Privacy Framework</span>
            <span className="text-slate-700">|</span>
            <span className="hover:text-slate-300 transition cursor-pointer">Terms of Service</span>
            <span className="text-slate-700">|</span>
            <span className="hover:text-slate-300 transition cursor-pointer">Cookie Disclosures</span>
          </div>
        </div>
      </footer>
    </div>
  );
}
